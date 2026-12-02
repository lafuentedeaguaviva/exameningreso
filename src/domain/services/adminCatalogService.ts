import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import {
  AdminCatalogSnapshot,
  AdminTableCounts,
  AdmissionExamRecord,
  CareerProgramRecord,
  DepartmentCode,
  ExamSubjectWeightRecord,
  InstitutionRecord,
  InstitutionTypeRecord,
  SubjectRecord,
  SubtopicRecord,
  TopicRecord
} from '../../types/adminSchema';
import {
  BolivianDepartment,
  BolivianInstitution,
  CareerAdmissionTarget,
  InstitutionCategory,
  OfficialExamModality,
  SubInstitutionKind
} from '../../types/admissions';

const LOCAL_ADMIN_SNAPSHOT_KEY = 'selah_admin_normalized_snapshot_v1';
const STUDENT_CATALOG_OVERRIDE_KEY = 'selah_admin_institutions_override';

const DEFAULT_INSTITUTION_TYPES: ReadonlyArray<InstitutionTypeRecord> = [
  { id: 'UNIVERSIDAD', nombre: 'Universidad', descripcion: 'Universidades públicas y autónomas', activo: true },
  { id: 'FACULTAD', nombre: 'Facultad', descripcion: 'Facultades y áreas académicas dependientes de una universidad', activo: true },
  { id: 'ESCUELA_NORMAL', nombre: 'Escuela Normal (ESFM)', descripcion: 'Escuelas Superiores de Formación de Maestros y DGFM', activo: true },
  { id: 'ACADEMIA_POLICIAL', nombre: 'Academia Policial', descripcion: 'Academia Nacional de Policías y unidades UNIPOL', activo: true },
  { id: 'COLEGIO_MILITAR', nombre: 'Colegio Militar', descripcion: 'Institutos y escuelas de formación militar de las FF.AA.', activo: true },
  { id: 'SEDE_REGIONAL', nombre: 'Sede Regional / Subsede', descripcion: 'Subsedes provinciales, centros regionales y unidades académicas (UA)', activo: true },
  { id: 'INSTITUTO_TECNICO', nombre: 'Instituto Técnico', descripcion: 'Institutos técnicos y tecnológicos superiores', activo: true }
];

function readLocalSnapshot(): AdminCatalogSnapshot {
  try {
    const raw = localStorage.getItem(LOCAL_ADMIN_SNAPSHOT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AdminCatalogSnapshot>;
      return {
        tiposInstitucion: parsed.tiposInstitucion || DEFAULT_INSTITUTION_TYPES,
        instituciones: parsed.instituciones || [],
        materias: parsed.materias || [],
        examenes: parsed.examenes || [],
        examenMaterias: parsed.examenMaterias || [],
        carreras: parsed.carreras || [],
        temas: parsed.temas || [],
        subtemas: parsed.subtemas || [],
        isFromCloud: false
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    tiposInstitucion: DEFAULT_INSTITUTION_TYPES,
    instituciones: [],
    materias: [],
    examenes: [],
    examenMaterias: [],
    carreras: [],
    temas: [],
    subtemas: [],
    isFromCloud: false
  };
}

let memoryPortalCatalog: BolivianInstitution[] = [];

function clearLegacyLocalCatalogStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(LOCAL_ADMIN_SNAPSHOT_KEY);
    localStorage.removeItem(STUDENT_CATALOG_OVERRIDE_KEY);
  } catch {
    // ignore
  }
}

function saveLocalSnapshot(snapshot: AdminCatalogSnapshot): void {
  clearLegacyLocalCatalogStorage();
  syncPortalCatalogBridge(snapshot);
}

function mapTipoToPortalCategory(tipo: string): InstitutionCategory {
  if (tipo === 'ESCUELA_NORMAL') return 'NORMAL_DOCENTE';
  if (tipo === 'ACADEMIA_POLICIAL') return 'SISTEMA_POLICIAL';
  if (tipo === 'COLEGIO_MILITAR') return 'INSTITUTO_MILITAR';
  if (tipo === 'INSTITUTO_TECNICO') return 'INSTITUTO_TECNICO';
  return 'UNIVERSIDAD_PUBLICA';
}

/**
 * Sincroniza la estructura relacional hacia el puente que consume el Portal del Estudiante
 * (AcademicSearchService), manteniendo 100% de compatibilidad sin acoplar vistas.
 */
function syncPortalCatalogBridge(snapshot: AdminCatalogSnapshot): void {
  const instById = new Map<string, InstitutionRecord>();
  snapshot.instituciones.forEach(i => instById.set(i.id, i));

  const findRootInstitution = (inst: InstitutionRecord): InstitutionRecord => {
    let current = inst;
    const visited = new Set<string>([current.id]);
    while (current.institucion_padre_id) {
      const parent = instById.get(current.institucion_padre_id);
      if (!parent || visited.has(parent.id)) break;
      visited.add(parent.id);
      current = parent;
    }
    return current;
  };

  const matById = new Map<string, SubjectRecord>();
  snapshot.materias.forEach(m => matById.set(m.id, m));

  const examById = new Map<string, AdmissionExamRecord>();
  snapshot.examenes.forEach(e => examById.set(e.id, e));

  const roots = snapshot.instituciones.filter(i => !i.institucion_padre_id && i.activo);

  const portalCatalog: BolivianInstitution[] = roots.map(root => {
    const rootCareers: CareerAdmissionTarget[] = snapshot.carreras
      .filter(car => {
        if (!car.activo) return false;
        const ownerInst = instById.get(car.institucion_id);
        if (!ownerInst) return false;
        return findRootInstitution(ownerInst).id === root.id;
      })
      .map(car => {
        const ownerInst = instById.get(car.institucion_id);
        const exam = car.examen_admision_id ? examById.get(car.examen_admision_id) : undefined;
        const weights = snapshot.examenMaterias
          .filter(w => w.examen_id === car.examen_admision_id)
          .sort((a, b) => a.orden_en_examen - b.orden_en_examen)
          .map(w => ({
            subjectId: w.materia_id,
            name: matById.get(w.materia_id)?.nombre || w.materia_id,
            weightPercentage: Number(w.ponderacion_porcentaje),
            defaultQuestionCount: Number(w.cantidad_preguntas_examen)
          }));

        const cutoff = Number(car.puntaje_corte) || 51;
        const difficulty: 'EXTREMA' | 'ALTA' | 'MEDIA' | 'MODERADA' =
          cutoff >= 80 ? 'EXTREMA' : cutoff >= 68 ? 'ALTA' : cutoff >= 58 ? 'MEDIA' : 'MODERADA';

        const facultyLabel =
          ownerInst && ownerInst.id !== root.id
            ? ownerInst.nombre
            : root.nombre;

        return {
          id: car.id,
          careerName: car.nombre_carrera,
          facultyName: facultyLabel,
          subInstitutionType: (ownerInst?.tipo_institucion as SubInstitutionKind) || 'FACULTAD',
          branchCityOrMunicipality: ownerInst?.ciudad_o_municipio || root.ciudad_o_municipio || 'Bolivia',
          examModality: (exam?.modalidad as OfficialExamModality) || 'PSA_DIRECTO',
          examName: exam?.nombre_examen || '',
          academicDegree: car.grado_academico,
          historicalCutoffScore: cutoff,
          admissionDifficulty: difficulty,
          estimatedApplicantsPerSeat: 5,
          typicalExamDurationMinutes: car.duracion_examen_minutos || exam?.duracion_minutos || 120,
          subjectWeights: weights
        };
      });

    return {
      id: root.id,
      acronym: root.sigla || root.id.toUpperCase(),
      fullName: root.nombre,
      category: mapTipoToPortalCategory(root.tipo_institucion),
      department: (root.departamento || 'LA_PAZ') as BolivianDepartment,
      headquartersCity: root.ciudad_o_municipio || 'Bolivia',
      modalities: ['PSA', 'PREFACULTATIVO'],
      calendar: {
        cycleName: 'Gestión Oficial',
        convocatoryMonth: 'Según Convocatoria',
        examMonth: 'Según Convocatoria',
        registrationFeeBOB: 0,
        officialPortalUrl: ''
      },
      careers: rootCareers,
      keyRequirements: []
    };
  });

  memoryPortalCatalog = portalCatalog;
}

export class AdminCatalogService {
  /**
   * Retorna el catálogo en memoria hidratado directamente desde Supabase (sin caché local obsoleto).
   */
  public static getLivePortalCatalog(): ReadonlyArray<BolivianInstitution> {
    return memoryPortalCatalog;
  }

  /**
   * Carga todos los catálogos normalizados desde Supabase (o fallback local si está desconectado).
   */
  public static async fetchAllCatalog(): Promise<AdminCatalogSnapshot> {
    const client = supabaseWrapper.getClient();
    if (!supabaseWrapper.hasActiveConnection() || !client) {
      return readLocalSnapshot();
    }

    const [
      tiposRes,
      instRes,
      matRes,
      examRes,
      examMatRes,
      carRes,
      temasRes,
      subtemasRes
    ] = await Promise.all([
      client.from('tipos_institucion').select('*').order('id'),
      client.from('instituciones').select('*').order('nombre'),
      client.from('materias').select('*').order('nombre'),
      client.from('examenes_admision').select('*').order('nombre_examen'),
      client.from('examen_materias').select('*').order('orden_en_examen'),
      client.from('carreras_programas').select('*').order('nombre_carrera'),
      client.from('temas_materia').select('*').order('orden'),
      client.from('subtemas_materia').select('*').order('orden')
    ]);

    if (instRes.error) {
      throw new Error(`Error al leer instituciones en Supabase: ${instRes.error.message}`);
    }

    const tiposInstitucion: InstitutionTypeRecord[] = (tiposRes.data || []).map((r: any) => ({
      id: r.id,
      nombre: r.nombre,
      descripcion: r.descripcion || '',
      activo: r.activo !== false
    }));

    const instituciones: InstitutionRecord[] = (instRes.data || []).map((r: any) => ({
      id: r.id,
      institucion_padre_id: r.institucion_padre_id || null,
      tipo_institucion: r.tipo_institucion,
      nombre: r.nombre,
      sigla: r.sigla || '',
      departamento: (r.departamento || 'LA_PAZ') as DepartmentCode,
      ciudad_o_municipio: r.ciudad_o_municipio || '',
      logo_url: r.logo_url || '',
      activo: r.activo !== false
    }));

    const materias: SubjectRecord[] = (matRes.data || []).map((r: any) => ({
      id: r.id,
      nombre: r.nombre,
      codigo: r.codigo || '',
      area_conocimiento: r.area_conocimiento || 'GENERAL',
      descripcion: r.descripcion || '',
      color_hex: r.color_hex || '#06B6D4',
      icono: r.icono || 'BookOpen',
      activo: r.activo !== false
    }));

    const examenes: AdmissionExamRecord[] = (examRes.data || []).map((r: any) => ({
      id: r.id,
      institucion_id: r.institucion_id || '',
      nombre_examen: r.nombre_examen,
      modalidad: r.modalidad,
      duracion_minutos: Number(r.duracion_minutos) || 120,
      cantidad_preguntas_total: Number(r.cantidad_preguntas_total) || 100,
      activo: r.activo !== false
    }));

    const examenMaterias: ExamSubjectWeightRecord[] = (examMatRes.data || []).map((r: any) => ({
      id: r.id,
      examen_id: r.examen_id,
      materia_id: r.materia_id,
      ponderacion_porcentaje: Number(r.ponderacion_porcentaje) || 0,
      cantidad_preguntas_examen: Number(r.cantidad_preguntas_examen) || 0,
      orden_en_examen: Number(r.orden_en_examen) || 1,
      es_materia_filtro: Boolean(r.es_materia_filtro)
    }));

    const carreras: CareerProgramRecord[] = (carRes.data || []).map((r: any) => ({
      id: r.id,
      institucion_id: r.institucion_id,
      examen_admision_id: r.examen_admision_id || null,
      nombre_carrera: r.nombre_carrera,
      codigo: r.codigo || '',
      grado_academico: r.grado_academico || 'LICENCIATURA',
      puntaje_corte: Number(r.puntaje_corte) || 51,
      duracion_examen_minutos: Number(r.duracion_examen_minutos) || 120,
      duracion_anios: Number(r.duracion_anios) || 5,
      activo: r.activo !== false
    }));

    const temas: TopicRecord[] = (temasRes.data || []).map((r: any) => ({
      id: r.id,
      materia_id: r.materia_id,
      nombre: r.nombre,
      codigo_tema: r.codigo_tema || '',
      orden: Number(r.orden) || 1,
      activo: r.activo !== false
    }));

    const subtemas: SubtopicRecord[] = (subtemasRes.data || []).map((r: any) => ({
      id: r.id,
      tema_id: r.tema_id,
      nombre: r.nombre,
      codigo_subtema: r.codigo_subtema || '',
      formula_o_resumen_latex: r.formula_o_resumen_latex || undefined,
      dato_flashcard_frente: r.dato_flashcard_frente || undefined,
      dato_flashcard_reverso: r.dato_flashcard_reverso || undefined,
      orden: Number(r.orden) || 1,
      activo: r.activo !== false
    }));

    const snapshot: AdminCatalogSnapshot = {
      tiposInstitucion,
      instituciones,
      materias,
      examenes,
      examenMaterias,
      carreras,
      temas,
      subtemas,
      isFromCloud: true
    };

    saveLocalSnapshot(snapshot);
    return snapshot;
  }

  // =========================================================================
  // 1. CRUD: public.tipos_institucion
  // =========================================================================
  public static async upsertInstitutionType(record: InstitutionTypeRecord): Promise<AdminCatalogSnapshot> {
    const cleanId = record.id.trim().toUpperCase().replace(/\s+/g, '_');
    const payload: InstitutionTypeRecord = {
      id: cleanId,
      nombre: record.nombre.trim(),
      descripcion: record.descripcion.trim(),
      activo: record.activo
    };

    const client = supabaseWrapper.getClient();
    if (supabaseWrapper.hasActiveConnection() && client) {
      const { error } = await client.from('tipos_institucion').upsert(payload);
      if (error) throw new Error(error.message);
      return this.fetchAllCatalog();
    }

    const snap = readLocalSnapshot();
    const exists = snap.tiposInstitucion.some(t => t.id === payload.id);
    const updated = exists
      ? snap.tiposInstitucion.map(t => (t.id === payload.id ? payload : t))
      : [...snap.tiposInstitucion, payload];
    const next = { ...snap, tiposInstitucion: updated };
    saveLocalSnapshot(next);
    return next;
  }

  public static async deleteInstitutionType(id: string): Promise<AdminCatalogSnapshot> {
    const client = supabaseWrapper.getClient();
    if (supabaseWrapper.hasActiveConnection() && client) {
      const { error } = await client.from('tipos_institucion').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return this.fetchAllCatalog();
    }

    const snap = readLocalSnapshot();
    const next = {
      ...snap,
      tiposInstitucion: snap.tiposInstitucion.filter(t => t.id !== id)
    };
    saveLocalSnapshot(next);
    return next;
  }

  // =========================================================================
  // 2. CRUD: public.instituciones (Jerárquica Padre -> Hija -> Subsede)
  // =========================================================================
  public static async upsertInstitution(record: InstitutionRecord): Promise<AdminCatalogSnapshot> {
    const cleanId = record.id.trim().toLowerCase().replace(/\s+/g, '-');
    if (record.institucion_padre_id === cleanId) {
      throw new Error('Una institución no puede ser padre de sí misma.');
    }

    const payload = {
      id: cleanId,
      institucion_padre_id: record.institucion_padre_id || null,
      tipo_institucion: record.tipo_institucion,
      nombre: record.nombre.trim(),
      sigla: record.sigla.trim().toUpperCase() || null,
      departamento: record.departamento,
      ciudad_o_municipio: record.ciudad_o_municipio.trim() || null,
      logo_url: record.logo_url.trim() || null,
      activo: record.activo
    };

    const client = supabaseWrapper.getClient();
    if (supabaseWrapper.hasActiveConnection() && client) {
      const { error } = await client.from('instituciones').upsert(payload);
      if (error) throw new Error(error.message);
      return this.fetchAllCatalog();
    }

    const snap = readLocalSnapshot();
    const normalized: InstitutionRecord = {
      ...payload,
      sigla: payload.sigla || '',
      ciudad_o_municipio: payload.ciudad_o_municipio || '',
      logo_url: payload.logo_url || ''
    };
    const exists = snap.instituciones.some(i => i.id === normalized.id);
    const updated = exists
      ? snap.instituciones.map(i => (i.id === normalized.id ? normalized : i))
      : [...snap.instituciones, normalized];
    const next = { ...snap, instituciones: updated };
    saveLocalSnapshot(next);
    return next;
  }

  public static async deleteInstitution(id: string): Promise<AdminCatalogSnapshot> {
    const client = supabaseWrapper.getClient();
    if (supabaseWrapper.hasActiveConnection() && client) {
      const { error } = await client.from('instituciones').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return this.fetchAllCatalog();
    }

    const snap = readLocalSnapshot();
    const toRemove = new Set<string>([id]);
    let changed = true;
    while (changed) {
      changed = false;
      for (const inst of snap.instituciones) {
        if (inst.institucion_padre_id && toRemove.has(inst.institucion_padre_id) && !toRemove.has(inst.id)) {
          toRemove.add(inst.id);
          changed = true;
        }
      }
    }

    const next = {
      ...snap,
      instituciones: snap.instituciones.filter(i => !toRemove.has(i.id)),
      carreras: snap.carreras.filter(c => !toRemove.has(c.institucion_id)),
      examenes: snap.examenes.filter(e => !toRemove.has(e.institucion_id))
    };
    saveLocalSnapshot(next);
    return next;
  }

  // =========================================================================
  // 3. CRUD: public.materias
  // =========================================================================
  public static async upsertSubject(record: SubjectRecord): Promise<AdminCatalogSnapshot> {
    const cleanId = record.id.trim().toLowerCase().replace(/\s+/g, '-');
    const payload = {
      id: cleanId,
      nombre: record.nombre.trim(),
      codigo: record.codigo.trim().toUpperCase() || null,
      area_conocimiento: record.area_conocimiento.trim() || 'GENERAL',
      descripcion: record.descripcion.trim() || null,
      color_hex: record.color_hex || '#06B6D4',
      icono: record.icono || 'BookOpen',
      activo: record.activo
    };

    const client = supabaseWrapper.getClient();
    if (supabaseWrapper.hasActiveConnection() && client) {
      const { error } = await client.from('materias').upsert(payload);
      if (error) throw new Error(error.message);
      return this.fetchAllCatalog();
    }

    const snap = readLocalSnapshot();
    const normalized: SubjectRecord = {
      ...payload,
      codigo: payload.codigo || '',
      descripcion: payload.descripcion || ''
    };
    const exists = snap.materias.some(m => m.id === normalized.id);
    const updated = exists
      ? snap.materias.map(m => (m.id === normalized.id ? normalized : m))
      : [...snap.materias, normalized];
    const next = { ...snap, materias: updated };
    saveLocalSnapshot(next);
    return next;
  }

  public static async deleteSubject(id: string): Promise<AdminCatalogSnapshot> {
    const client = supabaseWrapper.getClient();
    if (supabaseWrapper.hasActiveConnection() && client) {
      const { error } = await client.from('materias').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return this.fetchAllCatalog();
    }

    const snap = readLocalSnapshot();
    const next = {
      ...snap,
      materias: snap.materias.filter(m => m.id !== id),
      examenMaterias: snap.examenMaterias.filter(em => em.materia_id !== id)
    };
    saveLocalSnapshot(next);
    return next;
  }

  // =========================================================================
  // 4. CRUD: public.examenes_admision + public.examen_materias
  // =========================================================================
  public static async upsertAdmissionExam(
    exam: AdmissionExamRecord,
    weights: ReadonlyArray<ExamSubjectWeightRecord>
  ): Promise<AdminCatalogSnapshot> {
    const cleanId = exam.id.trim().toLowerCase().replace(/\s+/g, '-');
    const examPayload = {
      id: cleanId,
      institucion_id: exam.institucion_id,
      nombre_examen: exam.nombre_examen.trim(),
      modalidad: exam.modalidad,
      duracion_minutos: Number(exam.duracion_minutos) || 120,
      cantidad_preguntas_total: Number(exam.cantidad_preguntas_total) || 100,
      activo: exam.activo
    };

    const client = supabaseWrapper.getClient();
    if (supabaseWrapper.hasActiveConnection() && client) {
      const { error: exErr } = await client.from('examenes_admision').upsert(examPayload);
      if (exErr) throw new Error(exErr.message);

      const { error: delErr } = await client.from('examen_materias').delete().eq('examen_id', cleanId);
      if (delErr) throw new Error(delErr.message);

      if (weights.length > 0) {
        const weightRows = weights.map((w, idx) => ({
          examen_id: cleanId,
          materia_id: w.materia_id,
          ponderacion_porcentaje: Number(w.ponderacion_porcentaje) || 0,
          cantidad_preguntas_examen: Number(w.cantidad_preguntas_examen) || 0,
          orden_en_examen: idx + 1,
          es_materia_filtro: Boolean(w.es_materia_filtro)
        }));
        const { error: wErr } = await client.from('examen_materias').insert(weightRows);
        if (wErr) throw new Error(wErr.message);
      }

      return this.fetchAllCatalog();
    }

    const snap = readLocalSnapshot();
    const exists = snap.examenes.some(e => e.id === cleanId);
    const updatedExams = exists
      ? snap.examenes.map(e => (e.id === cleanId ? examPayload : e))
      : [...snap.examenes, examPayload];

    const otherWeights = snap.examenMaterias.filter(w => w.examen_id !== cleanId);
    const nextWeights: ExamSubjectWeightRecord[] = [
      ...otherWeights,
      ...weights.map((w, idx) => ({
        examen_id: cleanId,
        materia_id: w.materia_id,
        ponderacion_porcentaje: Number(w.ponderacion_porcentaje) || 0,
        cantidad_preguntas_examen: Number(w.cantidad_preguntas_examen) || 0,
        orden_en_examen: idx + 1,
        es_materia_filtro: Boolean(w.es_materia_filtro)
      }))
    ];

    const next = { ...snap, examenes: updatedExams, examenMaterias: nextWeights };
    saveLocalSnapshot(next);
    return next;
  }

  public static async deleteAdmissionExam(id: string): Promise<AdminCatalogSnapshot> {
    const client = supabaseWrapper.getClient();
    if (supabaseWrapper.hasActiveConnection() && client) {
      const { error } = await client.from('examenes_admision').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return this.fetchAllCatalog();
    }

    const snap = readLocalSnapshot();
    const next = {
      ...snap,
      examenes: snap.examenes.filter(e => e.id !== id),
      examenMaterias: snap.examenMaterias.filter(w => w.examen_id !== id),
      carreras: snap.carreras.map(c =>
        c.examen_admision_id === id ? { ...c, examen_admision_id: null } : c
      )
    };
    saveLocalSnapshot(next);
    return next;
  }

  // =========================================================================
  // 5. CRUD: public.carreras_programas
  // =========================================================================
  public static async upsertCareerProgram(record: CareerProgramRecord): Promise<AdminCatalogSnapshot> {
    const cleanId = record.id.trim().toLowerCase().replace(/\s+/g, '-');
    const payload = {
      id: cleanId,
      institucion_id: record.institucion_id,
      examen_admision_id: record.examen_admision_id || null,
      nombre_carrera: record.nombre_carrera.trim(),
      codigo: record.codigo.trim().toUpperCase() || null,
      grado_academico: record.grado_academico,
      puntaje_corte: Number(record.puntaje_corte) || 51,
      duracion_examen_minutos: Number(record.duracion_examen_minutos) || 120,
      duracion_anios: Number(record.duracion_anios) || 5,
      activo: record.activo
    };

    const client = supabaseWrapper.getClient();
    if (supabaseWrapper.hasActiveConnection() && client) {
      const { error } = await client.from('carreras_programas').upsert(payload);
      if (error) throw new Error(error.message);
      return this.fetchAllCatalog();
    }

    const snap = readLocalSnapshot();
    const normalized: CareerProgramRecord = {
      ...payload,
      codigo: payload.codigo || ''
    };
    const exists = snap.carreras.some(c => c.id === cleanId);
    const updated = exists
      ? snap.carreras.map(c => (c.id === cleanId ? normalized : c))
      : [...snap.carreras, normalized];
    const next = { ...snap, carreras: updated };
    saveLocalSnapshot(next);
    return next;
  }

  public static async deleteCareerProgram(id: string): Promise<AdminCatalogSnapshot> {
    const client = supabaseWrapper.getClient();
    if (supabaseWrapper.hasActiveConnection() && client) {
      const { error } = await client.from('carreras_programas').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return this.fetchAllCatalog();
    }

    const snap = readLocalSnapshot();
    const next = {
      ...snap,
      carreras: snap.carreras.filter(c => c.id !== id)
    };
    saveLocalSnapshot(next);
    return next;
  }

  // =========================================================================
  // 6. CRUD: public.temas_materia & public.subtemas_materia
  // =========================================================================
  public static async upsertTopic(record: TopicRecord): Promise<AdminCatalogSnapshot> {
    const cleanId = record.id.trim().toLowerCase().replace(/\s+/g, '-');
    const payload = {
      id: cleanId,
      materia_id: record.materia_id,
      nombre: record.nombre.trim(),
      codigo_tema: record.codigo_tema.trim().toUpperCase() || null,
      orden: Number(record.orden) || 1,
      activo: record.activo
    };

    const client = supabaseWrapper.getClient();
    if (supabaseWrapper.hasActiveConnection() && client) {
      const { error } = await client.from('temas_materia').upsert(payload);
      if (error) throw new Error(error.message);
      return this.fetchAllCatalog();
    }

    const snap = readLocalSnapshot();
    const normalized: TopicRecord = { ...payload, codigo_tema: payload.codigo_tema || '' };
    const exists = snap.temas.some(t => t.id === cleanId);
    const next = {
      ...snap,
      temas: exists ? snap.temas.map(t => (t.id === cleanId ? normalized : t)) : [...snap.temas, normalized]
    };
    saveLocalSnapshot(next);
    return next;
  }

  public static async deleteTopic(id: string): Promise<AdminCatalogSnapshot> {
    const client = supabaseWrapper.getClient();
    if (supabaseWrapper.hasActiveConnection() && client) {
      const { error } = await client.from('temas_materia').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return this.fetchAllCatalog();
    }

    const snap = readLocalSnapshot();
    const next = {
      ...snap,
      temas: snap.temas.filter(t => t.id !== id),
      subtemas: snap.subtemas.filter(st => st.tema_id !== id)
    };
    saveLocalSnapshot(next);
    return next;
  }

  public static async upsertSubtopic(record: SubtopicRecord): Promise<AdminCatalogSnapshot> {
    const cleanId = record.id.trim().toLowerCase().replace(/\s+/g, '-');
    const payload = {
      id: cleanId,
      tema_id: record.tema_id,
      nombre: record.nombre.trim(),
      codigo_subtema: record.codigo_subtema.trim().toUpperCase() || null,
      orden: Number(record.orden) || 1,
      activo: record.activo
    };

    const client = supabaseWrapper.getClient();
    if (supabaseWrapper.hasActiveConnection() && client) {
      const { error } = await client.from('subtemas_materia').upsert(payload);
      if (error) throw new Error(error.message);
      return this.fetchAllCatalog();
    }

    const snap = readLocalSnapshot();
    const normalized: SubtopicRecord = { ...payload, codigo_subtema: payload.codigo_subtema || '' };
    const exists = snap.subtemas.some(st => st.id === cleanId);
    const next = {
      ...snap,
      subtemas: exists ? snap.subtemas.map(st => (st.id === cleanId ? normalized : st)) : [...snap.subtemas, normalized]
    };
    saveLocalSnapshot(next);
    return next;
  }

  public static async deleteSubtopic(id: string): Promise<AdminCatalogSnapshot> {
    const client = supabaseWrapper.getClient();
    if (supabaseWrapper.hasActiveConnection() && client) {
      const { error } = await client.from('subtemas_materia').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return this.fetchAllCatalog();
    }

    const snap = readLocalSnapshot();
    const next = { ...snap, subtemas: snap.subtemas.filter(st => st.id !== id) };
    saveLocalSnapshot(next);
    return next;
  }

  // =========================================================================
  // 7. CONTEO REAL DE FILAS EN SUPABASE (Diagnóstico de Tablas)
  // =========================================================================
  public static async fetchLiveTableCounts(): Promise<AdminTableCounts | null> {
    const client = supabaseWrapper.getClient();
    if (!supabaseWrapper.hasActiveConnection() || !client) return null;

    const countTable = async (tableName: string): Promise<number> => {
      const { data, error } = await client.from(tableName).select('id');
      if (error || !data) return 0;
      return data.length;
    };

    const [
      roles,
      tipos_institucion,
      instituciones,
      examenes_admision,
      carreras_programas,
      materias,
      examen_materias,
      temas_materia,
      subtemas_materia,
      libros_bibliografia_oficial,
      lecturas_base,
      preguntas_banco_canonico,
      catalogo_retos_socraticos,
      consultas_frecuentes_tutor,
      buzon_dudas_pendientes_ia,
      sos_tareas_cache,
      perfiles_usuario
    ] = await Promise.all([
      countTable('roles'),
      countTable('tipos_institucion'),
      countTable('instituciones'),
      countTable('examenes_admision'),
      countTable('carreras_programas'),
      countTable('materias'),
      countTable('examen_materias'),
      countTable('temas_materia'),
      countTable('subtemas_materia'),
      countTable('libros_bibliografia_oficial'),
      countTable('lecturas_base'),
      countTable('preguntas_banco_canonico'),
      countTable('catalogo_retos_socraticos'),
      countTable('consultas_frecuentes_tutor'),
      countTable('buzon_dudas_pendientes_ia'),
      countTable('sos_tareas_cache'),
      countTable('perfiles_usuario')
    ]);

    return {
      roles,
      tipos_institucion,
      instituciones,
      examenes_admision,
      carreras_programas,
      materias,
      examen_materias,
      temas_materia,
      subtemas_materia,
      libros_bibliografia_oficial,
      lecturas_base,
      preguntas_banco_canonico,
      catalogo_retos_socraticos,
      consultas_frecuentes_tutor,
      buzon_dudas_pendientes_ia,
      sos_tareas_cache,
      perfiles_usuario
    };
  }
}
