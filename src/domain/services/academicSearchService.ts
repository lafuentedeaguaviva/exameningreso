import {
  BolivianInstitution,
  CareerAdmissionTarget,
  FacultyGroup,
  ExamAdmissionGroup,
  CrossCareerSearchResult,
  SelectedCareerTarget,
  InstitutionCategory,
  SubjectWeight
} from '../../types/admissions';
import { BOLIVIAN_INSTITUTIONS_CATALOG } from '../../data/catalog';
import { AdminCatalogService } from './adminCatalogService';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import {
  scopedUserCareerKey,
  scopedUserKey,
  setActiveScopeUserId
} from './userSessionScope';

const STORAGE_SAVED_CAREERS_LIST_KEY = 'selah_saved_careers_list';
const STORAGE_ACTIVE_CAREER_ID_KEY = 'selah_active_career_id';

function buildScopedKey(baseKey: string, userId: string | null): string {
  return userId ? `${baseKey}::${userId}` : `${baseKey}::guest`;
}

function isRealCloudUserId(userId: string | null): boolean {
  return Boolean(userId && !userId.startsWith('local-') && userId.includes('-'));
}

function inferCategoryFromTarget(target: SelectedCareerTarget): InstitutionCategory {
  const acr = target.institutionAcronym.toUpperCase();
  const cid = target.careerId.toLowerCase();
  if (acr.includes('ESFM') || cid.startsWith('esfm') || cid.startsWith('ua-')) {
    return 'NORMAL_DOCENTE';
  }
  if (acr.includes('ANAPOL') || acr.includes('FATESCIPOL') || acr.includes('UNIPOL')) {
    return 'SISTEMA_POLICIAL';
  }
  if (acr.includes('COLMIL') || acr.includes('ENM') || acr.includes('EMSE')) {
    return 'INSTITUTO_MILITAR';
  }
  return 'UNIVERSIDAD_PUBLICA';
}

export class AcademicSearchService {
  private static currentUserId: string | null = null;

  public static setCurrentUserId(userId: string | null): void {
    this.currentUserId = userId ? userId.trim() : null;
    setActiveScopeUserId(this.currentUserId);
  }

  public static getCurrentUserId(): string | null {
    return this.currentUserId;
  }

  /**
   * Catálogo unificado: combina el snapshot vivo de Supabase (89 carreras / 35 exámenes)
   * con el catálogo local embebido como respaldo garantizado, nunca retornando vacío.
   */
  public static get catalog(): ReadonlyArray<BolivianInstitution> {
    if (supabaseWrapper.hasActiveConnection()) {
      return AdminCatalogService.getLivePortalCatalog();
    }

    // Solo si no hay ninguna conexión a Supabase se utiliza el catálogo estático de demostración
    return BOLIVIAN_INSTITUTIONS_CATALOG;
  }

  /**
   * Hidrata el catálogo directamente desde las tablas relacionales de Supabase
   * (instituciones, examenes_admision, examen_materias, materias, carreras_programas)
   */
  public static async refreshCatalogFromSupabase(): Promise<ReadonlyArray<BolivianInstitution>> {
    if (!supabaseWrapper.hasActiveConnection()) {
      return this.catalog;
    }
    try {
      await AdminCatalogService.fetchAllCatalog();
    } catch {
      // Operar con respaldo local si no hay red
    }
    return this.catalog;
  }

  /**
   * Resuelve de forma infalible la Institución y Carrera para cualquier careerId
   * (tanto de Supabase como del catálogo local o de carreras guardadas), evitando
   * caer por error en la carrera de la Normal (ESFM).
   */
  public static resolveCareerAndInstitution(careerId: string): {
    institution: BolivianInstitution;
    career: CareerAdmissionTarget;
  } {
    const activeCatalog = this.catalog;
    for (const inst of activeCatalog) {
      const found = inst.careers.find(c => c.id === careerId);
      if (found) {
        return { institution: inst, career: found };
      }
    }

    for (const inst of BOLIVIAN_INSTITUTIONS_CATALOG) {
      const found = inst.careers.find(c => c.id === careerId);
      if (found) {
        return { institution: inst, career: found };
      }
    }

    // Si estaba en la lista guardada del usuario con sus materias propias, reconstruirla fielmente
    const savedMatch = this.getSavedCareersList().find(c => c.careerId === careerId);
    if (savedMatch && savedMatch.subjectWeights && savedMatch.subjectWeights.length > 0) {
      const reconstructedCareer: CareerAdmissionTarget = {
        id: savedMatch.careerId,
        careerName: savedMatch.careerName,
        facultyName: savedMatch.facultyName,
        historicalCutoffScore: savedMatch.cutoffScore,
        admissionDifficulty: savedMatch.cutoffScore >= 75 ? 'ALTA' : 'MEDIA',
        estimatedApplicantsPerSeat: 6,
        typicalExamDurationMinutes: savedMatch.examDurationMinutes || 90,
        subjectWeights: savedMatch.subjectWeights
      };

      const reconstructedInst: BolivianInstitution = {
        id: savedMatch.institutionId,
        acronym: savedMatch.institutionAcronym,
        fullName: savedMatch.institutionName,
        category: inferCategoryFromTarget(savedMatch),
        department: savedMatch.department,
        headquartersCity: savedMatch.department.replace('_', ' '),
        modalities: ['PSA', 'PREFACULTATIVO'],
        calendar: {
          cycleName: 'Convocatoria Oficial Vigente',
          convocatoryMonth: 'Según Convocatoria',
          examMonth: 'Según Convocatoria',
          registrationFeeBOB: 200,
          officialPortalUrl: ''
        },
        keyRequirements: ['Cédula de Identidad vigente', 'Título de Bachiller'],
        careers: [reconstructedCareer]
      };

      return { institution: reconstructedInst, career: reconstructedCareer };
    }

    const fallbackInst = activeCatalog[0] || BOLIVIAN_INSTITUTIONS_CATALOG[0];
    return { institution: fallbackInst, career: fallbackInst.careers[0] };
  }

  public static getInstitutions(
    categoryFilter?: InstitutionCategory | 'ALL'
  ): ReadonlyArray<BolivianInstitution> {
    const currentCatalog = this.catalog;
    if (!categoryFilter || categoryFilter === 'ALL') {
      return currentCatalog;
    }
    return currentCatalog.filter(inst => inst.category === categoryFilter);
  }

  public static getInstitutionById(id: string): BolivianInstitution | undefined {
    return (
      this.catalog.find(inst => inst.id === id) ||
      BOLIVIAN_INSTITUTIONS_CATALOG.find(inst => inst.id === id)
    );
  }

  public static groupCareersByFaculty(
    institution: BolivianInstitution
  ): ReadonlyArray<FacultyGroup> {
    const facultyMap = new Map<string, CareerAdmissionTarget[]>();

    for (const career of institution.careers) {
      const currentList = facultyMap.get(career.facultyName) || [];
      currentList.push(career);
      facultyMap.set(career.facultyName, currentList);
    }

    const groups: FacultyGroup[] = [];
    facultyMap.forEach((careers, facultyName) => {
      groups.push({
        facultyName,
        careers
      });
    });

    return groups;
  }

  /**
   * Agrupa las carreras de una institución bajo sus Exámenes Oficiales de Admisión.
   * Permite que el postulante vea los exámenes disponibles (con sus materias y pesos)
   * y dentro de cada examen las carreras/especialidades que habilita.
   */
  public static groupCareersByExam(
    institution: BolivianInstitution
  ): ReadonlyArray<ExamAdmissionGroup> {
    const examMap = new Map<string, {
      examId: string;
      examName: string;
      examModality: string;
      durationMinutes: number;
      subjectWeights: ReadonlyArray<SubjectWeight>;
      facultyName: string;
      careers: CareerAdmissionTarget[];
    }>();

    for (const career of institution.careers) {
      const examName = career.examName?.trim() || `Examen de Admisión — ${career.facultyName}`;
      const examKey = examName.toLowerCase().replace(/[^a-z0-9]+/g, '-');

      if (!examMap.has(examKey)) {
        examMap.set(examKey, {
          examId: examKey,
          examName,
          examModality: career.examModality || 'PSA_DIRECTO',
          durationMinutes: career.typicalExamDurationMinutes || 120,
          subjectWeights: career.subjectWeights || [],
          facultyName: career.facultyName,
          careers: []
        });
      }

      const group = examMap.get(examKey)!;
      group.careers.push(career);
      if (group.subjectWeights.length === 0 && career.subjectWeights.length > 0) {
        group.subjectWeights = career.subjectWeights;
      }
    }

    return Array.from(examMap.values());
  }

  public static searchCrossCareers(
    query: string,
    categoryFilter?: InstitutionCategory | 'ALL'
  ): ReadonlyArray<CrossCareerSearchResult> {
    const cleanQuery = query.toLowerCase().trim();
    if (cleanQuery.length === 0) {
      return [];
    }

    const results: CrossCareerSearchResult[] = [];
    const institutions = this.getInstitutions(categoryFilter);

    for (const inst of institutions) {
      for (const career of inst.careers) {
        const matchesCareer = career.careerName.toLowerCase().includes(cleanQuery);
        const matchesFaculty = career.facultyName.toLowerCase().includes(cleanQuery);
        const matchesInstitution =
          inst.fullName.toLowerCase().includes(cleanQuery) ||
          inst.acronym.toLowerCase().includes(cleanQuery);

        const matchedSubject = career.subjectWeights.find(
          s =>
            s.name.toLowerCase().includes(cleanQuery) ||
            s.subjectId.toLowerCase().includes(cleanQuery)
        );

        const instSummary = {
          id: inst.id,
          acronym: inst.acronym,
          fullName: inst.fullName,
          category: inst.category,
          department: inst.department,
          headquartersCity: inst.headquartersCity
        };

        if (matchesCareer) {
          results.push({
            career,
            institution: instSummary,
            matchedBy: 'career',
            matchedTerm: career.careerName
          });
        } else if (matchedSubject) {
          results.push({
            career,
            institution: instSummary,
            matchedBy: 'subject',
            matchedTerm: `Materia evaluada: ${matchedSubject.name} (${matchedSubject.weightPercentage}%)`
          });
        } else if (matchesFaculty) {
          results.push({
            career,
            institution: instSummary,
            matchedBy: 'faculty',
            matchedTerm: career.facultyName
          });
        } else if (matchesInstitution) {
          results.push({
            career,
            institution: instSummary,
            matchedBy: 'institution',
            matchedTerm: `${inst.acronym} - ${inst.fullName}`
          });
        }
      }
    }

    return results;
  }

  public static findCareerTargetById(careerId: string): SelectedCareerTarget | null {
    const sources = [...this.catalog, ...BOLIVIAN_INSTITUTIONS_CATALOG];
    for (const inst of sources) {
      const career = inst.careers.find(c => c.id === careerId);
      if (career) {
        return {
          careerId: career.id,
          careerName: career.careerName,
          facultyName: career.facultyName,
          institutionId: inst.id,
          institutionAcronym: inst.acronym,
          institutionName: inst.fullName,
          department: inst.department,
          cutoffScore: career.historicalCutoffScore,
          examDurationMinutes: career.typicalExamDurationMinutes,
          subjectWeights: career.subjectWeights,
          savedAtIso: new Date().toISOString()
        };
      }
    }
    return null;
  }

  public static getSavedCareersList(): SelectedCareerTarget[] {
    if (typeof window === 'undefined') {
      return [];
    }

    try {
      const scopedKey = buildScopedKey(STORAGE_SAVED_CAREERS_LIST_KEY, this.currentUserId);
      const raw = localStorage.getItem(scopedKey);
      if (!raw) {
        // Usuario nuevo: siempre inicia con su módulo limpio y vacío para elegir sus propias carreras/materias
        return [];
      }
      const parsed = JSON.parse(raw) as SelectedCareerTarget[];
      if (Array.isArray(parsed)) {
        return parsed.map(saved => {
          const fresh = this.findCareerTargetById(saved.careerId);
          return fresh ? { ...fresh, savedAtIso: saved.savedAtIso } : saved;
        });
      }
      return [];
    } catch {
      return [];
    }
  }

  public static saveCareersList(list: SelectedCareerTarget[]): void {
    if (typeof window === 'undefined') return;
    try {
      const scopedKey = buildScopedKey(STORAGE_SAVED_CAREERS_LIST_KEY, this.currentUserId);
      localStorage.setItem(scopedKey, JSON.stringify(list));
    } catch (err) {
      console.error('Error saving career list to localStorage:', err);
    }
  }

  /**
   * Hidrata desde Supabase las carreras guardadas exclusivas del usuario autenticado.
   * Si es un usuario nuevo (0 registros en la nube), garantiza que inicie vacío ([]).
   */
  public static async hydrateUserCareersFromSupabase(
    userId: string
  ): Promise<{ readonly list: SelectedCareerTarget[]; readonly activeCareerId: string }> {
    this.setCurrentUserId(userId);
    const localList = this.getSavedCareersList();
    const localActive = this.getActiveCareerId();

    const client = supabaseWrapper.getClient();
    if (!client || !supabaseWrapper.hasActiveConnection() || !isRealCloudUserId(userId)) {
      return { list: localList, activeCareerId: localActive };
    }

    try {
      const { data, error } = await client
        .from('carreras_postuladas')
        .select('carrera_id, es_activa, fecha_ultimo_estudio')
        .eq('usuario_id', userId);

      if (error || !Array.isArray(data)) {
        return { list: localList, activeCareerId: localActive };
      }

      if (data.length === 0) {
        // Usuario nuevo sin carreras en Supabase: respetar su estado local si ya eligió en esta sesión o vacío []
        return { list: localList, activeCareerId: localActive };
      }

      const hydrated: SelectedCareerTarget[] = [];
      let cloudActiveId = '';

      data.forEach((row: any) => {
        const cId = String(row.carrera_id || '');
        if (!cId) return;
        const found = this.findCareerTargetById(cId);
        if (found) {
          hydrated.push({
            ...found,
            savedAtIso: row.fecha_ultimo_estudio || found.savedAtIso
          });
          if (row.es_activa) cloudActiveId = cId;
        }
      });

      this.saveCareersList(hydrated);
      const resolvedActive = cloudActiveId || hydrated[0]?.careerId || '';
      if (resolvedActive) {
        localStorage.setItem(
          buildScopedKey(STORAGE_ACTIVE_CAREER_ID_KEY, this.currentUserId),
          resolvedActive
        );
      }
      return { list: hydrated, activeCareerId: resolvedActive };
    } catch {
      return { list: localList, activeCareerId: localActive };
    }
  }

  /**
   * Sincroniza en segundo plano la carrera activa y la lista de carreras seleccionadas
   * con las tablas perfiles_usuario y carreras_postuladas en Supabase para el usuario actual.
   */
  public static async syncCareerStateWithSupabase(
    activeCareerId: string | null,
    savedList: ReadonlyArray<SelectedCareerTarget>,
    removedCareerId?: string
  ): Promise<void> {
    const client = supabaseWrapper.getClient();
    const userId = this.currentUserId;
    if (!client || !supabaseWrapper.hasActiveConnection() || !isRealCloudUserId(userId) || !userId) {
      return;
    }

    try {
      // 1. Actualizar carrera_activa_id en perfiles_usuario (si existe)
      await client
        .from('perfiles_usuario')
        .update({
          carrera_activa_id: activeCareerId || null,
          fecha_actualizacion: new Date().toISOString()
        })
        .eq('id', userId);

      // 2. Si se eliminó una carrera, borrarla de carreras_postuladas
      if (removedCareerId) {
        await client
          .from('carreras_postuladas')
          .delete()
          .eq('usuario_id', userId)
          .eq('carrera_id', removedCareerId);
      }

      // 3. Upsert de las carreras seleccionadas actuales del usuario
      for (const item of savedList) {
        await client.from('carreras_postuladas').upsert(
          {
            usuario_id: userId,
            carrera_id: item.careerId,
            institucion_id: item.institutionId,
            categoria_postulacion: inferCategoryFromTarget(item),
            es_activa: item.careerId === activeCareerId,
            puntaje_objetivo: item.cutoffScore,
            fecha_ultimo_estudio: new Date().toISOString()
          },
          { onConflict: 'usuario_id,carrera_id' }
        );
      }
    } catch {
      // No interrumpir UX local si la carrera es solo local o no hay red temporal
    }
  }

  public static addCareerToList(target: SelectedCareerTarget): SelectedCareerTarget[] {
    const current = this.getSavedCareersList();
    const exists = current.some(c => c.careerId === target.careerId);
    const updated = exists
      ? current.map(c => (c.careerId === target.careerId ? target : c))
      : [...current, target];
    this.saveCareersList(updated);
    void this.syncCareerStateWithSupabase(target.careerId, updated);
    return updated;
  }

  public static removeCareerFromList(careerId: string): SelectedCareerTarget[] {
    return this.removeCareerAndPurgeAllProgress(careerId);
  }

  /**
   * Obtiene un resumen real del avance que el estudiante tiene guardado en una carrera
   * para mostrarlo en el selector "Mis Carreras" y en la advertencia antes de eliminar.
   */
  public static getCareerProgressSummary(
    careerId: string,
    cutoffScore: number = 60
  ): {
    readonly hasDiagnostic: boolean;
    readonly currentScore: number | null;
    readonly isPlanConfirmed: boolean;
    readonly completedChallengesCount: number;
    readonly hasAnyProgress: boolean;
  } {
    if (typeof window === 'undefined') {
      return {
        hasDiagnostic: false,
        currentScore: null,
        isPlanConfirmed: false,
        completedChallengesCount: 0,
        hasAnyProgress: false
      };
    }

    let hasDiagnostic = false;
    let currentScore: number | null = null;
    let isPlanConfirmed = false;
    let completedChallengesCount = 0;

    try {
      const rawGap = localStorage.getItem(scopedUserCareerKey('SELAH_GAP_DIAGNOSTIC_V2_', careerId));
      if (rawGap) {
        const parsedGap = JSON.parse(rawGap);
        if (parsedGap && parsedGap.hasTakenDiagnostic) {
          hasDiagnostic = true;
          currentScore = typeof parsedGap.currentScore === 'number' ? parsedGap.currentScore : cutoffScore;
        }
      }

      const rawPlan = localStorage.getItem(scopedUserCareerKey('selah_study_plan_', careerId));
      if (rawPlan) {
        const parsedPlan = JSON.parse(rawPlan);
        isPlanConfirmed = Boolean(parsedPlan?.isPlanConfirmed);
      }

      const rawRoadmap = localStorage.getItem(scopedUserKey('SELAH_STUDENT_ROADMAP_PROGRESS_V1'));
      if (rawRoadmap) {
        const ids: string[] = JSON.parse(rawRoadmap);
        if (Array.isArray(ids)) {
          const prefix = `mashal-${careerId}-`;
          completedChallengesCount = ids.filter(id => id.startsWith(prefix)).length;
        }
      }
    } catch {
      // Ignorar errores de parseo
    }

    return {
      hasDiagnostic,
      currentScore,
      isPlanConfirmed,
      completedChallengesCount,
      hasAnyProgress: hasDiagnostic || isPlanConfirmed || completedChallengesCount > 0
    };
  }

  /**
   * Elimina la carrera de "Mis Carreras" y BORRA TODO su progreso local y en Supabase
   * (Diagnóstico, Plan de Estudio, Retos completados, Actividades Diarias y Simulacros).
   */
  public static removeCareerAndPurgeAllProgress(careerId: string): SelectedCareerTarget[] {
    if (typeof window !== 'undefined') {
      try {
        // 1. Borrar Diagnóstico, Plan e Historial de Micro-Simulacros de esta carrera (usuario actual)
        localStorage.removeItem(scopedUserCareerKey('SELAH_GAP_DIAGNOSTIC_V2_', careerId));
        localStorage.removeItem(scopedUserCareerKey('selah_study_plan_', careerId));
        localStorage.removeItem(scopedUserCareerKey('selah_micro_sprint_history_v1_', careerId));

        // 2. Borrar todas las llaves diarias de esta carrera (usuario actual)
        const dailyPrefix = scopedUserCareerKey('selah_daily_routine_v1_', `${careerId}_`);
        const keysToDelete: string[] = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith(dailyPrefix)) {
            keysToDelete.push(k);
          }
        }
        keysToDelete.forEach(k => localStorage.removeItem(k));

        // 3. Limpiar retos y flashcards asociados a esta carrera (usuario actual)
        const challengePrefix = `mashal-${careerId}-`;
        const roadmapKey = scopedUserKey('SELAH_STUDENT_ROADMAP_PROGRESS_V1');
        const rawRoadmap = localStorage.getItem(roadmapKey);
        if (rawRoadmap) {
          const ids: string[] = JSON.parse(rawRoadmap);
          if (Array.isArray(ids)) {
            localStorage.setItem(
              roadmapKey,
              JSON.stringify(ids.filter(id => !id.startsWith(challengePrefix)))
            );
          }
        }

        const datesKey = scopedUserKey('SELAH_CHALLENGE_COMPLETED_DATES_V1');
        const rawDates = localStorage.getItem(datesKey);
        if (rawDates) {
          const dateMap = JSON.parse(rawDates) as Record<string, string>;
          const nextMap: Record<string, string> = {};
          Object.entries(dateMap).forEach(([id, iso]) => {
            if (!id.startsWith(challengePrefix)) nextMap[id] = iso;
          });
          localStorage.setItem(datesKey, JSON.stringify(nextMap));
        }

        const flashcardsKey = scopedUserKey('selah_flashcard_5s_mastered_v2');
        const rawFlashcards = localStorage.getItem(flashcardsKey);
        if (rawFlashcards) {
          const fIds: string[] = JSON.parse(rawFlashcards);
          if (Array.isArray(fIds)) {
            localStorage.setItem(
              flashcardsKey,
              JSON.stringify(fIds.filter(id => !id.startsWith(challengePrefix)))
            );
          }
        }

        // 4. Si había un examen activo de esta carrera, limpiarlo
        const rawActiveExam = localStorage.getItem('SELAH_ACTIVE_EXAM_SESSION_V1');
        if (rawActiveExam) {
          const parsedExam = JSON.parse(rawActiveExam);
          if (parsedExam?.career?.id === careerId) {
            localStorage.removeItem('SELAH_ACTIVE_EXAM_SESSION_V1');
          }
        }
      } catch {
        // Ignorar errores de storage
      }
    }

    const current = this.getSavedCareersList();
    const filtered = current.filter(c => c.careerId !== careerId);
    this.saveCareersList(filtered);
    const nextActive = filtered[0]?.careerId || '';
    if (typeof window !== 'undefined') {
      try {
        const scopedActiveKey = buildScopedKey(STORAGE_ACTIVE_CAREER_ID_KEY, this.currentUserId);
        if (nextActive) {
          localStorage.setItem(scopedActiveKey, nextActive);
        } else {
          localStorage.removeItem(scopedActiveKey);
        }
      } catch {
        // ignore storage error
      }
    }
    void this.purgeCareerFromSupabase(careerId, nextActive || null, filtered);
    return filtered;
  }

  private static async purgeCareerFromSupabase(
    removedCareerId: string,
    nextActiveCareerId: string | null,
    remainingList: ReadonlyArray<SelectedCareerTarget>
  ): Promise<void> {
    const client = supabaseWrapper.getClient();
    const userId = this.currentUserId;
    if (!client || !supabaseWrapper.hasActiveConnection() || !isRealCloudUserId(userId) || !userId) {
      return;
    }

    try {
      await Promise.all([
        client
          .from('diagnosticos_brecha_agi')
          .delete()
          .eq('usuario_id', userId)
          .eq('carrera_id', removedCareerId),
        client
          .from('planes_estudio_postulante')
          .delete()
          .eq('usuario_id', userId)
          .eq('carrera_id', removedCareerId),
        client
          .from('actividades_diarias_progreso')
          .delete()
          .eq('usuario_id', userId)
          .eq('carrera_id', removedCareerId),
        client
          .from('sesiones_simulacro')
          .delete()
          .eq('usuario_id', userId)
          .eq('carrera_id', removedCareerId),
        client
          .from('retos_socraticos_progreso')
          .delete()
          .eq('usuario_id', userId)
          .eq('carrera_id', removedCareerId),
        client
          .from('carreras_postuladas')
          .delete()
          .eq('usuario_id', userId)
          .eq('carrera_id', removedCareerId)
      ]);
      await this.syncCareerStateWithSupabase(nextActiveCareerId, remainingList);
    } catch {
      // No bloquear la UI local si falla la red
    }
  }

  public static getActiveCareerId(): string {
    if (typeof window === 'undefined') {
      return '';
    }
    try {
      const list = this.getSavedCareersList();
      if (list.length === 0) return '';
      const scopedActiveKey = buildScopedKey(STORAGE_ACTIVE_CAREER_ID_KEY, this.currentUserId);
      const active = localStorage.getItem(scopedActiveKey);
      if (active && list.some(c => c.careerId === active)) {
        return active;
      }
      return list[0]?.careerId || '';
    } catch {
      return '';
    }
  }

  public static setActiveCareerId(careerId: string): void {
    if (typeof window === 'undefined') return;
    try {
      const scopedActiveKey = buildScopedKey(STORAGE_ACTIVE_CAREER_ID_KEY, this.currentUserId);
      if (!careerId) {
        localStorage.removeItem(scopedActiveKey);
      } else {
        localStorage.setItem(scopedActiveKey, careerId);
      }
      const list = this.getSavedCareersList();
      void this.syncCareerStateWithSupabase(careerId || null, list);
    } catch (err) {
      console.error('Error saving active career id to localStorage:', err);
    }
  }

  public static getActiveTarget(): SelectedCareerTarget {
    const activeId = this.getActiveCareerId();
    const list = this.getSavedCareersList();
    const match = list.find(c => c.careerId === activeId);
    if (match) return match;

    const fromCatalog = this.findCareerTargetById(activeId);
    if (fromCatalog) return fromCatalog;

    return list[0] || this.getDefaultTarget();
  }

  public static getSavedTarget(): SelectedCareerTarget {
    return this.getActiveTarget();
  }

  public static saveTarget(target: SelectedCareerTarget): void {
    this.addCareerToList(target);
    this.setActiveCareerId(target.careerId);
  }

  private static getDefaultTarget(): SelectedCareerTarget {
    const defaultCareer = this.findCareerTargetById('umsa-medicina');
    if (defaultCareer) {
      return defaultCareer;
    }

    return {
      careerId: 'umsa-medicina',
      careerName: 'Medicina',
      facultyName: 'Facultad de Medicina, Enfermería y Nutrición (FMENT)',
      institutionId: 'umsa',
      institutionAcronym: 'UMSA',
      institutionName: 'Universidad Mayor de San Andrés',
      department: 'LA_PAZ',
      cutoffScore: 89.5,
      examDurationMinutes: 100,
      subjectWeights: [
        { subjectId: 'bio', name: 'Biología Celular y Humana', weightPercentage: 35, defaultQuestionCount: 35 },
        { subjectId: 'qui', name: 'Química General y Orgánica', weightPercentage: 30, defaultQuestionCount: 30 },
        { subjectId: 'fis', name: 'Física Médica y Mecánica', weightPercentage: 20, defaultQuestionCount: 20 },
        { subjectId: 'leng', name: 'Lenguaje y Comprensión', weightPercentage: 15, defaultQuestionCount: 15 }
      ],
      savedAtIso: new Date().toISOString()
    };
  }
}
