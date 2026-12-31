import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import {
  Tag,
  Building2,
  BookOpen,
  FileCheck2,
  GraduationCap,
  Layers,
  Database,
  Plus,
  Edit3,
  Trash2,
  RefreshCw,
  LogOut,
  ArrowLeft,
  Menu,
  X,
  CheckCircle2,
  AlertCircle,
  Sun,
  Moon,
  ChevronRight,
  Save,
  Activity,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
  MessageSquare,
  GitBranch,
  QrCode,
  Users,
  Wallet,
  Calculator,
  FlaskConical,
  Zap,
  Brain,
  Dna
} from 'lucide-react';
import {
  AdminCatalogSnapshot,
  AdminTableCounts,
  AdmissionExamRecord,
  CareerProgramRecord,
  ExamSubjectWeightRecord,
  InstitutionRecord,
  InstitutionTypeRecord,
  SubjectRecord,
  SubtopicRecord,
  TopicRecord
} from '../../types/adminSchema';
import { AdminCatalogService } from '../../domain/services/adminCatalogService';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { fetchAllSupabaseRows } from '../../infrastructure/supabase/supabasePagination';
import { QuestionCanonical } from '../../types/questions';
import { ADMIN_TOKENS } from './adminTokens';
import { AdminSelect } from './AdminSelect';
import {
  buildInstitutionTreeList,
  HierarchyFilterBar,
  matchesInstitutionHierarchyFilter
} from './HierarchyInstitutionPicker';
import {
  AdmissionExamModal,
  CareerProgramModal,
  ConfirmDeleteModal,
  InstitutionModal,
  InstitutionTypeModal,
  SubjectModal
} from './AdminModals';
import { CurriculumAndQuestionsSection } from './CurriculumAndQuestionsSection';
const DeepSeekIngestionSection = lazy(() =>
  import('./DeepSeekIngestionSection').then(m => ({ default: m.DeepSeekIngestionSection }))
);
const MathLevelingFactorySection = lazy(() =>
  import('./MathLevelingFactorySection').then(m => ({ default: m.MathLevelingFactorySection }))
);
const ChemistryLevelingFactorySection = lazy(() =>
  import('./ChemistryLevelingFactorySection').then(m => ({
    default: m.ChemistryLevelingFactorySection
  }))
);
const PhysicsLevelingFactorySection = lazy(() =>
  import('./PhysicsLevelingFactorySection').then(m => ({
    default: m.PhysicsLevelingFactorySection
  }))
);
const LogicLevelingFactorySection = lazy(() =>
  import('./LogicLevelingFactorySection').then(m => ({
    default: m.LogicLevelingFactorySection
  }))
);
const BiologyLevelingFactorySection = lazy(() =>
  import('./BiologyLevelingFactorySection').then(m => ({
    default: m.BiologyLevelingFactorySection
  }))
);
import { SupabaseDatabaseInspector, InspectorTabId } from './SupabaseDatabaseInspector';
import { AdminDoubtInboxSection } from './AdminDoubtInboxSection';
import { AdminJoyfulClosingsSection } from './AdminJoyfulClosingsSection';
import { AdminFamiliesInspectorSection } from './AdminFamiliesInspectorSection';
import { AdminQrPaymentsSection } from './AdminQrPaymentsSection';
import { AdminCrmWhatsAppSection } from './AdminCrmWhatsAppSection';
import { AdminUsersSection } from './AdminUsersSection';
import { AdminFinanceSection } from './AdminFinanceSection';
import { ReadingBaseRecord } from '../../domain/services/questionReviewService';
import { AuthenticatedUser } from '../../types/auth';
import { getSitePortalConfig } from '../../config/sitePortalConfig';

export type AdminPortalFilter = 'ALL' | 'CAMPAMENTOS' | 'INGRESO';

export type AdminTab =
  | 'tipos_institucion'
  | 'instituciones'
  | 'examenes_materias'
  | 'carreras'
  | 'curriculo_preguntas'
  | 'familias'
  | 'ingesta_ia'
  | 'fabrica_mate'
  | 'fabrica_quimica'
  | 'fabrica_fisica'
  | 'fabrica_logica'
  | 'fabrica_biologia'
  | 'buzon_dudas'
  | 'versos_cierre'
  | 'usuarios'
  | 'finanzas'
  | 'pagos_qr'
  | 'crm_whatsapp'
  | 'supabase_db';

const REVISOR_ALLOWED_TABS: ReadonlyArray<AdminTab> = [
  'curriculo_preguntas',
  'familias',
  'buzon_dudas'
];

interface AdminDashboardViewProps {
  readonly onBackToJourney: () => void;
  readonly role?: 'ADMIN' | 'REVISOR';
  readonly currentUser?: AuthenticatedUser | null;
  readonly onImpersonateUser?: (user: AuthenticatedUser) => void;
  readonly roleSwitcherSlot?: React.ReactNode;
}

interface PendingDeletion {
  readonly kind: 'tipo' | 'institucion' | 'materia' | 'examen' | 'carrera';
  readonly id: string;
  readonly label: string;
  readonly detail: string;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  onBackToJourney,
  role = 'ADMIN',
  currentUser = null,
  onImpersonateUser,
  roleSwitcherSlot
}) => {
  const isRevisor = role === 'REVISOR';
  const [portalFilter, setPortalFilter] = useState<AdminPortalFilter>(() => {
    const mode = getSitePortalConfig().mode;
    if (mode === 'CAMPAMENTOS') return 'CAMPAMENTOS';
    if (mode === 'INGRESO') return 'INGRESO';
    return 'ALL';
  });
  const [activeTab, setActiveTab] = useState<AdminTab>(() => {
    if (isRevisor) return 'curriculo_preguntas';
    return getSitePortalConfig().mode === 'CAMPAMENTOS' ? 'fabrica_mate' : 'instituciones';
  });
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() =>
    document.documentElement.classList.contains('dark')
  );

  // Estado de carga y datos relacionales reales (1-a-1 con 01_ESTRUCTURA_SUPABASE_SELAH.sql)
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isMutating, setIsMutating] = useState<boolean>(false);
  const [isCloudConnected, setIsCloudConnected] = useState<boolean>(() =>
    supabaseWrapper.hasActiveConnection()
  );
  const [catalog, setCatalog] = useState<AdminCatalogSnapshot>({
    tiposInstitucion: [],
    instituciones: [],
    materias: [],
    examenes: [],
    examenMaterias: [],
    carreras: [],
    temas: [],
    subtemas: [],
    isFromCloud: false
  });
  const [questionsFromDb, setQuestionsFromDb] = useState<QuestionCanonical[]>([]);
  const [readingsFromDb, setReadingsFromDb] = useState<ReadingBaseRecord[]>([]);
  const [tableCounts, setTableCounts] = useState<AdminTableCounts | null>(null);
  const [pendingDoubtsCount, setPendingDoubtsCount] = useState<number>(0);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Filtros jerárquicos en pestaña Instituciones
  const [filterTypeId, setFilterTypeId] = useState<string>('ALL');
  const [selectedParentId, setSelectedParentId] = useState<string>('ALL');

  // Filtros en pestaña Exámenes Oficiales
  const [examTypeFilterId, setExamTypeFilterId] = useState<string>('ALL');
  const [examRootFilterId, setExamRootFilterId] = useState<string>('ALL');
  const [examBranchFilterId, setExamBranchFilterId] = useState<string>('ALL');
  const [examSearchQuery, setExamSearchQuery] = useState<string>('');

  // Filtros en pestaña Carreras (Tipo -> Matriz -> Sub-sede + Búsqueda)
  const [careerTypeFilterId, setCareerTypeFilterId] = useState<string>('ALL');
  const [careerRootFilterId, setCareerRootFilterId] = useState<string>('ALL');
  const [careerBranchFilterId, setCareerBranchFilterId] = useState<string>('ALL');
  const [careerSearchQuery, setCareerSearchQuery] = useState<string>('');

  // Estados de Modales CRUD (Cero window.prompt / window.confirm)
  const [modalTipo, setModalTipo] = useState<{ record: InstitutionTypeRecord; isNew: boolean } | null>(null);
  const [modalInst, setModalInst] = useState<{ record: InstitutionRecord; isNew: boolean } | null>(null);
  const [modalMateria, setModalMateria] = useState<{ record: SubjectRecord; isNew: boolean } | null>(null);
  const [modalExam, setModalExam] = useState<{
    exam: AdmissionExamRecord;
    weights: ReadonlyArray<ExamSubjectWeightRecord>;
    isNew: boolean;
  } | null>(null);
  const [modalCareer, setModalCareer] = useState<{ record: CareerProgramRecord; isNew: boolean } | null>(null);
  const [pendingDelete, setPendingDelete] = useState<PendingDeletion | null>(null);

  // Credenciales Supabase manuales (si no están en .env - nunca pre-cargar URL en texto plano)
  const [supabaseUrlInput, setSupabaseUrlInput] = useState<string>('');
  const [supabaseKeyInput, setSupabaseKeyInput] = useState<string>('');
  const [inspectorInitialTab, setInspectorInitialTab] = useState<InspectorTabId>('PREGUNTAS_MASHAL');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('SELAH_ADMIN_SIDEBAR_COLLAPSED_V1') === 'true';
    } catch {
      return false;
    }
  });

  const toggleSidebarCollapsed = () => {
    setIsSidebarCollapsed(prev => {
      const next = !prev;
      try {
        localStorage.setItem('SELAH_ADMIN_SIDEBAR_COLLAPSED_V1', String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const notify = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4500);
  }, []);

  const loadAllData = useCallback(async () => {
    setIsLoading(true);
    try {
      const connected = supabaseWrapper.hasActiveConnection();
      setIsCloudConnected(connected);
      const snap = await AdminCatalogService.fetchAllCatalog();
      setCatalog(snap);

      if (connected) {
        const client = supabaseWrapper.getClient();
        if (client) {
          const baseQuestionCols =
            'id, materia_id, tema_id, subtema_id, lectura_id, libro_id, institucion_origen_id, gestion_examen_origen, fuente_bibliografica, pagina_referencia, cita_norma_legal, familia_concepto_id, es_pregunta_principal, variante_num, dificultad, tiempo_estimado_segundos, pregunta_latex, imagen_url, analisis_trampa, solucion_paso_a_paso, tip_examen, analogia_mashal, regla_de_oro, pista_salvavidas, estado, nombre_revisor, fecha_revision, notas_auditoria';

          const [counts, qResInitial, optRes, lectRes] = await Promise.all([
            AdminCatalogService.fetchLiveTableCounts(),
            fetchAllSupabaseRows(
              (from, to) =>
                client
                  .from('preguntas_banco_canonico')
                  .select(`${baseQuestionCols}, uso_pedagogico, examen_admision_id`)
                  .range(from, to),
              { maxRows: 10000 }
            ),
            fetchAllSupabaseRows(
              (from, to) =>
                client
                  .from('opciones_pregunta')
                  .select('id, pregunta_id, letra, texto_latex, es_correcta, tipo_trampa_cognitiva, explicacion_latex')
                  .range(from, to),
              { maxRows: 40000 }
            ),
            fetchAllSupabaseRows(
              (from, to) =>
                client
                  .from('lecturas_base')
                  .select('id, materia_id, institucion_id, titulo, contenido_markdown, autor_o_fuente, pagina_referencia, tiempo_lectura_segundos')
                  .range(from, to),
              { maxRows: 4000 }
            )
          ]);
          let qRes: { data: any[] | null; error: any } = qResInitial;
          if (qRes.error && String(qRes.error.code) === '42703') {
            qRes = await fetchAllSupabaseRows(
              (from, to) =>
                client
                  .from('preguntas_banco_canonico')
                  .select(baseQuestionCols)
                  .range(from, to),
              { maxRows: 10000 }
            );
          }
          setTableCounts(counts);
          if (lectRes.data) {
            setReadingsFromDb(
              lectRes.data.map((l: any) => ({
                id: l.id,
                materia_id: l.materia_id || undefined,
                institucion_id: l.institucion_id || null,
                titulo: l.titulo || '',
                contenido_markdown: l.contenido_markdown || '',
                autor_o_fuente: l.autor_o_fuente || null,
                pagina_referencia: l.pagina_referencia || null,
                tiempo_lectura_segundos: l.tiempo_lectura_segundos || null
              }))
            );
          }
          if (qRes.data) {
            const matMap = new Map(snap.materias.map(m => [m.id, m.nombre]));
            const topicMap = new Map(snap.temas.map(t => [t.id, t.nombre]));
            const subtopicMap = new Map(snap.subtemas.map(st => [st.id, st.nombre]));
            const readingMap = new Map<string, any>();
            (lectRes.data || []).forEach((l: any) => readingMap.set(l.id, l));
            const optionsByQuestion = new Map<string, any[]>();
            (optRes.data || []).forEach((o: any) => {
              const list = optionsByQuestion.get(o.pregunta_id) || [];
              list.push({
                id: o.id,
                label: o.letra || 'A',
                textLatex: o.texto_latex || '',
                isCorrect: Boolean(o.es_correcta),
                cognitiveTrapType: o.tipo_trampa_cognitiva || undefined,
                explanationLatex: o.explicacion_latex || undefined
              });
              optionsByQuestion.set(o.pregunta_id, list);
            });

            setQuestionsFromDb(
              qRes.data.map((r: any) => {
                const linkedReading = r.lectura_id ? readingMap.get(r.lectura_id) : undefined;
                return {
                  id: r.id,
                  institutionId: r.institucion_origen_id || 'general',
                  subjectCode: r.materia_id,
                  subjectName: matMap.get(r.materia_id) || r.materia_id,
                  topicId: r.tema_id || undefined,
                  topic: r.tema_id ? topicMap.get(r.tema_id) || r.tema_id : '',
                  subtopicId: r.subtema_id || undefined,
                  subtopic: r.subtema_id ? subtopicMap.get(r.subtema_id) || r.subtema_id : undefined,
                  examSessionOrigin: r.gestion_examen_origen || undefined,
                  bibliographicSource: r.fuente_bibliografica || undefined,
                  pageReference: r.pagina_referencia || undefined,
                  legalCitation: r.cita_norma_legal || undefined,
                  readingId: r.lectura_id || undefined,
                  readingTitle: linkedReading?.titulo || undefined,
                  readingContentMarkdown: linkedReading?.contenido_markdown || undefined,
                  readingSource: linkedReading?.autor_o_fuente || undefined,
                  readingPage: linkedReading?.pagina_referencia || undefined,
                  difficultyLevel: r.dificultad || 3,
                  estimatedSeconds: r.tiempo_estimado_segundos || 90,
                  questionLatex: r.pregunta_latex,
                  diagramImageUrl: r.imagen_url || undefined,
                  options: (optionsByQuestion.get(r.id) || []).sort((a, b) =>
                    String(a.label).localeCompare(String(b.label))
                  ),
                  conceptFamilyId: r.familia_concepto_id || undefined,
                  isMainQuestion: r.es_pregunta_principal ?? true,
                  variantNumber: r.variante_num || 1,
                  trapAnalysis: r.analisis_trampa || undefined,
                  stepByStepSolution: r.solucion_paso_a_paso || undefined,
                  examTip: r.tip_examen || undefined,
                  mashalAnalogy: r.analogia_mashal || undefined,
                  goldenRule: r.regla_de_oro || undefined,
                  lifelineHint: r.pista_salvavidas || undefined,
                  status: (r.estado || 'REVISION') as any,
                  pedagogicalUse: (r.uso_pedagogico || 'EXAMEN_OFICIAL') as any,
                  examId: r.examen_admision_id || undefined,
                  reviewedBy: r.nombre_revisor || undefined,
                  reviewDate: r.fecha_revision || undefined,
                  auditNotes: r.notas_auditoria || undefined
                };
              })
            );
          }
        }
      }
    } catch (err: any) {
      notify(err?.message || 'Error cargando datos del catálogo.', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
  };

  // =========================================================================
  // DERIVACIONES JERÁRQUICAS LIMPIAS (Padre -> Hijas -> Nietas)
  // =========================================================================
  const childrenByParentId = useMemo(() => {
    const map = new Map<string, InstitutionRecord[]>();
    for (const inst of catalog.instituciones) {
      if (!inst.institucion_padre_id) continue;
      const list = map.get(inst.institucion_padre_id) || [];
      list.push(inst);
      map.set(inst.institucion_padre_id, list);
    }
    return map;
  }, [catalog.instituciones]);

  const rootInstitutions = useMemo(
    () =>
      catalog.instituciones.filter(i => {
        if (i.institucion_padre_id !== null) return false;
        if (filterTypeId === 'ALL') return true;
        if (i.tipo_institucion === filterTypeId) return true;
        const children = childrenByParentId.get(i.id) || [];
        return children.some(
          ch =>
            ch.tipo_institucion === filterTypeId ||
            (childrenByParentId.get(ch.id) || []).some(gc => gc.tipo_institucion === filterTypeId)
        );
      }),
    [catalog.instituciones, filterTypeId, childrenByParentId]
  );

  const displayedRootInstitutions = useMemo(() => {
    if (selectedParentId === 'ALL') return rootInstitutions;
    return rootInstitutions.filter(r => r.id === selectedParentId);
  }, [rootInstitutions, selectedParentId]);

  const instById = useMemo(() => {
    const map = new Map<string, InstitutionRecord>();
    catalog.instituciones.forEach(i => map.set(i.id, i));
    return map;
  }, [catalog.instituciones]);

  const typeById = useMemo(() => {
    const map = new Map<string, InstitutionTypeRecord>();
    catalog.tiposInstitucion.forEach(t => map.set(t.id, t));
    return map;
  }, [catalog.tiposInstitucion]);

  const examById = useMemo(() => {
    const map = new Map<string, AdmissionExamRecord>();
    catalog.examenes.forEach(e => map.set(e.id, e));
    return map;
  }, [catalog.examenes]);

  const subjectById = useMemo(() => {
    const map = new Map<string, SubjectRecord>();
    catalog.materias.forEach(m => map.set(m.id, m));
    return map;
  }, [catalog.materias]);

  const institutionTreeNodes = useMemo(
    () => buildInstitutionTreeList(catalog.instituciones),
    [catalog.instituciones]
  );

  const filteredExams = useMemo(() => {
    const q = examSearchQuery.trim().toLowerCase();
    return catalog.examenes.filter(ex => {
      const hierarchyMatch = matchesInstitutionHierarchyFilter(
        ex.institucion_id,
        examTypeFilterId,
        examRootFilterId,
        examBranchFilterId,
        catalog.instituciones,
        institutionTreeNodes
      );
      if (!hierarchyMatch) return false;
      if (!q) return true;
      const owner = instById.get(ex.institucion_id);
      const haystack = `${ex.id} ${ex.nombre_examen} ${ex.modalidad} ${owner?.sigla || ''} ${owner?.nombre || ''}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [
    catalog.examenes,
    catalog.instituciones,
    institutionTreeNodes,
    examTypeFilterId,
    examRootFilterId,
    examBranchFilterId,
    examSearchQuery,
    instById
  ]);

  const filteredCareers = useMemo(() => {
    const q = careerSearchQuery.trim().toLowerCase();
    return catalog.carreras.filter(car => {
      const hierarchyMatch = matchesInstitutionHierarchyFilter(
        car.institucion_id,
        careerTypeFilterId,
        careerRootFilterId,
        careerBranchFilterId,
        catalog.instituciones,
        institutionTreeNodes
      );
      if (!hierarchyMatch) return false;
      if (!q) return true;
      const inst = instById.get(car.institucion_id);
      const haystack = `${car.id} ${car.nombre_carrera} ${car.codigo || ''} ${inst?.sigla || ''} ${inst?.nombre || ''} ${inst?.ciudad_o_municipio || ''}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [
    catalog.carreras,
    catalog.instituciones,
    institutionTreeNodes,
    careerTypeFilterId,
    careerRootFilterId,
    careerBranchFilterId,
    careerSearchQuery,
    instById
  ]);

  // =========================================================================
  // ACCIONES DE APERTURA DE MODALES
  // =========================================================================
  const openNewInstitutionTypeModal = () => {
    setModalTipo({
      isNew: true,
      record: { id: '', nombre: '', descripcion: '', activo: true }
    });
  };

  const openNewInstitutionModal = (parentId: string | null = null) => {
    const parent = parentId ? instById.get(parentId) : undefined;
    const preferredType = parent
      ? parent.tipo_institucion === 'ESCUELA_NORMAL'
        ? 'ESCUELA_NORMAL'
        : 'FACULTAD'
      : 'UNIVERSIDAD';
    const resolvedType =
      catalog.tiposInstitucion.find(t => t.id === preferredType)?.id ||
      catalog.tiposInstitucion[0]?.id ||
      '';

    setModalInst({
      isNew: true,
      record: {
        id: '',
        institucion_padre_id: parentId,
        tipo_institucion: resolvedType,
        nombre: '',
        sigla: '',
        departamento: parent ? parent.departamento : 'LA_PAZ',
        ciudad_o_municipio: parent ? parent.ciudad_o_municipio : '',
        logo_url: '',
        activo: true
      }
    });
  };

  const openNewSubjectModal = () => {
    setModalMateria({
      isNew: true,
      record: {
        id: '',
        nombre: '',
        codigo: '',
        area_conocimiento: 'CIENCIAS_EXACTAS',
        descripcion: '',
        color_hex: '#06B6D4',
        icono: 'BookOpen',
        activo: true
      }
    });
  };

  const openNewExamModal = () => {
    const firstRoot = rootInstitutions[0];
    const firstChild = firstRoot ? (childrenByParentId.get(firstRoot.id) || [])[0] : undefined;
    const initialInstId =
      firstRoot?.tipo_institucion === 'UNIVERSIDAD' && firstChild
        ? firstChild.id
        : firstRoot?.id || catalog.instituciones[0]?.id || '';

    setModalExam({
      isNew: true,
      exam: {
        id: '',
        institucion_id: initialInstId,
        nombre_examen: '',
        modalidad: 'PSA_DIRECTO',
        duracion_minutos: 120,
        cantidad_preguntas_total: 100,
        activo: true
      },
      weights: []
    });
  };

  const openNewCareerModal = (defaultInstId?: string) => {
    const firstRoot = rootInstitutions[0];
    const firstChild = firstRoot ? (childrenByParentId.get(firstRoot.id) || [])[0] : undefined;
    const targetInstId =
      defaultInstId ||
      (firstRoot?.tipo_institucion === 'UNIVERSIDAD' && firstChild
        ? firstChild.id
        : firstRoot?.id || catalog.instituciones[0]?.id || '');

    const exactExam = catalog.examenes.find(e => e.institucion_id === targetInstId);
    const parentId = instById.get(targetInstId)?.institucion_padre_id;
    const parentExam = parentId
      ? catalog.examenes.find(e => e.institucion_id === parentId)
      : undefined;
    const initialExam = exactExam || parentExam;

    setModalCareer({
      isNew: true,
      record: {
        id: '',
        institucion_id: targetInstId,
        examen_admision_id: initialExam?.id || null,
        nombre_carrera: '',
        codigo: '',
        grado_academico: 'LICENCIATURA',
        puntaje_corte: 60,
        duracion_examen_minutos: initialExam?.duracion_minutos || 120,
        duracion_anios: 5,
        activo: true
      }
    });
  };

  // =========================================================================
  // MANEJADORES DE GUARDADO Y BORRADO CON FEEDBACK REAL DE SUPABASE
  // =========================================================================
  const handleSaveTipo = async (rec: InstitutionTypeRecord) => {
    setIsMutating(true);
    try {
      const next = await AdminCatalogService.upsertInstitutionType(rec);
      setCatalog(next);
      setModalTipo(null);
      notify(`Tipo de institución "${rec.nombre}" guardado en ${next.isFromCloud ? 'Supabase' : 'modo local'}.`);
    } catch (err: any) {
      notify(`Error al guardar tipo: ${err.message}`, 'error');
    } finally {
      setIsMutating(false);
    }
  };

  const handleSaveInstitution = async (rec: InstitutionRecord) => {
    setIsMutating(true);
    try {
      const next = await AdminCatalogService.upsertInstitution(rec);
      setCatalog(next);
      setModalInst(null);
      notify(`Institución "${rec.nombre}" guardada en ${next.isFromCloud ? 'Supabase' : 'modo local'}.`);
    } catch (err: any) {
      notify(`Error al guardar institución: ${err.message}`, 'error');
    } finally {
      setIsMutating(false);
    }
  };

  const handleSaveSubject = async (rec: SubjectRecord) => {
    setIsMutating(true);
    try {
      const next = await AdminCatalogService.upsertSubject(rec);
      setCatalog(next);
      setModalMateria(null);
      notify(`Materia "${rec.nombre}" guardada correctamente.`);
    } catch (err: any) {
      notify(`Error al guardar materia: ${err.message}`, 'error');
    } finally {
      setIsMutating(false);
    }
  };

  const handleSaveExam = async (
    exam: AdmissionExamRecord,
    weights: ReadonlyArray<ExamSubjectWeightRecord>
  ) => {
    setIsMutating(true);
    try {
      const next = await AdminCatalogService.upsertAdmissionExam(exam, weights);
      setCatalog(next);
      setModalExam(null);
      notify(`Examen "${exam.nombre_examen}" y sus ponderaciones guardados.`);
    } catch (err: any) {
      notify(`Error al guardar examen: ${err.message}`, 'error');
    } finally {
      setIsMutating(false);
    }
  };

  const handleSaveCareer = async (rec: CareerProgramRecord) => {
    setIsMutating(true);
    try {
      const next = await AdminCatalogService.upsertCareerProgram(rec);
      setCatalog(next);
      setModalCareer(null);
      notify(`Carrera "${rec.nombre_carrera}" guardada correctamente.`);
    } catch (err: any) {
      notify(`Error al guardar carrera: ${err.message}`, 'error');
    } finally {
      setIsMutating(false);
    }
  };

  const executeConfirmedDelete = async () => {
    if (!pendingDelete) return;
    setIsMutating(true);
    try {
      let next: AdminCatalogSnapshot = catalog;
      if (pendingDelete.kind === 'tipo') {
        next = await AdminCatalogService.deleteInstitutionType(pendingDelete.id);
      } else if (pendingDelete.kind === 'institucion') {
        next = await AdminCatalogService.deleteInstitution(pendingDelete.id);
        if (selectedParentId === pendingDelete.id) setSelectedParentId('ALL');
      } else if (pendingDelete.kind === 'materia') {
        next = await AdminCatalogService.deleteSubject(pendingDelete.id);
      } else if (pendingDelete.kind === 'examen') {
        next = await AdminCatalogService.deleteAdmissionExam(pendingDelete.id);
      } else if (pendingDelete.kind === 'carrera') {
        next = await AdminCatalogService.deleteCareerProgram(pendingDelete.id);
      }
      setCatalog(next);
      notify(`"${pendingDelete.label}" eliminado correctamente.`);
      setPendingDelete(null);
    } catch (err: any) {
      notify(`No se pudo eliminar: ${err.message}`, 'error');
    } finally {
      setIsMutating(false);
    }
  };

  const handleManualSupabaseConnect = async () => {
    const ok = supabaseWrapper.configure(supabaseUrlInput, supabaseKeyInput);
    if (!ok) {
      notify('Verifica que la URL empiece con https:// y la clave pública sea válida.', 'error');
      return;
    }
    await loadAllData();
    notify('Conexión con Supabase actualizada y catálogos recargados.');
  };

  // Menú lateral ordenado exactamente según el modelo relacional de 01_ESTRUCTURA_SUPABASE_SELAH.sql
  const navItems: ReadonlyArray<{
    readonly id: AdminTab;
    readonly scope: AdminPortalFilter;
    readonly step: string;
    readonly title: string;
    readonly subtitle: string;
    readonly count: number;
    readonly icon: React.FC<{ className?: string }>;
  }> = [
      {
        id: 'tipos_institucion',
        scope: 'INGRESO',
        step: 'Paso 1',
        title: 'Tipos de Institución',
        subtitle: 'public.tipos_institucion',
        count: catalog.tiposInstitucion.length,
        icon: Tag
      },
      {
        id: 'instituciones',
        scope: 'INGRESO',
        step: 'Paso 2',
        title: 'Instituciones & Sedes',
        subtitle: 'Padre → Facultad / Normal / UA',
        count: catalog.instituciones.length,
        icon: Building2
      },
      {
        id: 'examenes_materias',
        scope: 'INGRESO',
        step: 'Paso 3',
        title: 'Materias & Exámenes',
        subtitle: 'materias + examenes_admision',
        count: catalog.examenes.length,
        icon: FileCheck2
      },
      {
        id: 'carreras',
        scope: 'INGRESO',
        step: 'Paso 4',
        title: 'Carreras & Programas',
        subtitle: 'public.carreras_programas',
        count: catalog.carreras.length,
        icon: GraduationCap
      },
      {
        id: 'curriculo_preguntas',
        scope: 'ALL',
        step: 'Paso 5',
        title: 'Temas & Preguntas',
        subtitle: 'Temario y Banco Canónico',
        count: catalog.temas.length + questionsFromDb.length,
        icon: Layers
      },
      {
        id: 'familias',
        scope: 'CAMPAMENTOS',
        step: 'Auditoría',
        title: 'Familias Conceptuales',
        subtitle: 'Preguntas + Retos + FAQs',
        count: new Set(questionsFromDb.map(q => q.conceptFamilyId).filter(Boolean)).size,
        icon: GitBranch
      },
      {
        id: 'ingesta_ia',
        scope: 'INGRESO',
        step: 'IA DeepSeek',
        title: 'Ingesta Curricular IA',
        subtitle: 'Extraer, Balancear, Editar & Aprobar',
        count: 359,
        icon: Sparkles
      },
      {
        id: 'fabrica_mate',
        scope: 'CAMPAMENTOS',
        step: 'Mate $0',
        title: 'Fábrica Mate + Mashal',
        subtitle: 'Nivelación Dif. 1-2 ($0 IA)',
        count: 0,
        icon: Calculator
      },
      {
        id: 'fabrica_quimica',
        scope: 'CAMPAMENTOS',
        step: 'Quím $0',
        title: 'Fábrica Química + Mashal',
        subtitle: 'Nivelación Química ($0 IA)',
        count: 0,
        icon: FlaskConical
      },
      {
        id: 'fabrica_fisica',
        scope: 'CAMPAMENTOS',
        step: 'Fís $0',
        title: 'Fábrica Física + Mashal',
        subtitle: 'Nivelación Física ($0 IA)',
        count: 0,
        icon: Zap
      },
      {
        id: 'fabrica_logica',
        scope: 'CAMPAMENTOS',
        step: 'Lóg $0',
        title: 'Fábrica Lógica + Series',
        subtitle: 'Psicotécnico & Series ($0 IA)',
        count: 0,
        icon: Brain
      },
      {
        id: 'fabrica_biologia',
        scope: 'CAMPAMENTOS',
        step: 'Bio $0',
        title: 'Fábrica Biología + ADN',
        subtitle: 'Genética & Anatomía ($0 IA)',
        count: 0,
        icon: Dna
      },
      {
        id: 'buzon_dudas',
        scope: 'ALL',
        step: 'Azriel',
        title: 'Buzón de Dudas',
        subtitle: 'Responder & Publicar FAQs',
        count: pendingDoubtsCount,
        icon: MessageSquare
      },
      {
        id: 'versos_cierre',
        scope: 'CAMPAMENTOS',
        step: 'Versos',
        title: 'Versos Gozosos',
        subtitle: 'Frases bíblicas de cierre',
        count: 0,
        icon: Sparkles
      },
      {
        id: 'usuarios',
        scope: 'ALL',
        step: 'Usuarios',
        title: 'Usuarios y Soporte',
        subtitle: 'Roles, planes y ver cuenta',
        count: 0,
        icon: Users
      },
      {
        id: 'finanzas',
        scope: 'ALL',
        step: 'Finanzas',
        title: 'Ingresos y Meses',
        subtitle: 'Recaudación QR & CSV',
        count: 0,
        icon: Wallet
      },
      {
        id: 'pagos_qr',
        scope: 'ALL',
        step: 'Pagos QR',
        title: 'Pagos QR sin NIT',
        subtitle: 'Webhook Android & Aprobación',
        count: 0,
        icon: QrCode
      },
      {
        id: 'crm_whatsapp',
        scope: 'ALL',
        step: 'CRM IA',
        title: 'CRM WhatsApp + DeepSeek',
        subtitle: 'Bot 24/7, PDF & Rebajas',
        count: 0,
        icon: MessageSquare
      },
      {
        id: 'supabase_db',
        scope: 'ALL',
        step: 'Nube DB',
        title: 'Estado Supabase',
        subtitle: isCloudConnected ? 'Sincronizado en vivo' : 'Modo Local',
        count: isCloudConnected ? 1 : 0,
        icon: Database
      }
    ];

  const baseVisibleNavItems = isRevisor
    ? navItems.filter(item => REVISOR_ALLOWED_TABS.includes(item.id))
    : navItems;

  const visibleNavItems =
    portalFilter === 'ALL'
      ? baseVisibleNavItems
      : baseVisibleNavItems.filter(item => item.scope === 'ALL' || item.scope === portalFilter);

  const handlePortalFilterChange = (nextFilter: AdminPortalFilter) => {
    setPortalFilter(nextFilter);
    if (nextFilter === 'ALL') return;
    const nextItems = baseVisibleNavItems.filter(
      item => item.scope === 'ALL' || item.scope === nextFilter
    );
    if (!nextItems.some(item => item.id === activeTab) && nextItems.length > 0) {
      setActiveTab(nextItems[0].id);
    }
  };

  return (
    <div className={`fixed inset-0 z-40 flex h-screen w-screen overflow-hidden ${ADMIN_TOKENS.shellBg}`}>
      {/* OVERLAY MÓVIL */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* ===================================================================== */}
      {/* SIDEBAR LATERAL EXCLUSIVO DEL ADMINISTRADOR (Orden Relacional 1..6)   */}
      {/* ===================================================================== */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 ${isSidebarCollapsed ? 'w-72 md:w-[76px] md:px-2.5' : 'w-72 px-4'
          } py-4 ${ADMIN_TOKENS.sidebarBg} flex flex-col justify-between transition-all duration-200 ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
          }`}
      >
        <div className="space-y-4 overflow-y-auto">
          {/* Identidad Consola + Botón Replegar a Iconos */}
          <div
            className={`flex items-center pb-3 border-b border-slate-800 ${isSidebarCollapsed ? 'md:flex-col md:gap-2 md:justify-center justify-between' : 'justify-between'
              }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src="/logo-proyectoedu.png"
                alt="Logo proyectoedu.cloud"
                className="w-9 h-9 rounded-xl object-cover bg-white p-0.5 shrink-0 shadow-sm border border-slate-700"
                title="proyectoedu.cloud Admin • Esquema Relacional v7.0"
              />
              <div className={isSidebarCollapsed ? 'md:hidden' : ''}>
                <h1 className="text-sm font-black text-white leading-tight">
                  {isRevisor ? 'proyectoedu.cloud Revisor' : 'proyectoedu.cloud Admin'}
                </h1>
                <span className={`text-[10px] font-bold ${isRevisor ? 'text-amber-400' : 'text-cyan-400'}`}>
                  {isRevisor ? 'Revisión Académica' : 'Esquema Relacional v7.0'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={toggleSidebarCollapsed}
                className="hidden md:flex p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-cyan-300 transition-colors"
                title={isSidebarCollapsed ? 'Expandir menú lateral' : 'Replegar menú a solo iconos'}
              >
                {isSidebarCollapsed ? (
                  <PanelLeftOpen className="w-4 h-4" />
                ) : (
                  <PanelLeftClose className="w-4 h-4" />
                )}
              </button>
              <button
                onClick={() => setIsMobileSidebarOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white md:hidden"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Selector de contexto de Portal para Admin */}
          {!isSidebarCollapsed && !isRevisor && (
            <div className="mb-3 p-1 rounded-xl bg-slate-950/90 border border-slate-800 grid grid-cols-3 gap-1">
              {(
                [
                  { id: 'ALL', label: 'Todos' },
                  { id: 'CAMPAMENTOS', label: '⛺ Camps' },
                  { id: 'INGRESO', label: '🎓 ESFM' }
                ] as const
              ).map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handlePortalFilterChange(opt.id)}
                  className={`py-1.5 px-1.5 rounded-lg text-[10px] font-black transition-all ${
                    portalFilter === opt.id
                      ? 'bg-cyan-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {/* Módulos en orden exacto de llaves foráneas */}
          <nav className="space-y-1.5">
            {!isSidebarCollapsed && (
              <span className="px-2 text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-2">
                {isRevisor ? 'Módulos de Revisión' : 'Secuencia de Carga (BD)'}
              </span>
            )}
            {visibleNavItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  title={`${item.title} (${item.step} • ${item.count})`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileSidebarOpen(false);
                  }}
                  className={`w-full rounded-xl transition-all flex items-center ${isSidebarCollapsed
                    ? 'md:justify-center md:p-2.5 justify-between p-2.5 text-left relative'
                    : 'justify-between gap-2 p-2.5 text-left'
                    } ${isActive
                      ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 font-black shadow-md'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                    }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-slate-950' : 'text-cyan-400'}`} />
                    <div className={`min-w-0 ${isSidebarCollapsed ? 'md:hidden' : ''}`}>
                      <span className="text-xs font-bold block truncate">{item.title}</span>
                      <span
                        className={`text-[10px] block truncate ${isActive ? 'text-slate-900 font-semibold' : 'text-slate-400'
                          }`}
                      >
                        {item.step} • {item.subtitle}
                      </span>
                    </div>
                  </div>
                  {item.id !== 'supabase_db' && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-black shrink-0 ${isSidebarCollapsed ? 'md:hidden' : ''
                        } ${isActive ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-slate-300'
                        }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Pie del Sidebar */}
        <div className="pt-3 border-t border-slate-800 space-y-2.5">
          <div
            className={`px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center text-[11px] ${isSidebarCollapsed ? 'md:flex-col md:gap-2 md:px-1.5 justify-between' : 'justify-between'
              }`}
          >
            <div className="flex items-center gap-2" title={isCloudConnected ? 'Supabase Online' : 'Modo Local'}>
              <span
                className={`w-2 h-2 rounded-full ${isCloudConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                  }`}
              />
              <span className={`font-bold text-slate-300 ${isSidebarCollapsed ? 'md:hidden' : ''}`}>
                {isCloudConnected ? 'Supabase Online' : 'Modo Local'}
              </span>
            </div>
            <button
              onClick={toggleTheme}
              className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
              title="Alternar tema"
            >
              {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>

          <button
            onClick={onBackToJourney}
            title="Volver al Portal Estudiante"
            className={`w-full p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-200 flex items-center ${isSidebarCollapsed ? 'md:justify-center justify-between' : 'justify-between'
              }`}
          >
            <span className="flex items-center gap-2">
              <LogOut className="w-4 h-4 text-rose-400 shrink-0" />
              <span className={isSidebarCollapsed ? 'md:hidden' : ''}>Volver al Portal Estudiante</span>
            </span>
            <ArrowLeft className={`w-3.5 h-3.5 text-slate-400 ${isSidebarCollapsed ? 'md:hidden' : ''}`} />
          </button>
        </div>
      </aside>

      {/* ===================================================================== */}
      {/* ÁREA PRINCIPAL DE TRABAJO                                             */}
      {/* ===================================================================== */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* TOPBAR */}
        <header className={`h-15 px-4 sm:px-6 py-3 ${ADMIN_TOKENS.headerBg} flex items-center justify-between shrink-0`}>
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="p-2 rounded-xl bg-slate-800 text-slate-300 md:hidden"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <span className="text-[10px] font-black uppercase tracking-widest text-cyan-400 block">
                Consola Conectada Directamente al Esquema PostgreSQL
              </span>
              <h2 className="text-sm sm:text-base font-black text-white truncate">
                {activeTab === 'tipos_institucion' && '1. Catálogo de Tipos de Institución (public.tipos_institucion)'}
                {activeTab === 'instituciones' && '2. Instituciones Matrices, Facultades, Normales y Subsedes (public.instituciones)'}
                {activeTab === 'examenes_materias' && '3. Materias Canónicas y Exámenes Oficiales (materias + examenes_admision)'}
                {activeTab === 'carreras' && '4. Carreras y Especialidades (public.carreras_programas)'}
                {activeTab === 'curriculo_preguntas' && '5. Temas, Subtemas y Banco de Reactivos'}
                {activeTab === 'familias' && '6. Auditoría de Familias Conceptuales (Preguntas, Retos y FAQs Azriel)'}
                {activeTab === 'ingesta_ia' && '7. Ingesta Curricular, Edición y Enriquecimiento con DeepSeek'}
                {activeTab === 'fabrica_mate' && '7.5. Fábrica Determinística de Nivelación Matemática + Mashal ($0 Tokens)'}
                {activeTab === 'fabrica_quimica' && '7.6. Fábrica Determinística de Nivelación Química + Mashal ($0 Tokens)'}
                {activeTab === 'fabrica_fisica' && '7.7. Fábrica Determinística de Nivelación Física + Mashal ($0 Tokens)'}
                {activeTab === 'fabrica_logica' && '7.8. Fábrica Determinística de Razonamiento Lógico y Series ($0 Tokens)'}
                {activeTab === 'fabrica_biologia' && '7.9. Fábrica Determinística de Biología y Genética ($0 Tokens)'}
                {activeTab === 'buzon_dudas' && '8. Buzón de Dudas de Estudiantes (Curación para Azriel)'}
                {activeTab === 'versos_cierre' && '8.5. Versos Bíblicos Gozosos de Cierre (8 Escuelas SELAH)'}
                {activeTab === 'usuarios' && '9. Gestión de Usuarios, Roles y Modo Soporte'}
                {activeTab === 'finanzas' && '10. Módulo de Ingresos y Finanzas Mensuales (QR)'}
                {activeTab === 'pagos_qr' && '11. Configuración de QR y Verificación de Pagos'}
                {activeTab === 'crm_whatsapp' && '11.5. CRM WhatsApp + Contestador IA DeepSeek (PDF & Rebajas)'}
                {activeTab === 'supabase_db' && '12. Estado en Vivo de Tablas en Supabase'}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {roleSwitcherSlot}
            <button
              onClick={loadAllData}
              disabled={isLoading}
              className={ADMIN_TOKENS.btnSecondary}
              title="Recargar datos desde Supabase"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${isLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Sincronizar</span>
            </button>
            {!isRevisor && (
              <button
                onClick={() => setActiveTab('supabase_db')}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 ${isCloudConnected
                  ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300'
                  : 'bg-amber-950/50 border-amber-500/40 text-amber-300'
                  }`}
              >
                <Database className="w-3.5 h-3.5" />
                <span>{isCloudConnected ? 'Online' : 'Local'}</span>
              </button>
            )}
          </div>
        </header>

        {/* NOTIFICACIÓN GLOBAL FLOTANTE (Siempre visible incluso sobre modales z-50) */}
        {toast && (
          <div
            className={`fixed top-4 right-4 z-[80] max-w-md p-4 rounded-2xl flex items-center gap-3 text-xs font-bold border shadow-2xl ${toast.type === 'success'
              ? 'bg-emerald-950 border-emerald-500/70 text-emerald-200'
              : 'bg-rose-950 border-rose-500/70 text-rose-200'
              }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        )}

        {/* CONTENIDO PRINCIPAL */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {isLoading ? (
            <div className={`${ADMIN_TOKENS.cardSurface} p-12 text-center space-y-3`}>
              <RefreshCw className="w-7 h-7 text-cyan-400 animate-spin mx-auto" />
              <p className="text-xs font-bold text-slate-300">
                Consultando tablas oficiales en Supabase...
              </p>
            </div>
          ) : (
            <>
              {/* ============================================================= */}
              {/* PASO 1: TIPOS DE INSTITUCIÓN (public.tipos_institucion)       */}
              {/* ============================================================= */}
              {activeTab === 'tipos_institucion' && (
                <div className="space-y-4">
                  <div className={`${ADMIN_TOKENS.cardElevated} p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400 block">
                        Tabla Maestra: public.tipos_institucion
                      </span>
                      <h3 className="text-sm font-black text-white">
                        Catálogo de Tipos de Institución ({catalog.tiposInstitucion.length})
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Define los tipos válidos que pueden asignarse a cualquier institución matriz, facultad, escuela normal o subsede.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button onClick={openNewInstitutionTypeModal} className={ADMIN_TOKENS.btnPrimary}>
                        <Plus className="w-4 h-4" />
                        <span>Nuevo Tipo de Institución</span>
                      </button>
                      <button onClick={() => setActiveTab('instituciones')} className={ADMIN_TOKENS.btnSecondary}>
                        <span>Ir a Instituciones</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {catalog.tiposInstitucion.length === 0 ? (
                    <div className={`${ADMIN_TOKENS.cardSurface} p-10 text-center space-y-3`}>
                      <Tag className="w-10 h-10 text-slate-600 mx-auto" />
                      <p className="text-xs text-slate-400">No hay tipos registrados aún.</p>
                      <button onClick={openNewInstitutionTypeModal} className={ADMIN_TOKENS.btnPrimary}>
                        <Plus className="w-4 h-4" /> Crear Primer Tipo
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {catalog.tiposInstitucion.map(tipo => {
                        const usedCount = catalog.instituciones.filter(
                          i => i.tipo_institucion === tipo.id
                        ).length;
                        return (
                          <div key={tipo.id} className={`${ADMIN_TOKENS.cardSurface} p-4 flex flex-col justify-between gap-3`}>
                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-xs font-black text-cyan-300">
                                  {tipo.id}
                                </span>
                                <span className={ADMIN_TOKENS.badgeMuted}>
                                  {usedCount} {usedCount === 1 ? 'institución' : 'instituciones'}
                                </span>
                              </div>
                              <h4 className="text-sm font-black text-white">{tipo.nombre}</h4>
                              {tipo.descripcion && (
                                <p className="text-xs text-slate-400 line-clamp-2">{tipo.descripcion}</p>
                              )}
                            </div>
                            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                              <button
                                onClick={() => setModalTipo({ record: tipo, isNew: false })}
                                className={ADMIN_TOKENS.btnAccent}
                              >
                                <Edit3 className="w-3 h-3" /> Editar
                              </button>
                              <button
                                onClick={() =>
                                  setPendingDelete({
                                    kind: 'tipo',
                                    id: tipo.id,
                                    label: tipo.nombre,
                                    detail:
                                      usedCount > 0
                                        ? `Atención: hay ${usedCount} institución(es) usando este tipo. PostgreSQL impedirá borrarlo mientras esté en uso.`
                                        : `Se eliminará el tipo "${tipo.id}" de public.tipos_institucion.`
                                  })
                                }
                                className={ADMIN_TOKENS.btnDanger}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* ============================================================= */}
              {/* PASO 2: INSTITUCIONES & JERARQUÍA (public.instituciones)      */}
              {/* ============================================================= */}
              {activeTab === 'instituciones' && (
                <div className="space-y-5">
                  {/* Barra Superior Coherente: Nuevo Tipo + Nueva Matriz + Nueva Sub-institución + Filtros */}
                  <div className={`${ADMIN_TOKENS.cardElevated} p-5 space-y-4`}>
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400 block">
                          Tabla: public.instituciones (Solo los campos reales de la BD)
                        </span>
                        <h3 className="text-sm sm:text-base font-black text-white">
                          Jerarquía Institucional: Institución Padre → Facultad / Normal → Subsede / UA
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button onClick={openNewInstitutionTypeModal} className={ADMIN_TOKENS.btnSecondary}>
                          <Tag className="w-3.5 h-3.5 text-cyan-400" />
                          <span>+ Nuevo Tipo de Institución</span>
                        </button>

                        <button
                          onClick={() => openNewInstitutionModal(null)}
                          className={ADMIN_TOKENS.btnPrimary}
                        >
                          <Plus className="w-4 h-4" />
                          <span>+ Nueva Institución</span>
                        </button>

                        {selectedParentId !== 'ALL' && (
                          <button
                            onClick={() => openNewInstitutionModal(selectedParentId)}
                            className={ADMIN_TOKENS.btnAccent}
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>+ Nueva Sub-institución / Facultad</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Comboboxes Limpios de Filtrado Jerárquico */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="font-bold text-slate-300 block mb-1">
                          1. Filtrar por Tipo de Institución:
                        </label>
                        <AdminSelect
                          value={filterTypeId}
                          onChange={val => {
                            setFilterTypeId(val);
                            setSelectedParentId('ALL');
                          }}
                          options={[
                            {
                              value: 'ALL',
                              label: `Todos los Tipos (${catalog.tiposInstitucion.length})`
                            },
                            ...catalog.tiposInstitucion.map(t => ({
                              value: t.id,
                              label: `${t.nombre} (${t.id})`
                            }))
                          ]}
                        />
                      </div>

                      <div>
                        <label className="font-bold text-slate-300 block mb-1">
                          2. Filtrar por Institución Principal:
                        </label>
                        <AdminSelect
                          value={selectedParentId}
                          onChange={val => setSelectedParentId(val)}
                          options={[
                            {
                              value: 'ALL',
                              label: `Mostrar Todas las Instituciones Principales (${rootInstitutions.length})`
                            },
                            ...rootInstitutions.map(r => ({
                              value: r.id,
                              label: `${r.sigla ? `${r.sigla} — ` : ''}${r.nombre} (${r.departamento})`
                            }))
                          ]}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Árbol de Instituciones Padre y sus Sub-instituciones */}
                  {displayedRootInstitutions.length === 0 ? (
                    <div className={`${ADMIN_TOKENS.cardSurface} p-12 text-center space-y-3`}>
                      <Building2 className="w-12 h-12 text-cyan-400/70 mx-auto" />
                      <h4 className="text-sm font-black text-white">
                        No hay instituciones registradas todavía
                      </h4>
                      <p className="text-xs text-slate-400 max-w-md mx-auto">
                        Tu base de datos está limpia. Comienza registrando tu primera Institución Padre (por ejemplo UMSA o ESFM) con solo los datos esenciales.
                      </p>
                      <div className="flex justify-center gap-2 pt-2">
                        <button onClick={() => openNewInstitutionModal(null)} className={ADMIN_TOKENS.btnPrimary}>
                          <Plus className="w-4 h-4" /> Crear Primera Institución Padre
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {displayedRootInstitutions.map(root => {
                        const directChildren = childrenByParentId.get(root.id) || [];
                        const rootType = typeById.get(root.tipo_institucion);
                        const rootCareers = catalog.carreras.filter(c => c.institucion_id === root.id);

                        return (
                          <div key={root.id} className={`${ADMIN_TOKENS.cardSurface} p-5 space-y-4`}>
                            {/* Cabecera de la Institución Padre */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                              <div className="space-y-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className={ADMIN_TOKENS.badgePrimary}>
                                    {rootType ? rootType.nombre : root.tipo_institucion}
                                  </span>
                                  {root.sigla && (
                                    <span className="font-black text-xs text-cyan-300">{root.sigla}</span>
                                  )}
                                  <h4 className="text-sm sm:text-base font-black text-white truncate">
                                    {root.nombre}
                                  </h4>
                                </div>
                                <p className="text-[11px] text-slate-400 flex flex-wrap items-center gap-2">
                                  <span className="font-mono text-slate-300">id: {root.id}</span>
                                  <span>• Dpto: {root.departamento}</span>
                                  {root.ciudad_o_municipio && <span>• Sede: {root.ciudad_o_municipio}</span>}
                                  <span>• {directChildren.length} sub-instituciones</span>
                                  {rootCareers.length > 0 && <span>• {rootCareers.length} carreras directas</span>}
                                </p>
                              </div>

                              <div className="flex flex-wrap items-center gap-2 shrink-0">
                                <button
                                  onClick={() => openNewInstitutionModal(root.id)}
                                  className={ADMIN_TOKENS.btnSecondary}
                                >
                                  <Plus className="w-3.5 h-3.5 text-teal-400" />
                                  <span>+ Sub-institución / Facultad</span>
                                </button>
                                <button
                                  onClick={() => openNewCareerModal(root.id)}
                                  className={ADMIN_TOKENS.btnSecondary}
                                >
                                  <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
                                  <span>+ Carrera</span>
                                </button>
                                <button
                                  onClick={() => setModalInst({ record: root, isNew: false })}
                                  className={ADMIN_TOKENS.btnAccent}
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                  <span>Editar</span>
                                </button>
                                <button
                                  onClick={() =>
                                    setPendingDelete({
                                      kind: 'institucion',
                                      id: root.id,
                                      label: `${root.sigla || root.id} — ${root.nombre}`,
                                      detail: `Se eliminará de public.instituciones junto con sus ${directChildren.length} sub-instituciones y carreras dependientes (ON DELETE CASCADE).`
                                    })
                                  }
                                  className={ADMIN_TOKENS.btnDanger}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            {/* Hijos (Nivel 2: Facultades / Escuelas Normales / Sedes) y Nietos (Nivel 3: Subsedes / UA) */}
                            {directChildren.length === 0 ? (
                              <p className="text-xs text-slate-500 italic pl-2">
                                Sin facultades ni subsedes hijas registradas aún. Usa "+ Sub-institución / Facultad" para añadir una.
                              </p>
                            ) : (
                              <div className="space-y-2.5 pl-2 sm:pl-4 border-l-2 border-slate-800">
                                {directChildren.map(child => {
                                  const grandChildren = childrenByParentId.get(child.id) || [];
                                  const childCareers = catalog.carreras.filter(c => c.institucion_id === child.id);
                                  const childType = typeById.get(child.tipo_institucion);

                                  return (
                                    <div key={child.id} className={`${ADMIN_TOKENS.subSurface} p-3.5 space-y-2.5`}>
                                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                        <div className="min-w-0">
                                          <div className="flex flex-wrap items-center gap-2">
                                            <span className={ADMIN_TOKENS.badgeMuted}>
                                              {childType ? childType.nombre : child.tipo_institucion}
                                            </span>
                                            {child.sigla && (
                                              <span className="text-xs font-black text-teal-300">{child.sigla}</span>
                                            )}
                                            <span className="text-xs font-bold text-white truncate">
                                              {child.nombre}
                                            </span>
                                          </div>
                                          <span className="text-[10px] text-slate-400 block mt-0.5">
                                            id: <strong className="font-mono text-slate-300">{child.id}</strong>
                                            {child.ciudad_o_municipio ? ` • 📍 ${child.ciudad_o_municipio}` : ''}
                                            {` • ${childCareers.length} carreras`}
                                          </span>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                                          <button
                                            onClick={() => openNewInstitutionModal(child.id)}
                                            className={ADMIN_TOKENS.btnSecondary}
                                            title="Añadir Subsede o Unidad Académica (UA) dependiente"
                                          >
                                            <Plus className="w-3 h-3 text-cyan-400" />
                                            <span>+ Subsede</span>
                                          </button>
                                          <button
                                            onClick={() => openNewCareerModal(child.id)}
                                            className={ADMIN_TOKENS.btnSecondary}
                                          >
                                            <Plus className="w-3 h-3 text-emerald-400" />
                                            <span>+ Carrera</span>
                                          </button>
                                          <button
                                            onClick={() => setModalInst({ record: child, isNew: false })}
                                            className={ADMIN_TOKENS.btnAccent}
                                          >
                                            <Edit3 className="w-3 h-3" /> Editar
                                          </button>
                                          <button
                                            onClick={() =>
                                              setPendingDelete({
                                                kind: 'institucion',
                                                id: child.id,
                                                label: child.nombre,
                                                detail: `Se eliminará la sub-institución "${child.nombre}" y sus carreras asociadas.`
                                              })
                                            }
                                            className={ADMIN_TOKENS.btnDanger}
                                          >
                                            <Trash2 className="w-3 h-3" />
                                          </button>
                                        </div>
                                      </div>

                                      {/* Nivel 3 (ej. Unidades Académicas UA debajo de una ESFM) */}
                                      {grandChildren.length > 0 && (
                                        <div className="pl-3 border-l border-cyan-800/50 space-y-1.5 pt-1">
                                          {grandChildren.map(gc => (
                                            <div
                                              key={gc.id}
                                              className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs"
                                            >
                                              <div>
                                                <span className="text-[10px] font-black text-cyan-400 mr-2">
                                                  [{gc.tipo_institucion}]
                                                </span>
                                                <strong className="text-slate-200">{gc.nombre}</strong>
                                                {gc.ciudad_o_municipio && (
                                                  <span className="text-slate-400 ml-2">• 📍 {gc.ciudad_o_municipio}</span>
                                                )}
                                              </div>
                                              <div className="flex items-center gap-1.5">
                                                <button
                                                  onClick={() => openNewCareerModal(gc.id)}
                                                  className="text-[10px] font-bold text-emerald-400 hover:underline mr-1"
                                                >
                                                  + Carrera
                                                </button>
                                                <button
                                                  onClick={() => setModalInst({ record: gc, isNew: false })}
                                                  className="text-cyan-300 hover:text-white p-1"
                                                >
                                                  <Edit3 className="w-3 h-3" />
                                                </button>
                                                <button
                                                  onClick={() =>
                                                    setPendingDelete({
                                                      kind: 'institucion',
                                                      id: gc.id,
                                                      label: gc.nombre,
                                                      detail: `Se eliminará la subsede "${gc.nombre}".`
                                                    })
                                                  }
                                                  className="text-rose-400 hover:text-rose-300 p-1"
                                                >
                                                  <Trash2 className="w-3 h-3" />
                                                </button>
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* ============================================================= */}
              {/* PASO 3: MATERIAS & EXÁMENES OFICIALES                         */}
              {/* ============================================================= */}
              {activeTab === 'examenes_materias' && (
                <div className="space-y-6">
                  {/* Bloque A: Catálogo public.materias */}
                  <div className={`${ADMIN_TOKENS.cardSurface} p-5 space-y-4`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400 block">
                          Tabla: public.materias
                        </span>
                        <h3 className="text-sm font-black text-white">
                          Catálogo Canónico de Materias ({catalog.materias.length})
                        </h3>
                      </div>
                      <button onClick={openNewSubjectModal} className={ADMIN_TOKENS.btnSecondary}>
                        <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                        <span>+ Nueva Materia</span>
                      </button>
                    </div>

                    {catalog.materias.length === 0 ? (
                      <p className="text-xs text-slate-400 py-4 text-center">
                        No hay materias registradas en `public.materias`. Crea tus materias base primero (ej: matematicas, fisica, quimica, biologia, lenguaje).
                      </p>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {catalog.materias.map(m => (
                          <div
                            key={m.id}
                            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2.5 text-xs"
                          >
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: m.color_hex || '#06B6D4' }}
                            />
                            <div>
                              <span className="font-bold text-white block">{m.nombre}</span>
                              <span className="text-[10px] font-mono text-slate-400">{m.id}</span>
                            </div>
                            <button
                              onClick={() => setModalMateria({ record: m, isNew: false })}
                              className="text-cyan-400 hover:text-white p-1"
                              title="Editar materia"
                            >
                              <Edit3 className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() =>
                                setPendingDelete({
                                  kind: 'materia',
                                  id: m.id,
                                  label: m.nombre,
                                  detail: `Se eliminará la materia "${m.id}" de public.materias.`
                                })
                              }
                              className="text-rose-400 hover:text-rose-300 p-1"
                              title="Eliminar materia"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Bloque B: Exámenes Oficiales y Ponderaciones */}
                  <div className={`${ADMIN_TOKENS.cardElevated} p-5 space-y-4`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400 block">
                          Tablas: public.examenes_admision + public.examen_materias
                        </span>
                        <h3 className="text-sm font-black text-white">
                          Exámenes Oficiales y Ponderación de Materias ({filteredExams.length} de {catalog.examenes.length})
                        </h3>
                        <p className="text-xs text-slate-400">
                          Un mismo examen puede ser compartido por múltiples carreras (ej. Examen Único ESFM o Examen Facultativo).
                        </p>
                      </div>
                      <button
                        onClick={openNewExamModal}
                        disabled={catalog.instituciones.length === 0}
                        className={ADMIN_TOKENS.btnPrimary}
                      >
                        <Plus className="w-4 h-4" />
                        <span>+ Nuevo Examen Oficial</span>
                      </button>
                    </div>

                    {catalog.examenes.length > 0 && (
                      <div className={`${ADMIN_TOKENS.subSurface} p-3.5`}>
                        <HierarchyFilterBar
                          institutionTypes={catalog.tiposInstitucion}
                          institutions={catalog.instituciones}
                          typeFilterId={examTypeFilterId}
                          rootFilterId={examRootFilterId}
                          branchFilterId={examBranchFilterId}
                          searchQuery={examSearchQuery}
                          searchPlaceholder="Buscar examen por nombre, sigla o modalidad..."
                          onTypeChange={setExamTypeFilterId}
                          onRootChange={setExamRootFilterId}
                          onBranchChange={setExamBranchFilterId}
                          onSearchChange={setExamSearchQuery}
                        />
                      </div>
                    )}

                    {filteredExams.length === 0 ? (
                      <p className="text-xs text-slate-400 py-6 text-center">
                        {catalog.instituciones.length === 0
                          ? 'Primero registra al menos una Institución en el Paso 2.'
                          : catalog.examenes.length === 0
                            ? 'Aún no hay exámenes registrados. Crea el primer examen oficial para asignarle materias y porcentajes.'
                            : 'No hay exámenes que coincidan con el filtro seleccionado.'}
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {filteredExams.map(ex => {
                          const owner = instById.get(ex.institucion_id);
                          const exWeights = catalog.examenMaterias
                            .filter(w => w.examen_id === ex.id)
                            .sort((a, b) => a.orden_en_examen - b.orden_en_examen);

                          return (
                            <div key={ex.id} className={`${ADMIN_TOKENS.subSurface} p-4 space-y-3`}>
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <div>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className={ADMIN_TOKENS.badgePrimary}>{ex.modalidad}</span>
                                    <h4 className="text-sm font-black text-white">{ex.nombre_examen}</h4>
                                  </div>
                                  <span className="text-[11px] text-slate-400 block mt-0.5">
                                    id: <strong className="font-mono text-slate-300">{ex.id}</strong> • Institución:{' '}
                                    <strong className="text-teal-300">
                                      {owner ? `${owner.sigla ? `${owner.sigla} - ` : ''}${owner.nombre}` : ex.institucion_id}
                                    </strong>{' '}
                                    • {ex.duracion_minutos} min • {ex.cantidad_preguntas_total} preg.
                                  </span>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  <button
                                    onClick={() =>
                                      setModalExam({ exam: ex, weights: exWeights, isNew: false })
                                    }
                                    className={ADMIN_TOKENS.btnAccent}
                                  >
                                    <Edit3 className="w-3.5 h-3.5" /> Editar Ponderaciones
                                  </button>
                                  <button
                                    onClick={() =>
                                      setPendingDelete({
                                        kind: 'examen',
                                        id: ex.id,
                                        label: ex.nombre_examen,
                                        detail: `Se eliminará el examen "${ex.id}" y sus ponderaciones asociadas.`
                                      })
                                    }
                                    className={ADMIN_TOKENS.btnDanger}
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>

                              {exWeights.length > 0 && (
                                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/80">
                                  {exWeights.map(w => {
                                    const mat = subjectById.get(w.materia_id);
                                    return (
                                      <span
                                        key={w.materia_id}
                                        className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200"
                                      >
                                        {mat ? mat.nombre : w.materia_id}:{' '}
                                        <strong className="text-cyan-400">{w.ponderacion_porcentaje}%</strong>{' '}
                                        <span className="text-[10px] text-slate-400">
                                          ({w.cantidad_preguntas_examen}p)
                                        </span>
                                      </span>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ============================================================= */}
              {/* PASO 4: CARRERAS & PROGRAMAS (public.carreras_programas)      */}
              {/* ============================================================= */}
              {activeTab === 'carreras' && (
                <div className="space-y-5">
                  <div className={`${ADMIN_TOKENS.cardElevated} p-5 space-y-4`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400 block">
                          Tabla: public.carreras_programas
                        </span>
                        <h3 className="text-sm sm:text-base font-black text-white">
                          Carreras Académicas y Especialidades ({filteredCareers.length} de {catalog.carreras.length})
                        </h3>
                      </div>
                      <button
                        onClick={() =>
                          openNewCareerModal(
                            careerBranchFilterId !== 'ALL'
                              ? careerBranchFilterId
                              : careerRootFilterId !== 'ALL'
                                ? careerRootFilterId
                                : undefined
                          )
                        }
                        disabled={catalog.instituciones.length === 0}
                        className={ADMIN_TOKENS.btnPrimary}
                      >
                        <Plus className="w-4 h-4" />
                        <span>+ Nueva Carrera</span>
                      </button>
                    </div>

                    <HierarchyFilterBar
                      institutionTypes={catalog.tiposInstitucion}
                      institutions={catalog.instituciones}
                      typeFilterId={careerTypeFilterId}
                      rootFilterId={careerRootFilterId}
                      branchFilterId={careerBranchFilterId}
                      searchQuery={careerSearchQuery}
                      searchPlaceholder="Buscar carrera por nombre, código, sigla o ciudad (ej: Medicina, Montero, Caranavi)..."
                      onTypeChange={setCareerTypeFilterId}
                      onRootChange={setCareerRootFilterId}
                      onBranchChange={setCareerBranchFilterId}
                      onSearchChange={setCareerSearchQuery}
                    />
                  </div>

                  {filteredCareers.length === 0 ? (
                    <div className={`${ADMIN_TOKENS.cardSurface} p-12 text-center space-y-3`}>
                      <GraduationCap className="w-11 h-11 text-slate-600 mx-auto" />
                      <p className="text-xs text-slate-400">
                        {catalog.instituciones.length === 0
                          ? 'Primero crea tu Institución y Facultad en el Paso 2.'
                          : 'No hay carreras registradas con este filtro.'}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredCareers.map(car => {
                        const inst = instById.get(car.institucion_id);
                        const exam = car.examen_admision_id ? examById.get(car.examen_admision_id) : undefined;
                        const weights = catalog.examenMaterias.filter(
                          w => w.examen_id === car.examen_admision_id
                        );

                        return (
                          <div key={car.id} className={`${ADMIN_TOKENS.cardSurface} p-4 space-y-3`}>
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className={ADMIN_TOKENS.badgePrimary}>{car.grado_academico}</span>
                                  {car.codigo && <span className={ADMIN_TOKENS.badgeMuted}>{car.codigo}</span>}
                                  <h4 className="text-sm font-black text-white">{car.nombre_carrera}</h4>
                                </div>
                                <p className="text-[11px] text-slate-400 mt-0.5">
                                  id: <strong className="font-mono text-slate-300">{car.id}</strong> • Sede/Facultad:{' '}
                                  <strong className="text-teal-300">{inst ? inst.nombre : car.institucion_id}</strong>
                                  {' • '}Corte: <strong className="text-cyan-400">{car.puntaje_corte} pts</strong>
                                  {' • '}{car.duracion_examen_minutos} min • {car.duracion_anios} años
                                </p>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  onClick={() => setModalCareer({ record: car, isNew: false })}
                                  className={ADMIN_TOKENS.btnAccent}
                                >
                                  <Edit3 className="w-3.5 h-3.5" /> Editar
                                </button>
                                <button
                                  onClick={() =>
                                    setPendingDelete({
                                      kind: 'carrera',
                                      id: car.id,
                                      label: car.nombre_carrera,
                                      detail: `Se eliminará la carrera "${car.nombre_carrera}" (${car.id}) de public.carreras_programas.`
                                    })
                                  }
                                  className={ADMIN_TOKENS.btnDanger}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800 text-xs">
                              <span className="text-slate-400">
                                Examen vinculado:{' '}
                                <strong className="text-purple-300">
                                  {exam ? `${exam.nombre_examen} (${exam.modalidad})` : 'Sin examen asignado'}
                                </strong>
                              </span>
                              {weights.map(w => (
                                <span
                                  key={w.materia_id}
                                  className="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-[11px]"
                                >
                                  {subjectById.get(w.materia_id)?.nombre || w.materia_id}:{' '}
                                  <strong className="text-cyan-400">{w.ponderacion_porcentaje}%</strong>
                                </span>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* ============================================================= */}
              {/* PASO 5: TEMAS, SUBTEMAS & BANCO DE REACTIVOS                  */}
              {/* ============================================================= */}
              {activeTab === 'curriculo_preguntas' && (
                <CurriculumAndQuestionsSection
                  subjects={catalog.materias}
                  institutions={catalog.instituciones}
                  exams={catalog.examenes}
                  examWeights={catalog.examenMaterias}
                  careers={catalog.carreras}
                  topics={catalog.temas}
                  subtopics={catalog.subtemas}
                  readings={readingsFromDb}
                  questions={questionsFromDb}
                  currentUser={currentUser}
                  onCreateTopic={async (t: TopicRecord) => {
                    const next = await AdminCatalogService.upsertTopic(t);
                    setCatalog(next);
                    notify(`Tema "${t.nombre}" guardado.`);
                  }}
                  onDeleteTopic={async (id: string) => {
                    const next = await AdminCatalogService.deleteTopic(id);
                    setCatalog(next);
                    notify('Tema eliminado.');
                  }}
                  onCreateSubtopic={async (st: SubtopicRecord) => {
                    const next = await AdminCatalogService.upsertSubtopic(st);
                    setCatalog(next);
                    notify(`Subtema "${st.nombre}" guardado.`);
                  }}
                  onDeleteSubtopic={async (id: string) => {
                    const next = await AdminCatalogService.deleteSubtopic(id);
                    setCatalog(next);
                    notify('Subtema eliminado.');
                  }}
                  onQuestionUpdated={updated => {
                    setQuestionsFromDb(prev =>
                      prev.map(item => {
                        if (item.id === updated.id) return updated;
                        // Si se editó una lectura compartida, propagar el texto actualizado a las demás preguntas vinculadas
                        if (
                          updated.readingId &&
                          item.readingId === updated.readingId &&
                          updated.readingContentMarkdown !== undefined
                        ) {
                          return {
                            ...item,
                            readingTitle: updated.readingTitle,
                            readingContentMarkdown: updated.readingContentMarkdown,
                            readingSource: updated.readingSource,
                            readingPage: updated.readingPage
                          };
                        }
                        return item;
                      })
                    );
                    if (updated.readingId && updated.readingContentMarkdown !== undefined) {
                      setReadingsFromDb(prev => {
                        const nextReading: ReadingBaseRecord = {
                          id: updated.readingId!,
                          materia_id: updated.subjectCode,
                          institucion_id:
                            updated.institutionId && updated.institutionId !== 'general'
                              ? updated.institutionId
                              : null,
                          titulo: updated.readingTitle || 'Lectura de Referencia',
                          contenido_markdown: updated.readingContentMarkdown || '',
                          autor_o_fuente: updated.readingSource || null,
                          pagina_referencia: updated.readingPage || null
                        };
                        const exists = prev.some(r => r.id === nextReading.id);
                        return exists
                          ? prev.map(r => (r.id === nextReading.id ? { ...r, ...nextReading } : r))
                          : [...prev, nextReading];
                      });
                    }
                  }}
                  onBulkQuestionsUpdated={(ids, status, reviewerName, reviewedAtIso) => {
                    const idSet = new Set(ids);
                    setQuestionsFromDb(prev =>
                      prev.map(item =>
                        idSet.has(item.id)
                          ? {
                            ...item,
                            status,
                            reviewedBy: reviewerName,
                            reviewDate: reviewedAtIso
                          }
                          : item
                      )
                    );
                  }}
                  onNotify={notify}
                />
              )}

              {/* ============================================================= */}
              {/* PASO 6: INGESTA CURRICULAR, EDICIÓN Y APROBACIÓN IA (DEEPSEEK) */}
              {/* ============================================================= */}
              {activeTab === 'familias' && (
                <AdminFamiliesInspectorSection
                  isCloudConnected={isCloudConnected}
                  subjects={catalog.materias}
                  onNotify={(message, type) => setToast({ message, type })}
                />
              )}

              {activeTab === 'ingesta_ia' && (
                <Suspense
                  fallback={
                    <div className="p-8 text-center text-xs font-bold text-slate-500">
                      Cargando Ingesta Curricular IA...
                    </div>
                  }
                >
                  <DeepSeekIngestionSection
                    subjects={catalog.materias}
                    institutions={catalog.instituciones}
                    exams={catalog.examenes}
                    currentUser={currentUser}
                    onSubjectsChanged={loadAllData}
                  />
                </Suspense>
              )}

              {activeTab === 'fabrica_mate' && !isRevisor && (
                <Suspense
                  fallback={
                    <div className="p-8 text-center text-xs font-bold text-slate-500">
                      Cargando Fábrica de Matemáticas...
                    </div>
                  }
                >
                  <MathLevelingFactorySection
                    subjects={catalog.materias}
                    exams={catalog.examenes}
                    onSavedToSupabase={loadAllData}
                  />
                </Suspense>
              )}

              {activeTab === 'fabrica_quimica' && !isRevisor && (
                <Suspense
                  fallback={
                    <div className="p-8 text-center text-xs font-bold text-slate-500">
                      Cargando Fábrica de Química...
                    </div>
                  }
                >
                  <ChemistryLevelingFactorySection
                    subjects={catalog.materias}
                    exams={catalog.examenes}
                    onSavedToSupabase={loadAllData}
                  />
                </Suspense>
              )}

              {activeTab === 'fabrica_fisica' && !isRevisor && (
                <Suspense
                  fallback={
                    <div className="p-8 text-center text-xs font-bold text-slate-500">
                      Cargando Fábrica de Física...
                    </div>
                  }
                >
                  <PhysicsLevelingFactorySection
                    subjects={catalog.materias}
                    exams={catalog.examenes}
                    onSavedToSupabase={loadAllData}
                  />
                </Suspense>
              )}

              {activeTab === 'fabrica_logica' && !isRevisor && (
                <Suspense
                  fallback={
                    <div className="p-8 text-center text-xs font-bold text-slate-500">
                      Cargando Fábrica de Razonamiento Lógico y Series...
                    </div>
                  }
                >
                  <LogicLevelingFactorySection
                    subjects={catalog.materias}
                    exams={catalog.examenes}
                    onSavedToSupabase={loadAllData}
                  />
                </Suspense>
              )}

              {activeTab === 'fabrica_biologia' && !isRevisor && (
                <Suspense
                  fallback={
                    <div className="p-8 text-center text-xs font-bold text-slate-500">
                      Cargando Fábrica de Biología y Genética...
                    </div>
                  }
                >
                  <BiologyLevelingFactorySection
                    subjects={catalog.materias}
                    exams={catalog.examenes}
                    onSavedToSupabase={loadAllData}
                  />
                </Suspense>
              )}

              {/* ============================================================= */}
              {/* PASO 7: BUZÓN DE DUDAS DE ESTUDIANTES (AZRIEL $0 TOKENS)      */}
              {/* ============================================================= */}
              {activeTab === 'buzon_dudas' && (
                <AdminDoubtInboxSection
                  isCloudConnected={isCloudConnected}
                  onNotify={(message, type) => setToast({ message, type })}
                  onPendingCountChange={setPendingDoubtsCount}
                />
              )}

              {activeTab === 'versos_cierre' && !isRevisor && (
                <AdminJoyfulClosingsSection
                  isCloudConnected={isCloudConnected}
                  onNotify={(message, type) => setToast({ message, type })}
                />
              )}

              {activeTab === 'usuarios' && !isRevisor && (
                <AdminUsersSection onImpersonateUser={onImpersonateUser} />
              )}

              {activeTab === 'finanzas' && !isRevisor && <AdminFinanceSection />}

              {activeTab === 'pagos_qr' && !isRevisor && <AdminQrPaymentsSection />}

              {activeTab === 'crm_whatsapp' && !isRevisor && (
                <AdminCrmWhatsAppSection onNotify={(message, type) => setToast({ message, type })} />
              )}

              {/* ============================================================= */}
              {/* PASO 7: DIAGNÓSTICO SUPABASE & CONTEO REAL DE TABLAS          */}
              {/* ============================================================= */}
              {activeTab === 'supabase_db' && !isRevisor && (
                <div className="space-y-6">
                  {/* Estado y Conteo en Vivo */}
                  <div className={`${ADMIN_TOKENS.cardElevated} p-5 space-y-4`}>
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400 block">
                          Verificación en Tiempo Real
                        </span>
                        <h3 className="text-sm font-black text-white flex items-center gap-2">
                          <Activity className="w-4 h-4 text-emerald-400" />
                          Conteo Actual de Registros en tu Proyecto Supabase
                        </h3>
                      </div>
                      <button onClick={loadAllData} className={ADMIN_TOKENS.btnSecondary}>
                        <RefreshCw className="w-3.5 h-3.5 text-cyan-400" /> Actualizar Conteo
                      </button>
                    </div>

                    {!isCloudConnected || !tableCounts ? (
                      <p className="text-xs text-amber-300">
                        Actualmente operando en modo local. Configura tu archivo `.env` o conecta abajo.
                      </p>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-xs">
                        {Object.entries(tableCounts).map(([tbl, cnt]) => {
                          const targetTab: InspectorTabId | null =
                            tbl === 'temas_materia' || tbl === 'subtemas_materia'
                              ? 'TEMAS_SUBTEMAS'
                              : tbl === 'preguntas_banco_canonico'
                                ? 'PREGUNTAS_MASHAL'
                                : tbl === 'catalogo_retos_socraticos'
                                  ? 'RETOS_SOCRATICOS'
                                  : tbl === 'consultas_frecuentes_tutor'
                                    ? 'DUDAS_ISA'
                                    : tbl === 'libros_bibliografia_oficial' || tbl === 'lecturas_base'
                                      ? 'LIBROS_LECTURAS'
                                      : null;

                          return (
                            <button
                              key={tbl}
                              type="button"
                              onClick={() => targetTab && setInspectorInitialTab(targetTab)}
                              className={`${ADMIN_TOKENS.subSurface} p-3 text-left transition-all ${targetTab
                                ? 'hover:border-cyan-500/60 hover:bg-slate-900 cursor-pointer'
                                : 'cursor-default'
                                }`}
                            >
                              <span className="font-mono text-[11px] text-slate-400 block truncate">
                                public.{tbl}
                              </span>
                              <div className="flex items-baseline justify-between gap-2 mt-0.5">
                                <div>
                                  <strong className="text-lg font-black text-cyan-300">{cnt}</strong>
                                  <span className="text-[10px] text-slate-500 ml-1">filas</span>
                                </div>
                                {targetTab && (
                                  <span className="text-[10px] font-bold text-cyan-400">
                                    Revisar →
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Explorador Interactivo en Vivo de Base de Datos (Temas, Preguntas, Mashal, Retos, Isa y Libros) */}
                  {isCloudConnected && (
                    <SupabaseDatabaseInspector
                      subjects={catalog.materias}
                      topics={catalog.temas}
                      subtopics={catalog.subtemas}
                      questions={questionsFromDb}
                      initialTab={inspectorInitialTab}
                    />
                  )}

                  {/* Conexión Manual Opcional */}
                  <div className={`${ADMIN_TOKENS.cardSurface} p-5 space-y-4 text-xs`}>
                    <h4 className="text-sm font-black text-white">
                      Credenciales de Conexión Supabase (Leídas automáticamente de `.env`)
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="font-bold text-slate-300 block mb-1">Project URL:</label>
                        <input
                          type="text"
                          value={supabaseUrlInput}
                          onChange={e => setSupabaseUrlInput(e.target.value)}
                          placeholder="https://xyz.supabase.co"
                          className={`${ADMIN_TOKENS.inputField} font-mono`}
                        />
                      </div>
                      <div>
                        <label className="font-bold text-slate-300 block mb-1">Anon Public Key:</label>
                        <input
                          type="password"
                          value={supabaseKeyInput}
                          onChange={e => setSupabaseKeyInput(e.target.value)}
                          placeholder="Configurada desde .env (escribe solo si deseas cambiarla)"
                          className={`${ADMIN_TOKENS.inputField} font-mono`}
                        />
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <button
                        disabled={!supabaseUrlInput.trim() || !supabaseKeyInput.trim()}
                        onClick={handleManualSupabaseConnect}
                        className={ADMIN_TOKENS.btnPrimary}
                      >
                        <Save className="w-4 h-4" /> Guardar Nueva Conexión
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* ===================================================================== */}
      {/* MODALES LIMPIOS Y ATÓMICOS                                            */}
      {/* ===================================================================== */}
      {modalTipo && (
        <InstitutionTypeModal
          initial={modalTipo.record}
          isNew={modalTipo.isNew}
          isSaving={isMutating}
          onClose={() => setModalTipo(null)}
          onSave={handleSaveTipo}
        />
      )}

      {modalInst && (
        <InstitutionModal
          initial={modalInst.record}
          isNew={modalInst.isNew}
          isSaving={isMutating}
          institutionTypes={catalog.tiposInstitucion}
          allInstitutions={catalog.instituciones}
          onOpenNewType={openNewInstitutionTypeModal}
          onClose={() => setModalInst(null)}
          onSave={handleSaveInstitution}
        />
      )}

      {modalMateria && (
        <SubjectModal
          initial={modalMateria.record}
          isNew={modalMateria.isNew}
          isSaving={isMutating}
          onClose={() => setModalMateria(null)}
          onSave={handleSaveSubject}
        />
      )}

      {modalExam && (
        <AdmissionExamModal
          initialExam={modalExam.exam}
          initialWeights={modalExam.weights}
          isNew={modalExam.isNew}
          isSaving={isMutating}
          institutionTypes={catalog.tiposInstitucion}
          institutions={catalog.instituciones}
          subjects={catalog.materias}
          onClose={() => setModalExam(null)}
          onSave={handleSaveExam}
        />
      )}

      {modalCareer && (
        <CareerProgramModal
          initial={modalCareer.record}
          isNew={modalCareer.isNew}
          isSaving={isMutating}
          institutionTypes={catalog.tiposInstitucion}
          institutions={catalog.instituciones}
          exams={catalog.examenes}
          onClose={() => setModalCareer(null)}
          onSave={handleSaveCareer}
        />
      )}

      {pendingDelete && (
        <ConfirmDeleteModal
          title={`¿Eliminar "${pendingDelete.label}"?`}
          description={pendingDelete.detail}
          isSubmitting={isMutating}
          onCancel={() => setPendingDelete(null)}
          onConfirm={executeConfirmedDelete}
        />
      )}
    </div>
  );
};
