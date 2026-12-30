import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Sparkles,
  Key,
  Download,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Edit3,
  Trash2,
  Check,
  Search,
  Layers,
  BookOpen,
  DollarSign,
  FileSpreadsheet,
  ShieldCheck,
  Save,
  X,
  FileText,
  Folder,
  User,
  UserCheck,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Plus,
  Copy,
  Image as ImageIcon
} from 'lucide-react';
import { AdmissionExamRecord, SubjectRecord, InstitutionRecord } from '../../types/adminSchema';
import {
  DeepSeekIngestionService,
  DeepSeekConfig,
  IngestedQuestionItem,
  IngestionSubjectMapping,
  DetectedSubjectItem,
  CurricularTopicItem,
  CurricularSubtopicItem,
  ReadingContextItem,
  IngestionAuditBatch
} from '../../domain/services/deepseekIngestionService';
import { PdfExtractionService, PdfExtractionResult } from '../../domain/services/pdfExtractionService';
import { PedagogicalBatchGeneratorService } from '../../domain/services/pedagogicalBatchGeneratorService';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import { SvgDiagramPicker } from './SvgDiagramPicker';
import { BookDeduplicationService } from '../../domain/services/bookDeduplicationService';
import { FolderPackageExporter } from '../../domain/services/folderPackageExporter';
import { SubjectSqlBackupExporter } from '../../domain/services/subjectSqlBackupExporter';
import {
  DuplicateBookMatch,
  GeneratedSocraticChallengeItem,
  GeneratedTutorFaqItem,
  OfficialBookMetadata
} from '../../types/ingestionPedagogy';
import { OfficialBookMetadataCard } from './OfficialBookMetadataCard';
import { DuplicateBookGuardModal } from './DuplicateBookGuardModal';
import { ReadingMarkdownContent } from '../exam/ReadingPassageBox';
import {
  PedagogicalGeneratorsPanel,
  UnifiedPipelineSelection,
  UnifiedPipelineStatus
} from './PedagogicalGeneratorsPanel';
import { PedagogicalPreviewTab } from './PedagogicalPreviewTab';
import { MathRenderer } from '../socratic/MathRenderer';
import { AuthenticatedUser } from '../../types/auth';
import { formatAuthenticatedActorLabel } from '../../domain/services/questionReviewService';

interface DeepSeekIngestionSectionProps {
  readonly subjects: ReadonlyArray<SubjectRecord>;
  readonly institutions: ReadonlyArray<InstitutionRecord>;
  readonly exams?: ReadonlyArray<AdmissionExamRecord>;
  readonly currentUser?: AuthenticatedUser | null;
  readonly onSubjectsChanged?: () => void;
}

import { COGNITIVE_TRAP_OPTIONS } from './cognitiveTrapOptions';

export type IngestionWizardStep =
  | 'PASO_1_FUENTE'
  | 'PASO_2_MATERIAS'
  | 'PASO_3_TEMAS'
  | 'PASO_4_PREGUNTAS'
  | 'PASO_5_AUDITORIA';

export const DeepSeekIngestionSection: React.FC<DeepSeekIngestionSectionProps> = ({
  subjects,
  institutions,
  exams = [],
  currentUser = null
}) => {
  // Configuración de DeepSeek
  const [config, setConfig] = useState<DeepSeekConfig>(() => DeepSeekIngestionService.getConfig());
  const [showApiKey, setShowApiKey] = useState<boolean>(false);
  const [isTestingApi, setIsTestingApi] = useState<boolean>(false);
  const [apiTestResult, setApiTestResult] = useState<{ success: boolean; message: string } | null>(null);

  // Navegación por Pasos del Wizard
  const [activeStep, setActiveStep] = useState<IngestionWizardStep>('PASO_1_FUENTE');

  // Metadatos de la Fuente y Material
  const [selectedInstitutionId, setSelectedInstitutionId] = useState<string>(
    institutions.find(i => i.id === 'esfm' || i.id === 'esfm-bolivia')?.id || institutions[0]?.id || 'esfm-bolivia'
  );
  const [selectedExamId, setSelectedExamId] = useState<string>(
    exams.find(e => e.id.toLowerCase().includes('esfm') || e.nombre_examen.toLowerCase().includes('esfm'))?.id || ''
  );
  const [selectedPedagogicalUse, setSelectedPedagogicalUse] = useState<
    'EXAMEN_OFICIAL' | 'NIVELACION' | 'AMBOS'
  >('EXAMEN_OFICIAL');
  const [sourceDocumentTitle, setSourceDocumentTitle] = useState<string>('Repositorio Oficial Normales ESFM 2024');
  const [sourceType, setSourceType] = useState<'PDF' | 'CSV' | 'TEXTO'>('PDF');
  const [rawTextContent, setRawTextContent] = useState<string>('');
  const [extractedPdfInfo, setExtractedPdfInfo] = useState<PdfExtractionResult | null>(null);
  const [isExtractingPdf, setIsExtractingPdf] = useState<boolean>(false);
  const [pdfExtractionProgress, setPdfExtractionProgress] = useState<{ current: number; total: number } | null>(null);

  // Paso 2: Materias Detectadas y Mapeo
  const [detectedSubjects, setDetectedSubjects] = useState<DetectedSubjectItem[]>([]);
  const [isDetectingSubjects, setIsDetectingSubjects] = useState<boolean>(false);
  const [mappings, setMappings] = useState<IngestionSubjectMapping[]>([]);
  const [isMappingsApproved, setIsMappingsApproved] = useState<boolean>(false);

  // Paso 3: Temas Curriculares
  const [curricularTopics, setCurricularTopics] = useState<CurricularTopicItem[]>([]);
  const [isGeneratingTopics, setIsGeneratingTopics] = useState<boolean>(false);
  const [isCurriculumApproved, setIsCurriculumApproved] = useState<boolean>(false);
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>(null);
  const [targetGranularity, setTargetGranularity] = useState<number>(5);
  const [newSubtopicNameMap, setNewSubtopicNameMap] = useState<Record<string, string>>({});
  const [newTopicName, setNewTopicName] = useState<string>('');
  const [newTopicSubjectId, setNewTopicSubjectId] = useState<string>('');
  const [showAddTopicForm, setShowAddTopicForm] = useState<boolean>(false);

  // Paso 4: Preguntas y Enriquecimiento
  const [questions, setQuestions] = useState<IngestedQuestionItem[]>([]);
  const [isProcessingAi, setIsProcessingAi] = useState<boolean>(false);
  const [processedCount, setProcessedCount] = useState<number>(0);
  const [totalTokens, setTotalTokens] = useState<number>(0);
  const [totalCostUsd, setTotalCostUsd] = useState<number>(0);
  const [processingStatusText, setProcessingStatusText] = useState<string>('');
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'TODAS' | 'APROBADAS' | 'EN_REVISION' | 'BORRADOR'>('TODAS');
  const [characteristicFilter, setCharacteristicFilter] = useState<
    'TODAS' | 'CON_GRAFICA' | 'CON_ECUACION' | 'CON_LECTURA' | 'CON_IA' | 'SIN_IA'
  >('TODAS');
  const [familyFilter, setFamilyFilter] = useState<string>('TODAS');
  const [editingQuestion, setEditingQuestion] = useState<IngestedQuestionItem | null>(null);

  // Segmentación por Materia, Lecturas Base y Generador de Preguntas IA
  const [selectedSubjectTab, setSelectedSubjectTab] = useState<string>('TODAS');
  const [exportScope, setExportScope] = useState<'ALL' | 'ACTIVE_SUBJECT'>('ALL');
  const [modalActiveTab, setModalActiveTab] = useState<'INSERT' | 'ROLLBACK'>('INSERT');
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const [showAllMashal, setShowAllMashal] = useState<boolean>(true);
  const [expandedMashalIds, setExpandedMashalIds] = useState<Record<string, boolean>>({});
  const [readingContexts, setReadingContexts] = useState<ReadingContextItem[]>([]);
  const [step4SubTab, setStep4SubTab] = useState<'PROCESAR_IA' | 'PREGUNTAS' | 'LECTURAS' | 'RETOS_E_ISA'>('PROCESAR_IA');
  const [showAiGenerateModal, setShowAiGenerateModal] = useState<boolean>(false);
  const [generateTargetTopicId, setGenerateTargetTopicId] = useState<string>('');
  const [generateTargetSubtopicId, setGenerateTargetSubtopicId] = useState<string>('');
  const [generateTargetCount, setGenerateTargetCount] = useState<number>(4);
  const [isGeneratingNewQuestions, setIsGeneratingNewQuestions] = useState<boolean>(false);
  const [generatingLadderForId, setGeneratingLadderForId] = useState<string | null>(null);
  const [newReadingTitle, setNewReadingTitle] = useState<string>('');
  const [newReadingContent, setNewReadingContent] = useState<string>('');
  const [newReadingPage, setNewReadingPage] = useState<string>('');
  const [expandedReadingIds, setExpandedReadingIds] = useState<Record<string, boolean>>({});

  // Capa 4: Bibliografía Oficial (libros_bibliografia_oficial)
  const [officialBook, setOfficialBook] = useState<OfficialBookMetadata>(() => ({
    isOfficial: true,
    bookId: PedagogicalBatchGeneratorService.buildBookId(
      institutions.find(i => i.id === 'esfm' || i.id === 'esfm-bolivia')?.id || institutions[0]?.id || 'esfm-bolivia',
      'Repositorio Oficial Normales ESFM 2024',
      '2024'
    ),
    title: 'Repositorio Oficial Normales ESFM 2024',
    authorOrEditorial: 'Ministerio de Educación — DGFM Bolivia',
    editionYear: '2024',
    documentType: 'TEXTO_GUIA_OFICIAL',
    showAsOfficialMaterialButton: true,
    pdfUrl: '',
    backupFolderPath: 'sql_ingestas/lote_actual/'
  }));

  // Pipeline Unificado A -> B -> C (Explicar preguntas -> Retos Mashal -> Dudas Isa)
  const [socraticChallenges, setSocraticChallenges] = useState<GeneratedSocraticChallengeItem[]>([]);
  const [tutorFaqs, setTutorFaqs] = useState<GeneratedTutorFaqItem[]>([]);
  const [twinsPerFamily, setTwinsPerFamily] = useState<number>(0);
  const [forceReprocessAll, setForceReprocessAll] = useState<boolean>(false);
  const [pipelineSelection, setPipelineSelection] = useState<UnifiedPipelineSelection>({
    runExplainQuestions: true,
    runSocraticTwins: true,
    runTutorFaqs: true
  });
  const [pipelineStatus, setPipelineStatus] = useState<UnifiedPipelineStatus>({
    activeStage: 'IDLE',
    completedUnits: 0,
    totalUnits: 0,
    message: '',
    tokensUsed: 0,
    tokensSavedEstimate: 0,
    costUsd: 0
  });
  const unifiedStopRef = useRef<boolean>(false);

  // Protección Anti-Duplicados (SHA-256 + Modo Delta contra Supabase)
  const [duplicateBookMatch, setDuplicateBookMatch] = useState<DuplicateBookMatch | null>(null);
  const [pendingPdfUpload, setPendingPdfUpload] = useState<{ file: File; sha256: string } | null>(null);
  const [isHydratingBook, setIsHydratingBook] = useState<boolean>(false);
  const [deltaSummary, setDeltaSummary] = useState<{ existingCount: number; newCount: number } | null>(null);

  // Paso 5: Auditoría, SQL y Sincronización (vinculado a la sesión real Correo / Google)
  const authenticatedCreatorLabel = useMemo(
    () => formatAuthenticatedActorLabel(currentUser) || 'Administrador Selah',
    [currentUser]
  );
  const [creatorUser, setCreatorUser] = useState<string>(authenticatedCreatorLabel);
  const [reviewerUser, setReviewerUser] = useState<string>('Pendiente de revisión');
  const [reviewStatus, setReviewStatus] = useState<'BORRADOR' | 'REVISADO' | 'APROBADO_PRODUCCION'>('BORRADOR');
  const [reviewNotes, setReviewNotes] = useState<string>('Generado en ingesta curricular; pendiente de revisión y aprobación humana.');

  useEffect(() => {
    if (currentUser) {
      setCreatorUser(formatAuthenticatedActorLabel(currentUser) || 'Administrador Selah');
    }
  }, [currentUser]);
  const [auditBatches, setAuditBatches] = useState<IngestionAuditBatch[]>(() => DeepSeekIngestionService.getAuditBatches());
  const [selectedAuditBatch, setSelectedAuditBatch] = useState<IngestionAuditBatch | null>(null);
  const [isSyncingSupabase, setIsSyncingSupabase] = useState<boolean>(false);
  const [syncProgress, setSyncProgress] = useState<{ done: number; total: number } | null>(null);
  const [syncResult, setSyncResult] = useState<{ success: boolean; message: string } | null>(null);
  const [folderExportFeedback, setFolderExportFeedback] = useState<string | null>(null);

  // Estadísticas curriculares de granularidad
  const totalSubtopicsCount = useMemo(() => {
    return curricularTopics.reduce((acc, t) => acc + (t.subtopics?.length || 0), 0);
  }, [curricularTopics]);

  const avgSubtopicsPerTopic = useMemo(() => {
    if (curricularTopics.length === 0) return '0.0';
    return (totalSubtopicsCount / curricularTopics.length).toFixed(1);
  }, [curricularTopics, totalSubtopicsCount]);

  // Pre-cargar datos al montar + restaurar borrador local Paso A + sincronizar estado real con Supabase
  useEffect(() => {
    if (questions.length > 0) return;

    let cancelled = false;
    const data = DeepSeekIngestionService.loadOfficialEsfmDataset(subjects);

    // 1. Rehidratar inmediatamente cualquier avance local del Paso A guardado antes de recargar
    const draftApplied = BookDeduplicationService.applyEnrichedQuestionsDraft(data.questions);
    setQuestions(draftApplied.questions);
    setProcessedCount(draftApplied.questions.filter(q => q.isAiEnriched).length);
    setMappings(data.mappings);
    if (data.curricularTopics && data.curricularTopics.length > 0) {
      setCurricularTopics(data.curricularTopics);
    }
    if (data.readingContexts && data.readingContexts.length > 0) {
      setReadingContexts(data.readingContexts);
    }
    setIsMappingsApproved(true);
    setIsCurriculumApproved(true);

    // 2. Consultar Supabase en segundo plano para mostrar el estado real (preguntas, retos e Isa ya cargados)
    (async () => {
      const delta = await BookDeduplicationService.markExistingQuestionsDelta(
        draftApplied.questions,
        selectedInstitutionId
      );
      if (cancelled) return;

      if (delta.existingCount > 0) {
        setQuestions(delta.questions);
        setProcessedCount(delta.questions.filter(q => q.isAiEnriched).length);
        setDeltaSummary({ existingCount: delta.existingCount, newCount: delta.newCount });
      }

      const familyIds = PedagogicalBatchGeneratorService.groupByConceptFamily(delta.questions).map(
        g => g.familyId
      );
      const remotePedagogy = await BookDeduplicationService.fetchExistingPedagogyForFamilies(
        familyIds,
        selectedInstitutionId
      );
      if (cancelled) return;

      if (remotePedagogy.socraticChallenges.length > 0) {
        setSocraticChallenges(prev => (prev.length > 0 ? prev : remotePedagogy.socraticChallenges));
      }
      if (remotePedagogy.tutorFaqs.length > 0) {
        setTutorFaqs(prev => (prev.length > 0 ? prev : remotePedagogy.tutorFaqs));
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [subjects]);

  const handleSaveConfig = () => {
    DeepSeekIngestionService.saveConfig(config);
    setApiTestResult({ success: true, message: 'Configuración guardada en tu navegador.' });
    setTimeout(() => setApiTestResult(null), 3000);
  };

  const handleTestApi = async () => {
    setIsTestingApi(true);
    setApiTestResult(null);
    const res = await DeepSeekIngestionService.testConnection(config);
    setIsTestingApi(false);
    setApiTestResult(res);
  };

  // Carga rápida del dataset oficial de Normales (359) con verificación Delta automática
  const handleLoadEsfmDataset = async () => {
    const data = DeepSeekIngestionService.loadOfficialEsfmDataset(subjects);
    setMappings(data.mappings);
    if (data.curricularTopics && data.curricularTopics.length > 0) {
      setCurricularTopics(data.curricularTopics);
    }
    if (data.readingContexts && data.readingContexts.length > 0) {
      setReadingContexts(data.readingContexts);
    }
    setSourceDocumentTitle('Repositorio Oficial Normales ESFM 2024');
    setSelectedInstitutionId('esfm');
    setIsMappingsApproved(true);
    setIsCurriculumApproved(true);
    setTotalTokens(0);
    setTotalCostUsd(0);

    // Modo Delta: verificar qué preguntas ya existen en Supabase para no gastar tokens repetidos
    const delta = await BookDeduplicationService.markExistingQuestionsDelta(data.questions, 'esfm');
    setQuestions(delta.questions);
    setProcessedCount(delta.questions.filter(q => q.isAiEnriched).length);
    if (delta.existingCount > 0) {
      setDeltaSummary({ existingCount: delta.existingCount, newCount: delta.newCount });
    }
    setActiveStep('PASO_4_PREGUNTAS');
  };

  // =========================================================================
  // PASO 1: EXTRACCIÓN DE PDF / TEXTO + PROTECCIÓN ANTI-DUPLICADOS SHA-256
  // =========================================================================
  const extractPdfAndAttachHash = async (file: File, sha256: string) => {
    setIsExtractingPdf(true);
    setPdfExtractionProgress(null);
    try {
      const result = await PdfExtractionService.extractTextFromPdf(file, {
        onProgress: (current, total) => setPdfExtractionProgress({ current, total })
      });
      const cleanTitle = file.name.replace(/\.pdf$/i, '');
      setExtractedPdfInfo(result);
      setRawTextContent(result.fullText);
      setSourceDocumentTitle(cleanTitle);
      setOfficialBook(prev => ({
        ...prev,
        title: cleanTitle,
        fileSha256Hash: sha256,
        originalFileName: file.name
      }));
    } catch (err: any) {
      alert(`Error al leer el archivo PDF: ${err?.message || 'Archivo dañado o incompatible'}`);
    } finally {
      setIsExtractingPdf(false);
      setPdfExtractionProgress(null);
    }
  };

  const handlePdfFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const sha256 = await BookDeduplicationService.computeFileSha256(file);
      const cleanTitle = file.name.replace(/\.pdf$/i, '');

      // Verificar contra Supabase ANTES de extraer o gastar tokens
      const existingMatch = await BookDeduplicationService.checkExistingBookInSupabase({
        institutionId: selectedInstitutionId,
        fileSha256Hash: sha256,
        title: cleanTitle,
        editionYear: officialBook.editionYear
      });

      if (existingMatch) {
        setPendingPdfUpload({ file, sha256 });
        setDuplicateBookMatch(existingMatch);
        return;
      }

      await extractPdfAndAttachHash(file, sha256);
    } catch (err: any) {
      alert(`Error verificando archivo PDF: ${err?.message || 'No se pudo leer el archivo'}`);
    }
  };

  const handleContinueExistingBookFromSupabase = async () => {
    if (!duplicateBookMatch) return;
    setIsHydratingBook(true);
    try {
      const hydrated = await BookDeduplicationService.hydrateExistingBookFromSupabase(duplicateBookMatch);
      setQuestions(hydrated.questions);
      setReadingContexts(hydrated.readingContexts);
      setSocraticChallenges(hydrated.socraticChallenges);
      setTutorFaqs(hydrated.tutorFaqs);
      setProcessedCount(hydrated.questions.filter(q => q.isAiEnriched).length);
      if (hydrated.officialBookPatch.title) {
        setSourceDocumentTitle(hydrated.officialBookPatch.title);
      }
      setOfficialBook(prev => ({
        ...prev,
        ...hydrated.officialBookPatch
      }));
      setDeltaSummary({
        existingCount: hydrated.questions.length,
        newCount: 0
      });
      setIsMappingsApproved(true);
      setIsCurriculumApproved(true);
      setDuplicateBookMatch(null);
      setPendingPdfUpload(null);
      setStep4SubTab('PROCESAR_IA');
      setPipelineStatus(prev => ({
        ...prev,
        activeStage: 'IDLE',
        message: `✓ Cargado desde Supabase a 0 tokens: ${hydrated.questions.length} preguntas (${hydrated.questions.filter(q => q.isAiEnriched).length} explicadas), ${hydrated.socraticChallenges.length} retos Mashal y ${hydrated.tutorFaqs.length} dudas Isa. Solo ejecuta lo que falte.`
      }));
      setActiveStep('PASO_4_PREGUNTAS');
    } finally {
      setIsHydratingBook(false);
    }
  };

  const handleForceReloadBookDelta = async () => {
    const pending = pendingPdfUpload;
    setDuplicateBookMatch(null);
    setPendingPdfUpload(null);
    if (pending) {
      await extractPdfAndAttachHash(pending.file, pending.sha256);
    }
  };

  const handleCancelDuplicateBook = () => {
    setDuplicateBookMatch(null);
    setPendingPdfUpload(null);
  };

  const handleRunSubjectDetection = async () => {
    const textToAnalyze = rawTextContent || extractedPdfInfo?.fullText || '';
    if (!textToAnalyze.trim()) {
      alert('Por favor carga un archivo PDF, pega un texto o utiliza el dataset oficial de las Normales.');
      return;
    }

    setIsDetectingSubjects(true);
    try {
      const detected = await DeepSeekIngestionService.detectSubjectsFromText(
        textToAnalyze,
        sourceDocumentTitle,
        config,
        selectedInstitutionId
      );
      setDetectedSubjects(detected);

      // Mapear estrictamente con las materias básicas existentes (Regla: no crear materias nuevas)
      const equivalences = DeepSeekIngestionService.getSubjectEquivalences();
      const newMappings: IngestionSubjectMapping[] = detected.map((det, idx) => {
        const lower = det.rawName.toLowerCase();
        const remembered = equivalences[lower];
        if (remembered && remembered.existingSubjectId) {
          return { ...remembered, targetMode: 'EXISTING', sourceReference: sourceDocumentTitle };
        }

        const matchedSubject = subjects.find(s =>
          lower.includes(s.nombre.toLowerCase().slice(0, 8)) ||
          s.nombre.toLowerCase().includes(lower.slice(0, 8)) ||
          (s.codigo && lower.includes(s.codigo.toLowerCase()))
        ) || subjects.find(s => {
          const sLower = s.nombre.toLowerCase();
          return (
            (lower.includes('matem') && sLower.includes('matem')) ||
            (lower.includes('físic') && sLower.includes('físic')) ||
            (lower.includes('químic') && sLower.includes('químic')) ||
            (lower.includes('biolog') && sLower.includes('biolog')) ||
            (lower.includes('lengu') && sLower.includes('lengu')) ||
            (lower.includes('lector') && sLower.includes('lector')) ||
            (lower.includes('verbal') && (sLower.includes('lengu') || sLower.includes('lector'))) ||
            (lower.includes('histor') && sLower.includes('histor')) ||
            (lower.includes('geograf') && sLower.includes('geograf')) ||
            (lower.includes('socio') && sLower.includes('socio')) ||
            (lower.includes('psico') && sLower.includes('psico'))
          );
        }) || subjects[idx % Math.max(subjects.length, 1)] || {
          id: 'mat',
          nombre: 'Matemáticas y Razonamiento Lógico',
          codigo: 'MAT',
          area_conocimiento: 'CIENCIAS_EXACTAS',
          color_hex: '#F59E0B'
        };

        return {
          rawComponentName: det.rawName,
          sourceReference: sourceDocumentTitle,
          targetMode: 'EXISTING',
          existingSubjectId: matchedSubject.id,
          newSubjectName: matchedSubject.nombre,
          newSubjectCode: matchedSubject.codigo,
          newSubjectArea: (matchedSubject as any).area_conocimiento || 'HUMANIDADES',
          newSubjectColor: (matchedSubject as any).color_hex || '#06b6d4'
        };
      });

      setMappings(newMappings);
      setActiveStep('PASO_2_MATERIAS');
    } catch (err: any) {
      alert(`Error al detectar materias: ${err?.message}`);
    } finally {
      setIsDetectingSubjects(false);
    }
  };

  // =========================================================================
  // PASO 2: MAPEO DE MATERIAS Y GUARDADO EN MEMORIA
  // =========================================================================
  const handleUpdateMapping = (index: number, updates: Partial<IngestionSubjectMapping>) => {
    const updated = [...mappings];
    updated[index] = { ...updated[index], ...updates };
    setMappings(updated);
  };

  const handleApproveMappings = () => {
    mappings.forEach(m => DeepSeekIngestionService.saveSubjectEquivalence(m));
    setIsMappingsApproved(true);

    // Inicializar temas para el paso 3
    if (curricularTopics.length === 0) {
      const initialTopics: CurricularTopicItem[] = mappings.map((m, idx) => {
        const subName = m.targetMode === 'EXISTING'
          ? subjects.find(s => s.id === m.existingSubjectId)?.nombre || m.rawComponentName
          : m.newSubjectName;
        const subCode = m.targetMode === 'EXISTING'
          ? subjects.find(s => s.id === m.existingSubjectId)?.codigo || `MAT-${idx + 1}`
          : m.newSubjectCode;

        return {
          id: `tema-${subCode.toLowerCase()}-general`,
          subjectId: m.targetMode === 'EXISTING' ? m.existingSubjectId : subCode,
          nombre: `Temario General de ${subName}`,
          codigoTema: `T-${String(idx + 1).padStart(2, '0')}`,
          orden: idx + 1,
          subtopics: [
            {
              id: `subtema-${subCode.toLowerCase()}-1`,
              nombre: 'Conceptos Clave y Descarte de Trampas',
              codigoSubtema: 'ST-01',
              formulaLatex: 'Principio canónico evaluado en el examen',
              flashcardFrente: `¿Cuál es la regla fundamental de ${subName}?`,
              flashcardReverso: 'Identificar el distractor y verificar la bibliografía oficial.'
            }
          ]
        };
      });
      setCurricularTopics(initialTopics);
    }

    setActiveStep('PASO_3_TEMAS');
  };

  // =========================================================================
  // PASO 3: ÁRBOL CURRICULAR & GESTIÓN DE SUBTEMAS DE ALTA GRANULARIDAD
  // =========================================================================
  const handleAddSubtopic = (topicId: string) => {
    const rawName = (newSubtopicNameMap[topicId] || '').trim();
    if (!rawName) return;

    setCurricularTopics(prev =>
      prev.map(t => {
        if (t.id !== topicId) return t;
        const nextOrder = (t.subtopics?.length || 0) + 1;
        const newSub: CurricularSubtopicItem = {
          id: `subtema-${t.id}-${nextOrder}-${Date.now().toString().slice(-4)}`,
          nombre: rawName,
          codigoSubtema: `ST-${String(nextOrder).padStart(2, '0')}`,
          formulaLatex: `Principio conceptual de ${rawName}`,
          flashcardFrente: `¿Cuál es el principio clave de ${rawName}?`,
          flashcardReverso: 'Respuesta canónica oficial para el examen de admisión.'
        };
        return {
          ...t,
          subtopics: [...(t.subtopics || []), newSub]
        };
      })
    );

    setNewSubtopicNameMap(prev => ({ ...prev, [topicId]: '' }));
  };

  const handleDeleteSubtopic = (topicId: string, subtopicId: string) => {
    setCurricularTopics(prev =>
      prev.map(t => {
        if (t.id !== topicId) return t;
        return {
          ...t,
          subtopics: (t.subtopics || []).filter(st => st.id !== subtopicId)
        };
      })
    );
  };

  const handleDeleteTopic = (topicId: string) => {
    setCurricularTopics(prev => prev.filter(t => t.id !== topicId));
  };

  const handleAddNewTopic = () => {
    if (!newTopicName.trim()) return;
    const subCode = newTopicSubjectId || mappings[0]?.newSubjectCode || 'MAT';
    const nextOrder = curricularTopics.length + 1;
    const newTopic: CurricularTopicItem = {
      id: `tema-${subCode.toLowerCase()}-${Date.now()}`,
      subjectId: subCode,
      nombre: newTopicName.trim(),
      codigoTema: `T-${String(nextOrder).padStart(2, '0')}`,
      orden: nextOrder,
      subtopics: [
        {
          id: `subtema-${Date.now()}-1`,
          nombre: 'Definiciones y Fundamentos Canónicos',
          codigoSubtema: 'ST-01',
          formulaLatex: `Definición esencial de ${newTopicName.trim()}`,
          flashcardFrente: `¿Qué principio define a ${newTopicName.trim()}?`,
          flashcardReverso: 'Concepto clave oficial para el examen de admisión.'
        },
        {
          id: `subtema-${Date.now()}-2`,
          nombre: 'Casos Típicos y Modelos de Examen',
          codigoSubtema: 'ST-02',
          formulaLatex: 'Ecuación o método de descarte rápido',
          flashcardFrente: '¿Cuál es el distractor más común en este tema?',
          flashcardReverso: 'Cálculos apresurados o generalizaciones absolutas.'
        }
      ]
    };
    setCurricularTopics(prev => [...prev, newTopic]);
    setNewTopicName('');
    setShowAddTopicForm(false);
    setExpandedTopicId(newTopic.id);
  };

  const handleGenerateCurriculumWithAi = async () => {
    setIsGeneratingTopics(true);
    const newTopicsList: CurricularTopicItem[] = [];

    for (const m of mappings) {
      const subName = m.targetMode === 'EXISTING'
        ? subjects.find(s => s.id === m.existingSubjectId)?.nombre || m.rawComponentName
        : m.newSubjectName;
      const subCode = m.targetMode === 'EXISTING'
        ? subjects.find(s => s.id === m.existingSubjectId)?.codigo || 'MAT'
        : m.newSubjectCode;

      const generated = await DeepSeekIngestionService.generateCurricularTopics(
        subName,
        subCode,
        rawTextContent,
        config,
        targetGranularity
      );
      newTopicsList.push(...generated);
    }

    setCurricularTopics(newTopicsList);
    setIsGeneratingTopics(false);
  };

  const handleApproveCurriculum = () => {
    setIsCurriculumApproved(true);
    setActiveStep('PASO_4_PREGUNTAS');
  };

  const topicsGroupedBySubject = useMemo(() => {
    const map = new Map<string, CurricularTopicItem[]>();
    curricularTopics.forEach(t => {
      const list = map.get(t.subjectId) || [];
      list.push(t);
      map.set(t.subjectId, list);
    });

    const groups: {
      subjectId: string;
      subjectName: string;
      subjectCode: string;
      topics: CurricularTopicItem[];
    }[] = [];

    map.forEach((tList, sId) => {
      const sObj = subjects.find(s => s.id === sId || s.codigo === sId);
      const mObj = mappings.find(m => m.existingSubjectId === sId || m.newSubjectCode === sId);
      groups.push({
        subjectId: sId,
        subjectName: sObj?.nombre || mObj?.newSubjectName || sId,
        subjectCode: sObj?.codigo || mObj?.newSubjectCode || sId,
        topics: tList
      });
    });

    return groups;
  }, [curricularTopics, subjects, mappings]);

  // =========================================================================
  // PASO 4: PIPELINE UNIFICADO DE IA (A: EXPLICAR -> B: RETOS -> C: ISA)
  // =========================================================================
  const activeScopeQuestions = useMemo(() => {
    if (selectedSubjectTab !== 'TODAS') {
      return questions.filter(
        q => q.subjectId === selectedSubjectTab || q.subjectName === selectedSubjectTab
      );
    }
    return questions;
  }, [questions, selectedSubjectTab]);

  const activeScopeLabel = useMemo(() => {
    if (selectedSubjectTab === 'TODAS') {
      return `Todas las Materias (${questions.length} preguntas)`;
    }
    const label = activeScopeQuestions[0]?.subjectName || selectedSubjectTab;
    return `${label} (${activeScopeQuestions.length} preguntas)`;
  }, [selectedSubjectTab, questions.length, activeScopeQuestions]);

  const activeScopeChallenges = useMemo(() => {
    if (selectedSubjectTab === 'TODAS') return socraticChallenges;
    return socraticChallenges.filter(c => c.materiaId === selectedSubjectTab);
  }, [socraticChallenges, selectedSubjectTab]);

  const activeScopeFaqs = useMemo(() => {
    if (selectedSubjectTab === 'TODAS') return tutorFaqs;
    return tutorFaqs.filter(f => f.materiaId === selectedSubjectTab);
  }, [tutorFaqs, selectedSubjectTab]);

  const activeScopeReadings = useMemo(() => {
    if (selectedSubjectTab === 'TODAS') return readingContexts;
    const filtered = readingContexts.filter(r => r.subjectId === selectedSubjectTab);
    return filtered.length > 0 ? filtered : readingContexts;
  }, [readingContexts, selectedSubjectTab]);

  const activeScopeFamiliesCount = useMemo(
    () => PedagogicalBatchGeneratorService.groupByConceptFamily(activeScopeQuestions).length,
    [activeScopeQuestions]
  );

  const batchSignature = useMemo(
    () => PedagogicalBatchGeneratorService.buildBatchSignature(selectedInstitutionId, activeScopeQuestions),
    [selectedInstitutionId, activeScopeQuestions]
  );

  const hasSavedPedagogyCheckpoint = useMemo(
    () => Boolean(PedagogicalBatchGeneratorService.loadCheckpoint(batchSignature)),
    [batchSignature, socraticChallenges.length, tutorFaqs.length]
  );

  const handleRestorePedagogyCheckpoint = () => {
    const saved = PedagogicalBatchGeneratorService.loadCheckpoint(batchSignature);
    if (!saved) return;
    if (saved.socraticChallenges?.length) {
      setSocraticChallenges([...saved.socraticChallenges]);
    }
    if (saved.tutorFaqs?.length) {
      setTutorFaqs([...saved.tutorFaqs]);
    }
    setPipelineStatus(prev => ({
      ...prev,
      activeStage: 'IDLE',
      message: `Progreso recuperado: ${saved.socraticChallenges.length} retos Mashal y ${saved.tutorFaqs.length} dudas Isa listos.`
    }));
  };

  const handlePauseUnifiedPipeline = () => {
    unifiedStopRef.current = true;
    setProcessingStatusText('Pausando de forma segura al terminar el micro-lote actual...');
    setPipelineStatus(prev => ({
      ...prev,
      message: 'Pausando de forma segura y guardando progreso...'
    }));
  };

  const handleClearPedagogy = () => {
    setSocraticChallenges([]);
    setTutorFaqs([]);
    PedagogicalBatchGeneratorService.clearCheckpoint();
    setPipelineStatus({
      activeStage: 'IDLE',
      completedUnits: 0,
      totalUnits: 0,
      message: '',
      tokensUsed: 0,
      tokensSavedEstimate: 0,
      costUsd: 0
    });
  };

  const handleRunUnifiedAiPipeline = async () => {
    if (activeScopeQuestions.length === 0) return;

    const needsApiKeyForStepA =
      pipelineSelection.runExplainQuestions &&
      (forceReprocessAll || activeScopeQuestions.some(q => !q.isAiEnriched));

    if (needsApiKeyForStepA && !config.apiKey.trim()) {
      alert('Por favor introduce tu clave de API de DeepSeek en la parte superior.');
      return;
    }

    unifiedStopRef.current = false;
    setIsProcessingAi(true);

    let allQuestionsWorking = [...questions];
    let tokensRun = 0;
    let tokensSavedRun = 0;
    let costRun = 0;
    let wasPaused = false;

    const getScopedWorkingQuestions = () =>
      selectedSubjectTab !== 'TODAS'
        ? allQuestionsWorking.filter(
            q => q.subjectId === selectedSubjectTab || q.subjectName === selectedSubjectTab
          )
        : allQuestionsWorking;

    try {
      // -----------------------------------------------------------------------
      // MODO DELTA AUTOMÁTICO: marcar preguntas ya existentes en Supabase (0 tokens)
      // (Se omite si el administrador marcó "Re-procesar todas" para regenerar desde cero)
      // -----------------------------------------------------------------------
      if (forceReprocessAll) {
        const scopedIds = new Set(getScopedWorkingQuestions().map(q => q.id));
        allQuestionsWorking = allQuestionsWorking.map(q =>
          scopedIds.has(q.id) ? { ...q, isAiEnriched: false } : q
        );
        setQuestions([...allQuestionsWorking]);
        setProcessedCount(allQuestionsWorking.filter(q => q.isAiEnriched).length);
      } else {
        const deltaCheck = await BookDeduplicationService.markExistingQuestionsDelta(
          allQuestionsWorking,
          selectedInstitutionId
        );
        if (deltaCheck.existingCount > 0) {
          allQuestionsWorking = deltaCheck.questions;
          setQuestions([...allQuestionsWorking]);
          setProcessedCount(allQuestionsWorking.filter(q => q.isAiEnriched).length);
          setDeltaSummary({ existingCount: deltaCheck.existingCount, newCount: deltaCheck.newCount });
          tokensSavedRun += deltaCheck.existingCount * 450;
        }
      }

      // -----------------------------------------------------------------------
      // PASO A: EXPLICAR PREGUNTAS (trampa, solución, tip, pista y Mashal)
      // -----------------------------------------------------------------------
      if (pipelineSelection.runExplainQuestions) {
        const scopedNow = getScopedWorkingQuestions();
        const pendingA = scopedNow.filter(q => !q.isAiEnriched);

        if (pendingA.length > 0) {
          const BATCH_SIZE = 3;
          let doneA = 0;

          for (let i = 0; i < pendingA.length; i += BATCH_SIZE) {
            if (unifiedStopRef.current) {
              wasPaused = true;
              break;
            }

            const batch = pendingA.slice(i, i + BATCH_SIZE);
            const msg = `Paso A — Explicando preguntas ${i + 1} a ${Math.min(i + BATCH_SIZE, pendingA.length)} de ${pendingA.length}...`;
            setProcessingStatusText(msg);
            setPipelineStatus({
              activeStage: 'A_EXPLAIN',
              completedUnits: doneA,
              totalUnits: pendingA.length,
              message: msg,
              tokensUsed: tokensRun,
              tokensSavedEstimate: tokensSavedRun,
              costUsd: costRun
            });

            try {
              const res = await DeepSeekIngestionService.enrichBatchWithDeepSeek(
                batch,
                config,
                readingContexts
              );
              tokensRun += res.tokensUsed;
              costRun += res.costUsd;

              const enrichedMap = new Map<string, IngestedQuestionItem>();
              res.enriched.forEach(item => enrichedMap.set(item.id, item));

              allQuestionsWorking = allQuestionsWorking.map(q => enrichedMap.get(q.id) || q);
              doneA += batch.length;

              // Auto-guardar inmediatamente en localStorage tras cada micro-lote de 3 preguntas
              BookDeduplicationService.saveEnrichedQuestionsDraft(allQuestionsWorking);

              setQuestions([...allQuestionsWorking]);
              setProcessedCount(allQuestionsWorking.filter(q => q.isAiEnriched).length);
              setTotalTokens(prev => prev + res.tokensUsed);
              setTotalCostUsd(prev => prev + res.costUsd);
            } catch (err) {
              console.error('Error en lote Paso A (DeepSeek):', err);
            }
          }
        }
      }

      // -----------------------------------------------------------------------
      // PASO B: CREAR EJERCICIOS GEMELOS DE PRÁCTICA (RETOS MASHAL)
      // -----------------------------------------------------------------------
      if (!wasPaused && !unifiedStopRef.current && pipelineSelection.runSocraticTwins) {
        const scopedUpdated = getScopedWorkingQuestions();
        const resB = await PedagogicalBatchGeneratorService.generateSocraticChallengesBatch({
          institutionId: selectedInstitutionId,
          questions: scopedUpdated,
          existingChallenges: socraticChallenges,
          twinsPerFamily,
          config,
          shouldStop: () => unifiedStopRef.current,
          onProgress: (prog, currentList) => {
            setSocraticChallenges(currentList);
            setPipelineStatus({
              activeStage: 'B_CHALLENGES',
              completedUnits: prog.completedFamilies,
              totalUnits: prog.totalFamilies,
              message: `Paso B — ${prog.statusMessage}`,
              tokensUsed: tokensRun + prog.tokensUsed,
              tokensSavedEstimate: tokensSavedRun + prog.tokensSavedEstimate,
              costUsd: costRun + prog.costUsd
            });
          }
        });

        tokensRun += resB.tokensUsed;
        tokensSavedRun += resB.tokensSavedEstimate;
        costRun += resB.costUsd;
        setSocraticChallenges(resB.challenges);
        setTotalTokens(prev => prev + resB.tokensUsed);
        setTotalCostUsd(prev => prev + resB.costUsd);
        if (resB.wasPaused) wasPaused = true;
      }

      // -----------------------------------------------------------------------
      // PASO C: ENTRENAR DUDAS FRECUENTES DEL TUTOR IA "ISA"
      // -----------------------------------------------------------------------
      if (!wasPaused && !unifiedStopRef.current && pipelineSelection.runTutorFaqs) {
        const scopedUpdated = getScopedWorkingQuestions();
        const resC = await PedagogicalBatchGeneratorService.generateTutorFaqsBatch({
          institutionId: selectedInstitutionId,
          questions: scopedUpdated,
          existingFaqs: tutorFaqs,
          config,
          shouldStop: () => unifiedStopRef.current,
          onProgress: (prog, currentList) => {
            setTutorFaqs(currentList);
            setPipelineStatus({
              activeStage: 'C_TUTOR_FAQS',
              completedUnits: prog.completedFamilies,
              totalUnits: prog.totalFamilies,
              message: `Paso C — ${prog.statusMessage}`,
              tokensUsed: tokensRun + prog.tokensUsed,
              tokensSavedEstimate: tokensSavedRun + prog.tokensSavedEstimate,
              costUsd: costRun + prog.costUsd
            });
          }
        });

        tokensRun += resC.tokensUsed;
        tokensSavedRun += resC.tokensSavedEstimate;
        costRun += resC.costUsd;
        setTutorFaqs(resC.faqs);
        setTotalTokens(prev => prev + resC.tokensUsed);
        setTotalCostUsd(prev => prev + resC.costUsd);
        if (resC.wasPaused) wasPaused = true;
      }

      const finalMsg =
        wasPaused || unifiedStopRef.current
          ? 'Pausado con progreso guardado. Puedes reanudar cuando quieras sin repetir trabajo.'
          : '✓ Procesamiento IA completado con éxito para el ámbito seleccionado.';

      setProcessingStatusText(finalMsg);
      setPipelineStatus(prev => ({
        ...prev,
        activeStage: 'IDLE',
        message: finalMsg,
        tokensUsed: tokensRun,
        tokensSavedEstimate: tokensSavedRun,
        costUsd: costRun
      }));
    } finally {
      setIsProcessingAi(false);
      setForceReprocessAll(false);
    }
  };

  const handleApproveAllQuestions = (onlyActiveSubject: boolean = false) => {
    const targetSub = onlyActiveSubject && selectedSubjectTab !== 'TODAS' ? selectedSubjectTab : null;
    setQuestions(prev =>
      prev.map(q => {
        if (!targetSub || q.subjectId === targetSub || q.subjectName === targetSub) {
          return { ...q, status: 'APROBADA' };
        }
        return q;
      })
    );
  };

  const handleUpdateSingleQuestion = (updated: IngestedQuestionItem) => {
    setQuestions(prev => {
      const next = prev.map(q => (q.id === updated.id ? updated : q));
      if (updated.isAiEnriched) {
        BookDeduplicationService.saveEnrichedQuestionsDraft([updated]);
      }
      return next;
    });
    setEditingQuestion(null);
  };

  const handleCreateTwinVariant = (source: IngestedQuestionItem) => {
    const famId = source.conceptFamilyId || `fam-${source.topicId.replace(/^tema-/, '')}-01`;
    const existingInFam = questions.filter(q => q.conceptFamilyId === famId);
    const nextVariantNum = existingInFam.length + 1;
    const twinId = `${source.id}-gemelo-${Date.now().toString().slice(-4)}`;

    const twin: IngestedQuestionItem = {
      ...source,
      id: twinId,
      originalNumber: `${source.originalNumber || '1'}-G${nextVariantNum}`,
      conceptFamilyId: famId,
      isPrimaryQuestion: false,
      variantNumber: nextVariantNum,
      isAiEnriched: source.isAiEnriched,
      status: 'EN_REVISION',
      options: source.options.map(opt => ({
        ...opt,
        id: `${twinId}-opt-${opt.label.toLowerCase()}`
      }))
    };

    setQuestions(prev => [twin, ...prev]);
    setEditingQuestion(twin);
  };

  const handleCreateProgressiveTwins = async (source: IngestedQuestionItem) => {
    if (!config.apiKey.trim()) {
      alert('Configura tu API Key de DeepSeek en el Paso 1 para generar Gemelos Progresivos (N2→N5).');
      return;
    }
    const famId = source.conceptFamilyId || `fam-${source.topicId.replace(/^tema-/, '')}-01`;
    const existingInFam = questions.filter(q => q.conceptFamilyId === famId);
    setGeneratingLadderForId(source.id);
    try {
      const res = await DeepSeekIngestionService.generateProgressiveTwinsForQuestion({
        source,
        existingVariantCount: existingInFam.length,
        config
      });
      if (res.twins.length > 0) {
        setQuestions(prev => [...res.twins, ...prev]);
        setTotalTokens(prev => prev + res.tokensUsed);
        setTotalCostUsd(prev => prev + res.costUsd);
        setProcessingStatusText(
          `Se generaron ${res.twins.length} gemelos progresivos (Niveles 2, 4 y 5) para la familia ${famId}.`
        );
      } else {
        alert('DeepSeek no devolvió variantes válidas. Intenta nuevamente.');
      }
    } catch (err: any) {
      alert(`Error generando Gemelos Progresivos: ${err?.message || 'Error de conexión'}`);
    } finally {
      setGeneratingLadderForId(null);
    }
  };

  // Generador de Preguntas Nuevas por Subtema con DeepSeek
  const handleGenerateQuestionsForSubtopic = async () => {
    if (!generateTargetSubtopicId) {
      alert('Por favor selecciona un subtema objetivo.');
      return;
    }

    const topic = curricularTopics.find(t => t.id === generateTargetTopicId) || curricularTopics[0];
    const subtopic = topic?.subtopics?.find(st => st.id === generateTargetSubtopicId) || topic?.subtopics?.[0];
    if (!subtopic || !topic) return;

    const subjectObj = mappings.find(m => m.newSubjectCode === topic.subjectId || m.existingSubjectId === topic.subjectId) || mappings[0];
    const subName = subjectObj?.newSubjectName || topic.subjectId;
    const subCode = subjectObj?.newSubjectCode || topic.subjectId;

    setIsGeneratingNewQuestions(true);
    try {
      const generated = await DeepSeekIngestionService.generateNewQuestionsForSubtopic({
        subjectName: subName,
        subjectCode: subCode,
        topicName: topic.nombre,
        topicId: topic.id,
        subtopicName: subtopic.nombre,
        subtopicId: subtopic.id,
        count: generateTargetCount,
        contextText: rawTextContent || '',
        config
      });

      setQuestions(prev => [...generated, ...prev]);
      setShowAiGenerateModal(false);
      alert(`Se generaron exitosamente ${generated.length} nuevas preguntas socráticas para ${subtopic.nombre}.`);
    } catch (err: any) {
      alert(`Error al generar preguntas con IA: ${err?.message || 'Error de conexión'}`);
    } finally {
      setIsGeneratingNewQuestions(false);
    }
  };

  // Gestión de Lecturas Base Extensas (lecturas_base)
  const handleAddReadingContext = () => {
    if (!newReadingTitle.trim()) return;
    const subId = selectedSubjectTab !== 'TODAS' ? selectedSubjectTab : (mappings[0]?.newSubjectCode || 'CL-ESFM');
    const newContext: ReadingContextItem = {
      id: `lectura-${Date.now()}`,
      subjectId: subId,
      titulo: newReadingTitle.trim(),
      contenidoMarkdown: newReadingContent.trim() || 'Texto de lectura oficial.',
      paginaReferencia: newReadingPage.trim() || undefined,
      tiempoLecturaSegundos: 180
    };
    setReadingContexts(prev => [...prev, newContext]);
    setNewReadingTitle('');
    setNewReadingContent('');
    setNewReadingPage('');
  };

  const handleDeleteReadingContext = (id: string) => {
    setReadingContexts(prev => prev.filter(r => r.id !== id));
  };

  // =========================================================================
  // PASO 5: EXPEDIENTE AUDITABLE, DESCARGA SQL Y SINCRONIZACIÓN
  // =========================================================================
  const selectedInstitution = useMemo(() => {
    return institutions.find(i => i.id === selectedInstitutionId);
  }, [institutions, selectedInstitutionId]);

  const institutionName = useMemo(() => {
    return selectedInstitution?.nombre || selectedInstitutionId;
  }, [selectedInstitution, selectedInstitutionId]);

  // Pestañas de materias disponibles para navegación segmentada
  const availableSubjectTabs = useMemo(() => {
    const list: { id: string; name: string; count: number }[] = [];
    const subjectsMap = new Map<string, { name: string; count: number }>();

    questions.forEach(q => {
      const key = q.subjectId || q.subjectName;
      const current = subjectsMap.get(key) || { name: q.subjectName, count: 0 };
      current.count += 1;
      subjectsMap.set(key, current);
    });

    subjectsMap.forEach((val, key) => {
      list.push({ id: key, name: val.name, count: val.count });
    });

    return list;
  }, [questions]);

  const dateSlug = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const activeSubjectInfo = useMemo(() => {
    if (selectedSubjectTab === 'TODAS') return null;
    return availableSubjectTabs.find(t => t.id === selectedSubjectTab) || null;
  }, [selectedSubjectTab, availableSubjectTabs]);

  const folderName = useMemo(() => {
    const safeCreator = creatorUser.trim().split(/\s+/)[0] || 'Admin';
    const safeReviewer = reviewerUser.trim().split(/\s+/)[0] || 'Pendiente';
    const subSuffix = exportScope === 'ACTIVE_SUBJECT' && selectedSubjectTab !== 'TODAS'
      ? `_${selectedSubjectTab.slice(0, 14).replace(/[^a-zA-Z0-9]/g, '')}`
      : '';
    return `${dateSlug}_${selectedInstitutionId}_${safeCreator}_rev_${safeReviewer}${subSuffix}`;
  }, [dateSlug, selectedInstitutionId, creatorUser, reviewerUser, exportScope, selectedSubjectTab]);

  const sqlFileName = useMemo(() => `INGESTA_${folderName}.sql`, [folderName]);
  const readingsSqlFileName = useMemo(() => `LECTURAS_${folderName}.sql`, [folderName]);
  const rollbackSqlFileName = useMemo(() => `ROLLBACK_${folderName}.sql`, [folderName]);

  const questionsToExport = useMemo(() => {
    if (exportScope === 'ACTIVE_SUBJECT' && selectedSubjectTab !== 'TODAS') {
      return questions.filter(q => q.subjectId === selectedSubjectTab || q.subjectName === selectedSubjectTab);
    }
    return questions;
  }, [questions, exportScope, selectedSubjectTab]);

  const mappingsToExport = useMemo(() => {
    if (exportScope === 'ACTIVE_SUBJECT' && selectedSubjectTab !== 'TODAS') {
      const activeIds = new Set(questionsToExport.map(q => q.subjectId));
      return mappings.filter(m => activeIds.has(m.existingSubjectId) || activeIds.has(m.newSubjectCode) || activeIds.has(m.rawComponentName));
    }
    return mappings;
  }, [mappings, exportScope, selectedSubjectTab, questionsToExport]);

  const topicsToExport = useMemo(() => {
    if (exportScope === 'ACTIVE_SUBJECT' && selectedSubjectTab !== 'TODAS') {
      const activeTopicIds = new Set(questionsToExport.map(q => q.topicId));
      return curricularTopics.filter(t => activeTopicIds.has(t.id) || t.subjectId === selectedSubjectTab);
    }
    return curricularTopics;
  }, [curricularTopics, exportScope, selectedSubjectTab, questionsToExport]);

  // Conteo real unificado de Materias, Temas y Subtemas (idéntico al SQL que se genera)
  const resolvedExportCounts = useMemo(() => {
    const subjectIds = new Set<string>();
    const topicIds = new Set<string>();
    const subtopicIds = new Set<string>();

    mappingsToExport.forEach(m => {
      const id = m.targetMode === 'NEW' ? m.newSubjectCode : m.existingSubjectId;
      if (id) subjectIds.add(id);
    });
    topicsToExport.forEach(t => {
      if (t.subjectId) subjectIds.add(t.subjectId);
      if (t.id) topicIds.add(t.id);
      (t.subtopics || []).forEach(st => {
        if (st.id) subtopicIds.add(st.id);
      });
    });
    questionsToExport.forEach(q => {
      if (q.subjectId) subjectIds.add(q.subjectId);
      if (q.topicId) topicIds.add(q.topicId);
      const stId = q.subtopicId || (q.topicId ? `${q.topicId}-sub1` : '');
      if (stId) subtopicIds.add(stId);
    });

    return {
      subjects: Math.max(subjectIds.size, mappingsToExport.length),
      topics: topicIds.size,
      subtopics: subtopicIds.size
    };
  }, [mappingsToExport, topicsToExport, questionsToExport]);

  const effectiveOfficialBook = useMemo<OfficialBookMetadata>(() => {
    const resolvedTitle = officialBook.title.trim() || sourceDocumentTitle.trim();
    return {
      ...officialBook,
      title: resolvedTitle,
      bookId: PedagogicalBatchGeneratorService.buildBookId(
        selectedInstitutionId,
        resolvedTitle,
        officialBook.editionYear
      ),
      backupFolderPath: `sql_ingestas/${folderName}/`
    };
  }, [officialBook, sourceDocumentTitle, selectedInstitutionId, folderName]);

  const challengesToExport = useMemo(() => {
    if (exportScope === 'ACTIVE_SUBJECT' && selectedSubjectTab !== 'TODAS') {
      return socraticChallenges.filter(c => c.materiaId === selectedSubjectTab);
    }
    return socraticChallenges;
  }, [socraticChallenges, exportScope, selectedSubjectTab]);

  const faqsToExport = useMemo(() => {
    if (exportScope === 'ACTIVE_SUBJECT' && selectedSubjectTab !== 'TODAS') {
      return tutorFaqs.filter(f => f.materiaId === selectedSubjectTab);
    }
    return tutorFaqs;
  }, [tutorFaqs, exportScope, selectedSubjectTab]);

  const generatedSqlScript = useMemo(() => {
    return DeepSeekIngestionService.generatePostgreSqlScript({
      institutionId: selectedInstitutionId,
      institutionName,
      institutionSigla: selectedInstitution?.sigla,
      institutionType: selectedInstitution?.tipo_institucion,
      institutionDepartment: selectedInstitution?.departamento,
      institutionCity: selectedInstitution?.ciudad_o_municipio,
      questions: questionsToExport,
      mappings: mappingsToExport,
      curricularTopics: topicsToExport,
      readingContexts,
      officialBook: effectiveOfficialBook,
      socraticChallenges: challengesToExport,
      tutorFaqs: faqsToExport,
      auditMetadata: {
        folderName,
        sqlFileName,
        creatorUser,
        reviewerUser,
        reviewStatus,
        reviewNotes,
        sourceDocumentName: sourceDocumentTitle
      }
    });
  }, [selectedInstitutionId, institutionName, selectedInstitution, questionsToExport, mappingsToExport, topicsToExport, readingContexts, effectiveOfficialBook, challengesToExport, faqsToExport, folderName, sqlFileName, creatorUser, reviewerUser, reviewStatus, reviewNotes, sourceDocumentTitle]);

  const generatedReadingsSqlScript = useMemo(() => {
    return DeepSeekIngestionService.generateReadingsUpdateSqlScript({
      institutionId: selectedInstitutionId,
      institutionName,
      questions: questionsToExport,
      readingContexts,
      officialBook: effectiveOfficialBook,
      auditMetadata: {
        folderName,
        readingsSqlFileName,
        creatorUser,
        reviewerUser,
        sourceDocumentName: sourceDocumentTitle
      }
    });
  }, [selectedInstitutionId, institutionName, questionsToExport, readingContexts, effectiveOfficialBook, folderName, readingsSqlFileName, creatorUser, reviewerUser, sourceDocumentTitle]);

  const hasReadingsInCurrentExport = useMemo(
    () => generatedReadingsSqlScript.includes('INSERT INTO public.lecturas_base'),
    [generatedReadingsSqlScript]
  );

  const generatedRollbackSqlScript = useMemo(() => {
    return DeepSeekIngestionService.generateRollbackPostgreSqlScript({
      institutionId: selectedInstitutionId,
      institutionName,
      questions: questionsToExport,
      mappings: mappingsToExport,
      curricularTopics: topicsToExport,
      readingContexts,
      officialBook: effectiveOfficialBook,
      socraticChallenges: challengesToExport,
      tutorFaqs: faqsToExport,
      auditMetadata: {
        folderName,
        sqlFileName,
        rollbackSqlFileName,
        creatorUser,
        reviewerUser,
        reviewStatus,
        reviewNotes,
        sourceDocumentName: sourceDocumentTitle
      }
    });
  }, [selectedInstitutionId, institutionName, questionsToExport, mappingsToExport, topicsToExport, readingContexts, effectiveOfficialBook, challengesToExport, faqsToExport, folderName, sqlFileName, rollbackSqlFileName, creatorUser, reviewerUser, reviewStatus, reviewNotes, sourceDocumentTitle]);

  const downloadBlob = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/sql;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const saveAuditBatchRecord = () => {
    const qWithEq = questionsToExport.filter(q => DeepSeekIngestionService.detectQuestionCharacteristics(q).hasEquation).length;
    const qWithGr = questionsToExport.filter(q => DeepSeekIngestionService.detectQuestionCharacteristics(q).hasGraphic).length;
    const qWithCtx = questionsToExport.filter(q => DeepSeekIngestionService.detectQuestionCharacteristics(q).hasContextFile).length;

    const auditRecord: IngestionAuditBatch = {
      id: `BATCH-${Date.now()}`,
      folderName,
      sqlFileName,
      rollbackSqlFileName,
      createdAtIso: new Date().toISOString(),
      institutionId: selectedInstitutionId,
      institutionName,
      sourceDocumentName: sourceDocumentTitle,
      targetSubjectName: exportScope === 'ACTIVE_SUBJECT' && activeSubjectInfo ? activeSubjectInfo.name : 'Todas las Materias',
      creatorUser,
      reviewerUser,
      reviewStatus,
      reviewNotes,
      counts: {
        subjects: resolvedExportCounts.subjects,
        topics: resolvedExportCounts.topics,
        subtopics: resolvedExportCounts.subtopics,
        questions: questionsToExport.length,
        options: questionsToExport.length * 4,
        socraticGuides: questionsToExport.filter(q => q.isAiEnriched).length,
        questionsWithEquations: qWithEq,
        questionsWithImages: qWithGr,
        questionsWithContext: qWithCtx
      },
      sqlContent: generatedSqlScript,
      rollbackSqlContent: generatedRollbackSqlScript
    };

    DeepSeekIngestionService.saveAuditBatch(auditRecord);
    setAuditBatches(DeepSeekIngestionService.getAuditBatches());
  };

  const handleDownloadSqlScript = () => {
    downloadBlob(generatedSqlScript, sqlFileName);
    saveAuditBatchRecord();
  };

  const handleDownloadReadingsSqlScript = () => {
    downloadBlob(generatedReadingsSqlScript, readingsSqlFileName);
  };

  const handleDownloadRollbackSqlScript = () => {
    downloadBlob(generatedRollbackSqlScript, rollbackSqlFileName);
    saveAuditBatchRecord();
  };

  const handleDownloadFolderPackage = async (preferZipOnly: boolean = false) => {
    const referencedReadingIds = new Set(
      questionsToExport.map(q => q.readingContextId).filter((id): id is string => Boolean(id))
    );
    const hasReadingsForExport =
      referencedReadingIds.size > 0 &&
      generatedReadingsSqlScript.includes('INSERT INTO public.lecturas_base');

    const auditManifest = JSON.stringify(
      {
        folderName,
        createdAt: new Date().toISOString(),
        institutionId: selectedInstitutionId,
        examId: selectedExamId || null,
        pedagogicalUse: selectedPedagogicalUse,
        institutionName,
        officialBook: effectiveOfficialBook,
        counts: {
          materias: resolvedExportCounts.subjects,
          temas: resolvedExportCounts.topics,
          subtemas: resolvedExportCounts.subtopics,
          preguntas: questionsToExport.length,
          opciones: questionsToExport.length * 4,
          socraticasIA: questionsToExport.filter(q => q.isAiEnriched).length,
          retosMashal: challengesToExport.length,
          dudasIsa: faqsToExport.length,
          lecturasBase: hasReadingsForExport ? referencedReadingIds.size : 0
        },
        creatorUser,
        reviewerUser,
        reviewStatus
      },
      null,
      2
    );

    const splitIngestionSqlFiles = SubjectSqlBackupExporter.splitSqlIntoSafeParts(
      generatedSqlScript,
      sqlFileName,
      160
    );

    const splitReadingsSqlFiles = hasReadingsForExport
      ? SubjectSqlBackupExporter.splitSqlIntoSafeParts(
          generatedReadingsSqlScript,
          readingsSqlFileName,
          3
        )
      : [];

    const hasMultipleSqlParts =
      splitIngestionSqlFiles.length > 1 || splitReadingsSqlFiles.length > 1;

    const executionOrderGuide = hasMultipleSqlParts
      ? [
          {
            name: '00_ORDEN_DE_EJECUCION.txt',
            content: [
              `PAQUETE SQL DIVIDIDO EN PARTES SEGURAS (100% COMPLETO)`,
              `Lote: ${folderName}`,
              `Total preguntas: ${questionsToExport.length} (${questionsToExport.length * 4} opciones)${hasReadingsForExport ? ` · Lecturas: ${referencedReadingIds.size}` : ''} · Retos: ${challengesToExport.length} · FAQs: ${faqsToExport.length}`,
              '',
              'EJECUTAR EN ORDEN EN SUPABASE SQL EDITOR:',
              ...splitIngestionSqlFiles.map((f, idx) => `${idx + 1}. ${f.name}`),
              ...splitReadingsSqlFiles.map(
                (f, idx) =>
                  `${splitIngestionSqlFiles.length + idx + 1}. ${f.name} (textos completos de lectura)`
              ),
              '',
              'BORRADO TOTAL DEL LOTE (OPCIONAL):',
              `- ${rollbackSqlFileName}`
            ].join('\n')
          }
        ]
      : [];

    const packageFiles = [
      ...executionOrderGuide,
      ...splitIngestionSqlFiles,
      ...splitReadingsSqlFiles,
      { name: rollbackSqlFileName, content: generatedRollbackSqlScript },
      { name: 'RESUMEN_AUDITORIA.json', content: auditManifest }
    ];

    const result = await FolderPackageExporter.exportToRealFolderOrZip({
      folderName,
      preferZipOnly,
      files: packageFiles
    });

    if (result.mode !== 'CANCELLED') {
      saveAuditBatchRecord();
    }
    setFolderExportFeedback(result.message);
    setTimeout(() => setFolderExportFeedback(null), 7000);
  };

  const handleSyncToSupabase = async () => {
    setIsSyncingSupabase(true);
    setSyncResult(null);
    setSyncProgress(null);

    const res = await DeepSeekIngestionService.syncDirectlyToSupabase(
      {
        institutionId: selectedInstitutionId,
        examId: selectedExamId || null,
        pedagogicalUse: selectedPedagogicalUse,
        institutionName,
        institutionSigla: selectedInstitution?.sigla,
        institutionType: selectedInstitution?.tipo_institucion,
        institutionDepartment: selectedInstitution?.departamento,
        institutionCity: selectedInstitution?.ciudad_o_municipio,
        questions: questionsToExport,
        mappings: mappingsToExport,
        curricularTopics: topicsToExport,
        readingContexts,
        officialBook: effectiveOfficialBook,
        socraticChallenges: challengesToExport,
        tutorFaqs: faqsToExport
      },
      (done, total) => setSyncProgress({ done, total })
    );

    setIsSyncingSupabase(false);
    if (res.success) {
      setSyncResult({
        success: true,
        message: `Sincronización exitosa: ${res.inserted} preguntas canónicas insertadas/actualizadas.`
      });
    } else {
      setSyncResult({
        success: false,
        message: `Completado con advertencias (${res.errors.length} errores). Revisa la consola.`
      });
    }
  };

  // Familias conceptuales disponibles en el lote de preguntas
  const availableFamilies = useMemo(() => {
    const set = new Set<string>();
    questions.forEach(q => {
      if (q.conceptFamilyId && q.conceptFamilyId.trim()) {
        set.add(q.conceptFamilyId.trim());
      }
    });
    return Array.from(set).sort();
  }, [questions]);

  // Filtrado de preguntas para el Paso 4
  const filteredQuestions = useMemo(() => {
    return questions.filter(q => {
      if (selectedSubjectTab !== 'TODAS' && q.subjectId !== selectedSubjectTab && q.subjectName !== selectedSubjectTab) {
        return false;
      }
      if (statusFilter !== 'TODAS' && q.status !== statusFilter) return false;
      if (familyFilter !== 'TODAS' && q.conceptFamilyId !== familyFilter) return false;

      const characs = DeepSeekIngestionService.detectQuestionCharacteristics(q);
      if (characteristicFilter === 'CON_GRAFICA' && !characs.hasGraphic) return false;
      if (characteristicFilter === 'CON_ECUACION' && !characs.hasEquation) return false;
      if (characteristicFilter === 'CON_LECTURA' && !characs.hasContextFile) return false;
      if (characteristicFilter === 'CON_IA' && !q.isAiEnriched) return false;
      if (characteristicFilter === 'SIN_IA' && q.isAiEnriched) return false;

      if (searchFilter.trim()) {
        const query = searchFilter.toLowerCase();
        const matchesEnunciado = q.questionLatex.toLowerCase().includes(query);
        const matchesMateria = q.subjectName.toLowerCase().includes(query);
        const matchesTopic = q.topicName.toLowerCase().includes(query);
        const matchesFamilia = (q.conceptFamilyId || '').toLowerCase().includes(query);
        const matchesOriginal = (q.originalNumber || '').toLowerCase().includes(query);
        const matchesNorma = (q.citationLegal || '').toLowerCase().includes(query);
        const matchesPagina = (q.pageReference || '').includes(query);
        const matchesOpciones = q.options.some(o => o.textLatex.toLowerCase().includes(query) || o.cognitiveTrapType.toLowerCase().includes(query));
        if (!matchesEnunciado && !matchesMateria && !matchesTopic && !matchesFamilia && !matchesOriginal && !matchesNorma && !matchesPagina && !matchesOpciones) {
          return false;
        }
      }
      return true;
    });
  }, [questions, statusFilter, familyFilter, characteristicFilter, searchFilter, selectedSubjectTab]);

  const approvedCount = useMemo(() => questions.filter(q => q.status === 'APROBADA').length, [questions]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16 animate-fadeIn">
      {/* ========================================================================= */}
      {/* 1. BARRA SUPERIOR: CONFIGURACIÓN DE DEEPSEEK & MEDIDOR DE COSTO           */}
      {/* ========================================================================= */}
      <header className="p-4 sm:p-5 rounded-3xl selah-card relative overflow-hidden space-y-4">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 via-orange-400 to-cyan-500" />

        <div className="space-y-3">
          <div className="flex items-start sm:items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center font-black shrink-0 shadow-xs">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight">
                    Asistente de Ingesta Curricular IA por Pasos
                  </h1>
                  <span className="px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-800 dark:text-cyan-300 text-[10px] font-bold">
                    DeepSeek API · LaTeX + mhchem + 21 SVG
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Lee PDFs, mapea materias oficiales, formatea ecuaciones, genera gráficos SVG y equilibra las preguntas al 25% con trazabilidad completa.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLoadEsfmDataset}
              className="px-3.5 py-2 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black shadow-xs flex items-center gap-1.5 transition-all shrink-0"
              title="Cargar las 721 preguntas oficiales del Repositorio ESFM (incluye 300 de Razonamiento Lógico)"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Cargar Normales ESFM (721)</span>
            </button>
          </div>

          {/* Selectores de Institución, Examen y Uso Pedagógico (sin aplastar el título) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <select
              value={selectedInstitutionId}
              onChange={e => setSelectedInstitutionId(e.target.value)}
              className="w-full min-w-0 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            >
              {institutions.map(inst => (
                <option key={inst.id} value={inst.id}>
                  {inst.sigla} — {inst.nombre} ({inst.departamento})
                </option>
              ))}
            </select>

            <select
              value={selectedExamId}
              onChange={e => setSelectedExamId(e.target.value)}
              className="w-full min-w-0 bg-slate-50 dark:bg-slate-950 border border-amber-500/40 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              title="Examen oficial al que pertenecerán las preguntas generadas"
            >
              <option value="">🌐 General / Nivelación (sin examen fijo)</option>
              {exams.map(ex => (
                <option key={ex.id} value={ex.id}>
                  🎯 {ex.nombre_examen}
                </option>
              ))}
            </select>

            <select
              value={selectedPedagogicalUse}
              onChange={e =>
                setSelectedPedagogicalUse(
                  e.target.value as 'EXAMEN_OFICIAL' | 'NIVELACION' | 'AMBOS'
                )
              }
              className="w-full min-w-0 bg-slate-50 dark:bg-slate-950 border border-cyan-500/40 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              title="Tipo de uso pedagógico para las preguntas generadas"
            >
              <option value="EXAMEN_OFICIAL">🏆 Examen Oficial (Simulador)</option>
              <option value="NIVELACION">🌱 Nivelación (Práctica Dif. 1-2)</option>
              <option value="AMBOS">⚡ Ambos (Práctica avanzada)</option>
            </select>
          </div>
        </div>

        {/* Acordeón de Configuración API y Métricas de Costo */}
        <div className="p-3.5 rounded-2xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <Key className="w-4 h-4 text-amber-500 shrink-0" />
              <input
                type={showApiKey ? 'text' : 'password'}
                placeholder="sk-..."
                value={config.apiKey}
                onChange={e => setConfig(prev => ({ ...prev, apiKey: e.target.value }))}
                className="min-w-0 flex-1 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              <button
                type="button"
                onClick={() => setShowApiKey(!showApiKey)}
                className="px-2 py-1 text-[11px] font-bold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              >
                {showApiKey ? 'Ocultar' : 'Ver'}
              </button>
              <button
                type="button"
                onClick={handleSaveConfig}
                className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-300 transition-colors"
              >
                Guardar
              </button>
              <button
                type="button"
                onClick={handleTestApi}
                disabled={isTestingApi}
                className="px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black shadow-xs flex items-center gap-1 disabled:opacity-50"
              >
                <RefreshCw className={`w-3 h-3 ${isTestingApi ? 'animate-spin' : ''}`} />
                <span>Probar</span>
              </button>
            </div>

            {/* Contador de Tokens y Costo en USD en Vivo */}
            <div className="flex items-center gap-2 shrink-0 text-xs font-mono">
              <span className="px-2.5 py-1 rounded-xl bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                Tokens: {totalTokens.toLocaleString()}
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 font-black flex items-center gap-0.5">
                <DollarSign className="w-3 h-3" />
                <span>{totalCostUsd.toFixed(4)} USD</span>
              </span>
            </div>
          </div>

          {apiTestResult && (
            <div
              className={`p-2.5 rounded-xl text-xs flex items-center gap-2 ${
                apiTestResult.success
                  ? 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30'
                  : 'bg-rose-500/10 text-rose-800 dark:text-rose-300 border border-rose-500/30'
              }`}
            >
              {apiTestResult.success ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
              <span>{apiTestResult.message}</span>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* NAVEGADOR DE PASOS DEL ASISTENTE                                          */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 pt-1">
          {[
            { id: 'PASO_1_FUENTE', label: '1. Fuente & PDF', icon: FileText, done: Boolean(rawTextContent || questions.length > 0) },
            { id: 'PASO_2_MATERIAS', label: '2. Materias & Origen', icon: Layers, done: isMappingsApproved },
            { id: 'PASO_3_TEMAS', label: '3. Árbol Curricular', icon: BookOpen, done: isCurriculumApproved },
            { id: 'PASO_4_PREGUNTAS', label: `4. Preguntas (${approvedCount}/${questions.length})`, icon: ShieldCheck, done: approvedCount === questions.length && questions.length > 0 },
            { id: 'PASO_5_AUDITORIA', label: '5. Auditoría & SQL', icon: Folder, done: Boolean(auditBatches.length > 0) }
          ].map(step => {
            const isActive = activeStep === step.id;
            const StepIcon = step.icon;

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStep(step.id as IngestionWizardStep)}
                className={`p-2.5 rounded-2xl text-left border flex items-center gap-2 transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 font-black border-cyan-400 shadow-xs'
                    : step.done
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-300 font-bold hover:bg-emerald-500/20'
                    : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <StepIcon className="w-4 h-4 shrink-0" />
                <span className="text-[11px] truncate flex-1">{step.label}</span>
                {step.done && <Check className="w-3.5 h-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      </header>

      {/* ========================================================================= */}
      {/* PASO 1: FUENTE & MATERIAL (PDF / CSV / TEXTO)                              */}
      {/* ========================================================================= */}
      {activeStep === 'PASO_1_FUENTE' && (
        <section className="p-5 sm:p-7 rounded-3xl selah-card space-y-5 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800 pb-4">
            <div>
              <span className="text-[10px] uppercase font-black tracking-wider text-amber-600 dark:text-amber-400 block">
                Paso 1 de 5 • Entrada de Datos
              </span>
              <h2 className="text-base sm:text-xl font-black text-slate-900 dark:text-white">
                Carga de Material Oficial y Extracción de Texto
              </h2>
            </div>
            <span className="text-xs text-slate-500">
              Soporta PDFs extensos con lectura página por página en el navegador.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 block mb-1">
                  Título de la Convocatoria o Documento Fuente:
                </label>
                <input
                  type="text"
                  value={sourceDocumentTitle}
                  onChange={e => {
                    const nextTitle = e.target.value;
                    setSourceDocumentTitle(nextTitle);
                    setOfficialBook(prev => ({ ...prev, title: nextTitle }));
                  }}
                  placeholder="ej. Guía Oficial ESFM 2024 / Prospecto UMSA Medicina 2025"
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                />
              </div>

              {/* Clasificación de Libro / Bibliografía Oficial (libros_bibliografia_oficial) */}
              <OfficialBookMetadataCard
                value={effectiveOfficialBook}
                onChange={next => {
                  setOfficialBook(next);
                  if (next.isOfficial && next.title.trim()) {
                    setSourceDocumentTitle(next.title);
                  }
                }}
              />

              {/* Selector de Modo de Entrada */}
              <div className="flex items-center gap-2">
                {[
                  { id: 'PDF', label: '📄 Archivo PDF Oficial', desc: 'Extracción automática de páginas' },
                  { id: 'TEXTO', label: '✍️ Pegar Texto / Temario', desc: 'Edición libre' },
                  { id: 'CSV', label: '📊 Banco Tabular CSV', desc: 'Estructura por columnas' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSourceType(tab.id as any)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                      sourceType === tab.id
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {sourceType === 'PDF' && (
                <div className="p-6 rounded-2xl border-2 border-dashed border-cyan-500/40 hover:border-cyan-400 bg-cyan-500/5 text-center space-y-3 transition-colors">
                  <UploadCloud className="w-8 h-8 text-cyan-600 dark:text-cyan-400 mx-auto" />
                  <div>
                    <strong className="text-sm font-black text-slate-900 dark:text-white block">
                      Selecciona o arrastra el documento PDF oficial
                    </strong>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Ej: Guías de admisión de la UMSA, Normales ESFM o Colegio Militar de la carpeta `bdd/`
                    </span>
                  </div>

                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handlePdfFileUpload}
                    className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-cyan-500 file:text-slate-950 hover:file:brightness-105 cursor-pointer max-w-xs mx-auto"
                  />

                  {isExtractingPdf && (
                    <div className="space-y-1 text-xs text-cyan-700 dark:text-cyan-300 font-bold">
                      <RefreshCw className="w-4 h-4 animate-spin mx-auto" />
                      <span>
                        Extrayendo texto del PDF...{' '}
                        {pdfExtractionProgress
                          ? `Página ${pdfExtractionProgress.current} de ${pdfExtractionProgress.total}`
                          : ''}
                      </span>
                    </div>
                  )}

                  {extractedPdfInfo && (
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-900 dark:text-emerald-300 text-left space-y-1">
                      <div className="flex items-center justify-between font-bold">
                        <span>✓ {extractedPdfInfo.fileName}</span>
                        <span>{extractedPdfInfo.numPages} páginas leídas</span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">
                        {extractedPdfInfo.wordCount.toLocaleString()} palabras extraídas. Listo para escaneo curricular.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {sourceType === 'TEXTO' && (
                <textarea
                  rows={10}
                  value={rawTextContent}
                  onChange={e => setRawTextContent(e.target.value)}
                  placeholder="Pega aquí el temario oficial, preguntas o contenido de la guía de admisión..."
                  className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                />
              )}

              {sourceType === 'CSV' && (
                <div className="p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-center space-y-3">
                  <FileSpreadsheet className="w-8 h-8 text-amber-500 mx-auto" />
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Puedes cargar el banco oficial pre-empaquetado de las Normales de Bolivia (`bdd/repositorio_preguntas_academico_completo.csv`).
                  </p>
                  <button
                    type="button"
                    onClick={handleLoadEsfmDataset}
                    className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 text-xs font-black shadow-xs"
                  >
                    Cargar Repositorio Normales (721 Preguntas)
                  </button>
                </div>
              )}
            </div>

            {/* Columna Derecha: Vista Previa y Siguiente Paso */}
            <div className="p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-cyan-700 dark:text-cyan-400 block">
                  Vista Previa del Texto Extraído
                </span>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-600 dark:text-slate-300 max-h-64 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                  {rawTextContent
                    ? rawTextContent.slice(0, 1500) + (rawTextContent.length > 1500 ? '...' : '')
                    : 'Aún no se ha cargado ningún texto o PDF.'}
                </div>
              </div>

              <button
                type="button"
                disabled={isDetectingSubjects || (!rawTextContent && questions.length === 0)}
                onClick={handleRunSubjectDetection}
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-105 text-slate-950 text-xs font-black shadow-xs flex items-center justify-center gap-2 disabled:opacity-40 transition-all"
              >
                {isDetectingSubjects ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Identificando Materias con IA...</span>
                  </>
                ) : (
                  <>
                    <span>Escanear Materias y Pasar al Paso 2</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* PASO 2: MAPEO DE MATERIAS & TRAZABILIDAD DE ORIGEN                        */}
      {/* ========================================================================= */}
      {activeStep === 'PASO_2_MATERIAS' && (
        <section className="p-5 sm:p-7 rounded-3xl selah-card space-y-5 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800 pb-4">
            <div>
              <span className="text-[10px] uppercase font-black tracking-wider text-amber-600 dark:text-amber-400 block">
                Paso 2 de 5 • Trazabilidad y Normalización
              </span>
              <h2 className="text-base sm:text-xl font-black text-slate-900 dark:text-white">
                Mapeo de Materias: Origen ➔ Catálogo Canónico Selah
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveStep('PASO_1_FUENTE')}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
              >
                ← Volver al Paso 1
              </button>
              <button
                type="button"
                onClick={handleApproveMappings}
                className="px-4 py-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:brightness-105 text-slate-950 text-xs font-black shadow-xs flex items-center gap-1.5"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Aprobar Mapeo y Continuar al Paso 3</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-teal-500/10 border border-cyan-500/20 shadow-xs">
              <div className="flex items-center gap-2.5">
                <span className="text-lg">🎯</span>
                <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
                  <strong>Destino Curricular Flexible:</strong> Puedes <strong>anexar a una materia básica oficial existente</strong> (preservando la fuente bibliográfica y el nombre original de cada pregunta) o <strong>crear una nueva materia</strong> en el sistema según lo requiera el documento.
                </p>
              </div>
              {detectedSubjects.length > 0 && (
                <span className="shrink-0 px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-800 dark:text-cyan-200 font-bold text-[11px] border border-cyan-500/30">
                  {detectedSubjects.length} componentes identificados
                </span>
              )}
            </div>

            <div className="space-y-3">
              {mappings.map((m, idx) => (
                <div
                  key={idx}
                  className="p-4 sm:p-5 rounded-2xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/60 dark:border-slate-800/60 pb-3">
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase font-black tracking-wider text-slate-500 block">
                        Materia Origen en el Material:
                      </span>
                      <strong className="text-sm font-black text-slate-900 dark:text-white truncate block">
                        {m.rawComponentName}
                      </strong>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        Fuente: <em>{m.sourceReference || sourceDocumentTitle}</em>
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap shrink-0">
                      <div className="flex items-center gap-1.5 p-1 bg-slate-200/60 dark:bg-slate-900 rounded-xl border border-slate-300/60 dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() => handleUpdateMapping(idx, { targetMode: 'EXISTING' })}
                          className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all ${
                            m.targetMode === 'EXISTING'
                              ? 'bg-cyan-500 text-slate-950 shadow-xs'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          🔗 Anexar a Existente
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdateMapping(idx, { targetMode: 'NEW' })}
                          className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all ${
                            m.targetMode === 'NEW'
                              ? 'bg-amber-400 text-slate-950 shadow-xs'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          ✨ + Crear Nueva Materia
                        </button>
                      </div>
                      {mappings.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            setMappings(prev => prev.filter((_, i) => i !== idx));
                            setDetectedSubjects(prev => prev.filter((_, i) => i !== idx));
                          }}
                          className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 transition-colors"
                          title="Quitar esta materia detectada"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {m.targetMode === 'EXISTING' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="text-slate-500 dark:text-slate-400 block font-bold mb-1">
                          Vincular con Materia Básica del Catálogo:
                        </label>
                        <select
                          value={m.existingSubjectId}
                          onChange={e => {
                            const sObj = subjects.find(s => s.id === e.target.value);
                            handleUpdateMapping(idx, {
                              existingSubjectId: e.target.value,
                              targetMode: 'EXISTING',
                              newSubjectName: sObj?.nombre || m.newSubjectName,
                              newSubjectCode: sObj?.codigo || m.newSubjectCode
                            });
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white"
                        >
                          <option value="">-- Selecciona Materia Básica Existente --</option>
                          {subjects.map(s => (
                            <option key={s.id} value={s.id}>
                              [{s.codigo}] {s.nombre} ({s.area_conocimiento})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex items-center text-[11px] text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20">
                        <span>
                          ✓ Las preguntas se anexarán a esta materia básica oficial. Se conserva intacta la trazabilidad del material de origen (<em>{m.rawComponentName}</em>) en cada pregunta.
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                        <div className="sm:col-span-2">
                          <label className="text-slate-500 dark:text-slate-400 block font-bold mb-1">
                            Nombre de la Nueva Materia:
                          </label>
                          <input
                            type="text"
                            value={m.newSubjectName}
                            onChange={e => handleUpdateMapping(idx, { newSubjectName: e.target.value })}
                            placeholder="Ej. Razonamiento Verbal y Lingüístico"
                            className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="text-slate-500 dark:text-slate-400 block font-bold mb-1">
                            Código / Sigla:
                          </label>
                          <input
                            type="text"
                            value={m.newSubjectCode}
                            onChange={e => handleUpdateMapping(idx, { newSubjectCode: e.target.value.toUpperCase() })}
                            placeholder="Ej. RV-2025"
                            className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="text-slate-500 dark:text-slate-400 block font-bold mb-1">
                            Área de Conocimiento:
                          </label>
                          <select
                            value={m.newSubjectArea}
                            onChange={e => handleUpdateMapping(idx, { newSubjectArea: e.target.value as any })}
                            className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white"
                          >
                            <option value="HUMANIDADES">HUMANIDADES</option>
                            <option value="CIENCIAS_EXACTAS">CIENCIAS EXACTAS</option>
                            <option value="CIENCIAS_SALUD">CIENCIAS DE LA SALUD</option>
                            <option value="NORMATIVA">NORMATIVA</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-amber-700 dark:text-amber-300 bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20">
                        <span>
                          ✨ Se creará un nuevo registro en <code>public.materias</code> en el script SQL y en Supabase para alojar esta asignatura.
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0 ml-2">
                          <label className="font-bold text-slate-500">Color:</label>
                          <input
                            type="color"
                            value={m.newSubjectColor || '#3B82F6'}
                            onChange={e => handleUpdateMapping(idx, { newSubjectColor: e.target.value })}
                            className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* PASO 3: ÁRBOL CURRICULAR (TEMAS Y SUBTEMAS DE ALTA GRANULARIDAD)           */}
      {/* ========================================================================= */}
      {activeStep === 'PASO_3_TEMAS' && (
        <section className="p-5 sm:p-7 rounded-3xl selah-card space-y-5 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800 pb-4">
            <div>
              <span className="text-[10px] uppercase font-black tracking-wider text-amber-600 dark:text-amber-400 block">
                Paso 3 de 5 • Malla Curricular de Alta Granularidad
              </span>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-base sm:text-xl font-black text-slate-900 dark:text-white">
                  Estructura de Temas y Subtemas Oficiales
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-800 dark:text-cyan-300 font-bold text-[11px] border border-cyan-500/20">
                  {curricularTopics.length} temas principales
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 font-bold text-[11px] border border-emerald-500/20">
                  {totalSubtopicsCount} subtemas totales (~{avgSubtopicsPerTopic} por tema)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setActiveStep('PASO_2_MATERIAS')}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
              >
                ← Volver al Paso 2
              </button>

              <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Profundidad:</label>
                <select
                  value={targetGranularity}
                  onChange={e => setTargetGranularity(Number(e.target.value))}
                  className="bg-transparent font-bold text-xs text-slate-900 dark:text-white focus:outline-none cursor-pointer"
                >
                  <option value={4}>4-5 subtemas / tema</option>
                  <option value={6}>6-8 subtemas / tema (Exhaustivo)</option>
                </select>
              </div>

              <button
                type="button"
                onClick={handleGenerateCurriculumWithAi}
                disabled={isGeneratingTopics}
                className="px-3.5 py-2 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black shadow-xs flex items-center gap-1.5 disabled:opacity-50"
              >
                <Sparkles className={`w-3.5 h-3.5 ${isGeneratingTopics ? 'animate-spin' : ''}`} />
                <span>Generar con IA ({targetGranularity}+ por tema)</span>
              </button>

              <button
                type="button"
                onClick={() => setShowAddTopicForm(prev => !prev)}
                className="px-3 py-2 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black shadow-xs flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Nuevo Tema</span>
              </button>

              <button
                type="button"
                onClick={handleApproveCurriculum}
                className="px-4 py-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:brightness-105 text-slate-950 text-xs font-black shadow-xs flex items-center gap-1.5"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Aprobar Malla y Continuar al Paso 4</span>
              </button>
            </div>
          </div>

          {/* Formulario Rápido para Crear un Nuevo Tema Principal */}
          {showAddTopicForm && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-3 animate-fadeIn text-xs">
              <strong className="text-amber-900 dark:text-amber-300 font-bold block">
                Crear Nuevo Tema Curricular Principal:
              </strong>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="text-slate-600 dark:text-slate-400 block font-bold mb-1">Nombre del Tema:</label>
                  <input
                    type="text"
                    value={newTopicName}
                    onChange={e => setNewTopicName(e.target.value)}
                    placeholder="Ej. Termodinámica y Máquinas Térmicas"
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-slate-600 dark:text-slate-400 block font-bold mb-1">Materia Asignada:</label>
                  <select
                    value={newTopicSubjectId}
                    onChange={e => setNewTopicSubjectId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  >
                    {mappings.map(m => (
                      <option key={m.newSubjectCode} value={m.newSubjectCode}>
                        {m.newSubjectName} ({m.newSubjectCode})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddTopicForm(false)}
                  className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-bold"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleAddNewTopic}
                  className="px-4 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black shadow-xs"
                >
                  Confirmar y Crear Tema
                </button>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Relación Estructurada: Cada <strong>Materia Básica</strong> contiene sus <strong>Temas oficiales</strong> y cada tema desglosa múltiples <strong>subtemas con fórmulas y flashcards</strong>.
            </p>

            <div className="space-y-5">
              {topicsGroupedBySubject.map(group => (
                <div
                  key={group.subjectId}
                  className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/40 p-4 sm:p-5 space-y-3"
                >
                  {/* Encabezado Visual de la Materia */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="px-2.5 py-1 rounded-xl bg-cyan-500/20 text-cyan-800 dark:text-cyan-300 font-mono font-black text-xs shrink-0">
                        {group.subjectCode}
                      </span>
                      <div className="min-w-0">
                        <span className="text-[10px] uppercase font-bold text-slate-500 block">
                          Materia Básica Oficial Selah:
                        </span>
                        <strong className="text-sm font-black text-slate-900 dark:text-white truncate block">
                          {group.subjectName}
                        </strong>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-800 dark:text-cyan-300 text-xs font-bold border border-cyan-500/20 self-start sm:self-auto">
                      {group.topics.length} temas asociados a esta materia
                    </span>
                  </div>

                  {/* Temas de esta Materia */}
                  <div className="space-y-3 pt-1">
                    {group.topics.map((topic, idx) => {
                      const isExpanded = expandedTopicId === topic.id;

                      return (
                        <div
                          key={topic.id}
                          className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden shadow-xs transition-all"
                        >
                          <div
                            onClick={() => setExpandedTopicId(isExpanded ? null : topic.id)}
                            className="p-4 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="w-8 h-8 rounded-xl bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 font-mono font-black text-xs flex items-center justify-center shrink-0">
                                {topic.codigoTema || `T-${idx + 1}`}
                              </span>
                              <div className="min-w-0">
                                <strong className="text-xs sm:text-sm text-slate-900 dark:text-white truncate block">
                                  {topic.nombre}
                                </strong>
                                <div className="flex items-center gap-2 flex-wrap text-[10px] text-slate-500 dark:text-slate-400">
                                  <span className="font-semibold text-cyan-700 dark:text-cyan-300">
                                    {topic.subtopics.length} subtemas estructurados
                                  </span>
                                  <span>•</span>
                                  <span>Materia: {group.subjectName}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteTopic(topic.id);
                                }}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                                title="Eliminar este tema"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                              <span className="text-xs text-slate-400">
                                {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                              </span>
                            </div>
                          </div>

                          {isExpanded && (
                            <div className="p-4 pt-0 border-t border-slate-200/60 dark:border-slate-800/60 space-y-3 text-xs">
                              {/* Lista de Subtemas */}
                              <div className="pt-3 space-y-2.5">
                                {topic.subtopics.map((st, sIdx) => (
                                  <div
                                    key={st.id}
                                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                                  >
                                    <div className="min-w-0 space-y-1">
                                      <div className="flex items-center gap-2 flex-wrap">
                                        <span className="px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono text-[10px] font-bold">
                                          {st.codigoSubtema || `ST-${sIdx + 1}`}
                                        </span>
                                        <strong className="text-slate-900 dark:text-white font-bold">
                                          {st.nombre}
                                        </strong>
                                      </div>

                                      {st.formulaLatex && (
                                        <div className="text-[11px] text-cyan-800 dark:text-cyan-300 font-mono bg-cyan-500/10 px-2 py-1 rounded-md inline-block max-w-full truncate">
                                          📐 {st.formulaLatex}
                                        </div>
                                      )}

                                      {st.flashcardFrente && (
                                        <div className="text-[11px] text-amber-800 dark:text-amber-300 bg-amber-500/10 p-2 rounded-lg space-y-0.5">
                                          <span className="block font-bold text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-400">
                                            ⚡ Flashcard 5s: {st.flashcardFrente}
                                          </span>
                                          {st.flashcardReverso && (
                                            <span className="block text-slate-600 dark:text-slate-300 text-[10px]">
                                              ✓ {st.flashcardReverso}
                                            </span>
                                          )}
                                        </div>
                                      )}
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() => handleDeleteSubtopic(topic.id, st.id)}
                                      className="p-1 rounded-lg text-slate-400 hover:text-rose-500 self-end sm:self-start transition-colors"
                                      title="Eliminar subtema"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                ))}
                              </div>

                              {/* Barra para Agregar Nuevo Subtema en este Tema */}
                              <div className="pt-2 flex items-center gap-2">
                                <input
                                  type="text"
                                  value={newSubtopicNameMap[topic.id] || ''}
                                  onChange={e =>
                                    setNewSubtopicNameMap(prev => ({ ...prev, [topic.id]: e.target.value }))
                                  }
                                  onKeyDown={e => {
                                    if (e.key === 'Enter') {
                                      e.preventDefault();
                                      handleAddSubtopic(topic.id);
                                    }
                                  }}
                                  placeholder="Escribe el nombre de un nuevo subtema para este tema..."
                                  className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleAddSubtopic(topic.id)}
                                  className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black shadow-xs flex items-center gap-1 shrink-0"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>Agregar Subtema</span>
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* PASO 4: BANCO DE PREGUNTAS, TRAMPAS Y SOCRÁTICAS                          */}
      {/* ========================================================================= */}
      {activeStep === 'PASO_4_PREGUNTAS' && (
        <section className="p-5 sm:p-7 rounded-3xl selah-card space-y-5 animate-fadeIn">
          {/* Cabecera Minimalista (3 controles claros, sin botones duplicados) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800 pb-4">
            <div>
              <span className="text-[10px] uppercase font-black tracking-wider text-amber-600 dark:text-amber-400 block">
                Paso 4 de 5 • Preparación y Validación
              </span>
              <h2 className="text-base sm:text-xl font-black text-slate-900 dark:text-white">
                Banco de Preguntas y Procesamiento IA ({questions.length})
              </h2>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setActiveStep('PASO_3_TEMAS')}
                className="px-3 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
              >
                ← Paso 3
              </button>

              <button
                type="button"
                onClick={() => handleApproveAllQuestions(selectedSubjectTab !== 'TODAS')}
                className="px-3.5 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500/15 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-bold"
              >
                ✓ Aprobar {selectedSubjectTab === 'TODAS' ? `todas (${questions.length})` : `materia (${activeScopeQuestions.length})`}
              </button>

              <button
                type="button"
                onClick={() => {
                  setExportScope(selectedSubjectTab === 'TODAS' ? 'ALL' : 'ACTIVE_SUBJECT');
                  setActiveStep('PASO_5_AUDITORIA');
                }}
                className="px-4 py-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:brightness-105 text-slate-950 text-xs font-black shadow-xs flex items-center gap-1.5"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>
                  {selectedSubjectTab === 'TODAS'
                    ? 'Paso 5: Guardar / SQL'
                    : 'Paso 5: Guardar esta Materia'}
                </span>
              </button>
            </div>
          </div>

          {/* Selector Único de Ámbito (Materia) que gobierna las 4 sub-pestañas */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
            <button
              type="button"
              onClick={() => setSelectedSubjectTab('TODAS')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
                selectedSubjectTab === 'TODAS'
                  ? 'bg-amber-400 text-slate-950 shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              🌐 Todas ({questions.length})
            </button>
            {availableSubjectTabs.map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedSubjectTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-1.5 ${
                  selectedSubjectTab === tab.id
                    ? 'bg-cyan-500 text-slate-950 shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>{tab.name}</span>
                <span className="px-1.5 py-0.2 rounded-full bg-black/20 text-[10px]">
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* 4 Sub-Pestañas Limpias del Paso 4 */}
          <div className="p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs">
            {[
              {
                id: 'PROCESAR_IA',
                label: '⚡ 1. Procesar con IA',
                badge: isProcessingAi ? 'En curso' : `${activeScopeQuestions.filter(q => q.isAiEnriched).length}/${activeScopeQuestions.length}`
              },
              {
                id: 'PREGUNTAS',
                label: '📝 2. Preguntas',
                badge: String(activeScopeQuestions.length)
              },
              {
                id: 'LECTURAS',
                label: '📖 3. Lecturas Base',
                badge: String(activeScopeReadings.length)
              },
              {
                id: 'RETOS_E_ISA',
                label: '🎯 4. Retos e Isa',
                badge: `${activeScopeChallenges.length} · ${activeScopeFaqs.length}`
              }
            ].map(tab => {
              const isActive = step4SubTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStep4SubTab(tab.id as any)}
                  className={`px-3 py-2 rounded-xl font-bold flex items-center justify-between gap-2 transition-all ${
                    isActive
                      ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs ring-1 ring-cyan-500/40 font-black'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span className="truncate">{tab.label}</span>
                  <span
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-black shrink-0 ${
                      isActive
                        ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-300'
                        : 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {tab.badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* SUB-PESTAÑA 1: PROCESAR CON IA (PIPELINE UNIFICADO A -> B -> C) */}
          {step4SubTab === 'PROCESAR_IA' && (
            <PedagogicalGeneratorsPanel
              scopeLabel={activeScopeLabel}
              totalQuestionsInScope={activeScopeQuestions.length}
              explainedQuestionsCount={activeScopeQuestions.filter(q => q.isAiEnriched).length}
              familiesCount={activeScopeFamiliesCount}
              generatedChallengesCount={activeScopeChallenges.length}
              generatedFaqsCount={activeScopeFaqs.length}
              twinsPerFamily={twinsPerFamily}
              onChangeTwinsPerFamily={setTwinsPerFamily}
              forceReprocessAll={forceReprocessAll}
              onToggleForceReprocessAll={setForceReprocessAll}
              selection={pipelineSelection}
              onChangeSelection={setPipelineSelection}
              isRunning={isProcessingAi}
              status={pipelineStatus}
              onRunPipeline={handleRunUnifiedAiPipeline}
              onPausePipeline={handlePauseUnifiedPipeline}
              hasSavedCheckpoint={hasSavedPedagogyCheckpoint}
              onRestoreCheckpoint={handleRestorePedagogyCheckpoint}
              onClearGeneratedPedagogy={handleClearPedagogy}
              onOpenPreviewTab={() => setStep4SubTab('RETOS_E_ISA')}
            />
          )}

          {/* SUB-PESTAÑA 3: LECTURAS BASE CON CONTENIDO Y REFERENCIA BIBLIOGRÁFICA */}
          {step4SubTab === 'LECTURAS' && (
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-cyan-500" />
                  <strong className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">
                    Lecturas Base y Textos de Comprensión ({activeScopeReadings.length})
                  </strong>
                </div>
                <span className="text-[10px] text-slate-500">
                  Muestra el contenido completo y su referencia a la bibliografía oficial.
                </span>
              </div>

              {/* Formulario para agregar lectura */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-[10px] font-bold text-slate-500">Título de la Lectura / Cuento / Artículo:</label>
                  <input
                    type="text"
                    value={newReadingTitle}
                    onChange={e => setNewReadingTitle(e.target.value)}
                    placeholder="Ej: El Zorro y la Perdiz (Lectura de Comprensión N° 1)"
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500">Pág. Cuadernillo:</label>
                  <input
                    type="text"
                    value={newReadingPage}
                    onChange={e => setNewReadingPage(e.target.value)}
                    placeholder="Ej: Pág. 12"
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs"
                  />
                </div>
                <div className="sm:col-span-3 space-y-1">
                  <label className="text-[10px] font-bold text-slate-500">Contenido Completo de la Lectura (Markdown / Texto):</label>
                  <textarea
                    rows={3}
                    value={newReadingContent}
                    onChange={e => setNewReadingContent(e.target.value)}
                    placeholder="Pega aquí los 3 o 4 párrafos del texto base..."
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-mono"
                  />
                </div>
                <div className="sm:col-span-3 flex justify-end">
                  <button
                    type="button"
                    onClick={handleAddReadingContext}
                    disabled={!newReadingTitle.trim()}
                    className="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 text-xs font-black flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Guardar Lectura Base</span>
                  </button>
                </div>
              </div>

              {/* Lista de lecturas existentes con contenido completo y referencia a bibliografía oficial */}
              <div className="space-y-2.5 max-h-[55vh] overflow-y-auto pr-1">
                {activeScopeReadings.map(rc => {
                  const linkedQuestionsCount = questions.filter(q => q.readingContextId === rc.id).length;
                  const isExpanded = Boolean(expandedReadingIds[rc.id]);
                  const biblioCitation = PedagogicalBatchGeneratorService.formatReadingBibliographyCitation(
                    rc,
                    effectiveOfficialBook
                  );

                  return (
                    <div
                      key={rc.id}
                      className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 space-y-1 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <strong className="text-slate-900 dark:text-white font-bold">{rc.titulo}</strong>
                            <span className="px-2 py-0.5 rounded-md bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 text-[10px] font-bold">
                              {linkedQuestionsCount} preguntas vinculadas
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/25 text-[10px] font-bold">
                              📖 Referencia Bibliográfica: {biblioCitation}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedReadingIds(prev => ({
                                ...prev,
                                [rc.id]: !prev[rc.id]
                              }))
                            }
                            className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-cyan-500/15 text-[11px] font-bold text-cyan-700 dark:text-cyan-300"
                          >
                            {isExpanded ? 'Contraer texto' : 'Ver contenido completo'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteReadingContext(rc.id)}
                            className="p-1 rounded-lg text-rose-500 hover:bg-rose-500/10 shrink-0"
                            title="Eliminar lectura"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div
                        className={`p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed ${
                          isExpanded ? '' : 'max-h-20 overflow-hidden'
                        }`}
                      >
                        <ReadingMarkdownContent content={rc.contenidoMarkdown} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SUB-PESTAÑA 4: VISTA PREVIA DE RETOS MASHAL E ISA */}
          {step4SubTab === 'RETOS_E_ISA' && (
            <PedagogicalPreviewTab
              challenges={activeScopeChallenges}
              faqs={activeScopeFaqs}
              onGoToAiTab={() => setStep4SubTab('PROCESAR_IA')}
            />
          )}

          {/* SUB-PESTAÑA 2: REVISAR Y EDITAR PREGUNTAS */}
          {step4SubTab === 'PREGUNTAS' && (
            <div className="space-y-4">
              {/* Barra de Utilidades Secundarias + Filtros */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <div className="relative flex-1 w-full">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchFilter}
                    onChange={e => setSearchFilter(e.target.value)}
                    placeholder="Buscar por texto de pregunta, tema o materia..."
                    className="w-full pl-9 pr-3 py-2 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto flex-wrap">
                  <button
                    type="button"
                    onClick={() => {
                      if (curricularTopics.length > 0) {
                        setGenerateTargetTopicId(curricularTopics[0].id);
                        if (curricularTopics[0].subtopics?.length > 0) {
                          setGenerateTargetSubtopicId(curricularTopics[0].subtopics[0].id);
                        }
                      }
                      setShowAiGenerateModal(true);
                    }}
                    className="px-3 py-2 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                    <span>+ Preguntas Nuevas IA</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowAllMashal(prev => !prev)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all ${
                      showAllMashal
                        ? 'bg-amber-500/15 border-amber-500/40 text-amber-800 dark:text-amber-300'
                        : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span>🏛️</span>
                    <span>{showAllMashal ? 'Ocultar Mashal' : 'Ver Mashal'}</span>
                  </button>

                  <select
                    value={characteristicFilter}
                    onChange={e => setCharacteristicFilter(e.target.value as any)}
                    className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300"
                  >
                    <option value="TODAS">Todos los Rasgos</option>
                    <option value="CON_GRAFICA">🖼️ Con Gráfica ({activeScopeQuestions.filter(q => DeepSeekIngestionService.detectQuestionCharacteristics(q).hasGraphic).length})</option>
                    <option value="CON_ECUACION">📐 Con Ecuación ({activeScopeQuestions.filter(q => DeepSeekIngestionService.detectQuestionCharacteristics(q).hasEquation).length})</option>
                    <option value="CON_LECTURA">📄 Con Lectura ({activeScopeQuestions.filter(q => DeepSeekIngestionService.detectQuestionCharacteristics(q).hasContextFile).length})</option>
                    <option value="CON_IA">⚡ Con IA ({activeScopeQuestions.filter(q => q.isAiEnriched).length})</option>
                    <option value="SIN_IA">⏳ Pendiente IA ({activeScopeQuestions.filter(q => !q.isAiEnriched).length})</option>
                  </select>

                  <select
                    value={familyFilter}
                    onChange={e => setFamilyFilter(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold text-purple-700 dark:text-purple-300"
                  >
                    <option value="TODAS">Todas las Familias ({availableFamilies.length})</option>
                    {availableFamilies.map(famId => (
                      <option key={famId} value={famId}>
                        {famId} ({questions.filter(q => q.conceptFamilyId === famId).length}p)
                      </option>
                    ))}
                  </select>

                  <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value as any)}
                    className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold"
                  >
                    <option value="TODAS">Todos los Estados</option>
                    <option value="APROBADAS">Aprobadas ({approvedCount})</option>
                    <option value="EN_REVISION">En Revisión</option>
                    <option value="BORRADOR">Borrador</option>
                  </select>
                </div>
              </div>

              {deltaSummary && deltaSummary.existingCount > 0 && (
                <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-900 dark:text-emerald-200 font-semibold flex items-center justify-between gap-2 flex-wrap">
                  <span>
                    ☁️ <strong>Modo Delta activo:</strong> {deltaSummary.existingCount} pregunta(s) ya existen en Supabase y se saltan automáticamente en la IA.
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/20 font-black">
                    {deltaSummary.newCount} nuevas
                  </span>
                </div>
              )}

              {processingStatusText && (
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-300 font-bold flex items-center justify-between">
                  <span>{processingStatusText}</span>
                  <span>
                    {processedCount} de {questions.length} explicadas con IA
                  </span>
                </div>
              )}

              {/* Lista de Preguntas con Renderizado KaTeX y Edición In Situ */}
              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
            {filteredQuestions.map(q => {
              const correctOpt = q.options.find(o => o.isCorrect);
              const linkedReading = readingContexts.find(r => r.id === q.readingContextId);
              const characs = DeepSeekIngestionService.detectQuestionCharacteristics(q);

              return (
                <div
                  key={q.id}
                  className={`p-4 sm:p-5 rounded-2xl border space-y-3 transition-all ${
                    q.status === 'APROBADA'
                      ? 'bg-slate-50/80 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800'
                      : 'bg-amber-500/5 border-amber-500/30'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/60 dark:border-slate-800/60 pb-2 text-xs">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono font-bold text-slate-400">#{q.originalNumber || q.id}</span>
                      <span className="px-2 py-0.5 rounded-md bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 font-black text-[10px] uppercase">
                        {q.subjectName}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {q.topicName}
                      </span>

                      {/* Insignia de Familia Conceptual y Rol de Ejercicio */}
                      {q.conceptFamilyId ? (
                        <span className="px-2 py-0.5 rounded-md bg-purple-500/15 text-purple-800 dark:text-purple-300 text-[10px] font-black border border-purple-500/30 flex items-center gap-1" title={`Familia de Problemas: ${q.conceptFamilyId}`}>
                          <span>👨‍👩‍👧</span>
                          <span>{q.conceptFamilyId}</span>
                        </span>
                      ) : (
                        <span className="px-1.5 py-0.5 rounded bg-slate-200/60 dark:bg-slate-800/60 text-slate-400 text-[9px] font-medium hidden sm:inline-block">
                          Sin familia
                        </span>
                      )}

                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-black border ${
                        (q.isPrimaryQuestion ?? (q.variantNumber === 1 || !q.variantNumber))
                          ? 'bg-amber-500/15 text-amber-900 dark:text-amber-300 border-amber-500/30'
                          : 'bg-indigo-500/15 text-indigo-900 dark:text-indigo-300 border-indigo-500/30'
                      }`}>
                        {(q.isPrimaryQuestion ?? (q.variantNumber === 1 || !q.variantNumber))
                          ? '👑 Reto Principal'
                          : `♊ Gemelo Var #${q.variantNumber || 2}`}
                      </span>

                      <span className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[9px] font-bold">
                        ⏱️ {q.estimatedSeconds || 90}s
                      </span>

                      <select
                        value={q.difficultyLevel || 3}
                        onChange={e => {
                          const nextDiff = Number(e.target.value) as 1 | 2 | 3 | 4 | 5;
                          setQuestions(prev =>
                            prev.map(item =>
                              item.id === q.id ? { ...item, difficultyLevel: nextDiff } : item
                            )
                          );
                        }}
                        title="Cambiar nivel de dificultad (1 a 5)"
                        className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30 text-[9px] font-bold cursor-pointer focus:outline-none focus:ring-1 focus:ring-amber-400"
                      >
                        <option value={1}>⭐ Nivel 1/5</option>
                        <option value={2}>⭐ Nivel 2/5</option>
                        <option value={3}>⭐ Nivel 3/5</option>
                        <option value={4}>⭐ Nivel 4/5</option>
                        <option value={5}>⭐ Nivel 5/5</option>
                      </select>

                      {q.citationLegal && (
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 text-[9px] font-bold border border-emerald-500/30" title="Cita de norma legal o artículo">
                          ⚖️ {q.citationLegal}
                        </span>
                      )}

                      {/* Insignia de Gráfica / Imagen */}
                      {characs.hasGraphic ? (
                        <span className="px-1.5 py-0.5 rounded bg-teal-500/15 text-teal-800 dark:text-teal-300 text-[10px] font-bold flex items-center gap-1 border border-teal-500/30" title="Pregunta con gráfica, figura o imagen">
                          <ImageIcon className="w-3 h-3 text-teal-500" />
                          <span>Gráfica</span>
                        </span>
                      ) : (
                        <span className="px-1.5 py-0.5 rounded bg-slate-200/60 dark:bg-slate-800/60 text-slate-500 text-[9px] font-medium hidden sm:inline-block">
                          Sin gráfica
                        </span>
                      )}

                      {/* Insignia de Ecuación / KaTeX */}
                      {characs.hasEquation ? (
                        <span className="px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 text-[10px] font-bold flex items-center gap-1 border border-indigo-500/30" title="Pregunta con fórmula matemática o expresión LaTeX">
                          <span>📐</span>
                          <span>Ecuación</span>
                        </span>
                      ) : (
                        <span className="px-1.5 py-0.5 rounded bg-slate-200/60 dark:bg-slate-800/60 text-slate-500 text-[9px] font-medium hidden sm:inline-block">
                          Sin fórmula
                        </span>
                      )}

                      {/* Insignia de Archivo / Lectura Base / Página */}
                      {characs.hasContextFile ? (
                        <span className="px-1.5 py-0.5 rounded bg-blue-500/15 text-blue-800 dark:text-blue-300 text-[10px] font-bold flex items-center gap-1 border border-blue-500/30" title="Pregunta vinculada a lectura o página de documento">
                          <FileText className="w-3 h-3 text-blue-500" />
                          <span>{q.pageReference ? `Pág. ${q.pageReference}` : (linkedReading ? 'Lectura Base' : 'Archivo')}</span>
                        </span>
                      ) : (
                        <span className="px-1.5 py-0.5 rounded bg-slate-200/60 dark:bg-slate-800/60 text-slate-500 text-[9px] font-medium hidden sm:inline-block">
                          Texto directo
                        </span>
                      )}

                      {/* Insignia de Trazabilidad de Origen */}
                      {(q.originSubjectRawName || q.originSourceReference) && (
                        <span className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[9px] font-medium" title={q.originSourceReference}>
                          🏷️ {q.originSubjectRawName || 'Origen oficial'}
                        </span>
                      )}

                      {q.alreadyInSupabase && (
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 text-[9px] font-black">
                          ☁️ YA EN SUPABASE
                        </span>
                      )}

                      {q.isAiEnriched && (
                        <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-800 dark:text-amber-300 text-[9px] font-black">
                          IA ENRIQUECIDA
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      <button
                        type="button"
                        onClick={() => handleCreateTwinVariant(q)}
                        className="px-2.5 py-1 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 text-purple-800 dark:text-purple-300 text-[11px] font-bold flex items-center gap-1 border border-purple-500/30 transition-all"
                        title="Crear un Ejercicio Gemelo (Variante Isomórfica) para esta misma familia"
                      >
                        <span>♊</span>
                        <span>+ Gemelo</span>
                      </button>

                      <button
                        type="button"
                        disabled={generatingLadderForId === q.id}
                        onClick={() => handleCreateProgressiveTwins(q)}
                        className="px-2.5 py-1 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 disabled:opacity-50 text-cyan-800 dark:text-cyan-300 text-[11px] font-bold flex items-center gap-1 border border-cyan-500/30 transition-all"
                        title="Generar 3 Gemelos Progresivos con IA (Nivel 2 Base, Nivel 4 Oficial y Nivel 5 Revancha) en la misma familia"
                      >
                        <span>{generatingLadderForId === q.id ? '⏳' : '🪜'}</span>
                        <span>{generatingLadderForId === q.id ? 'Creando...' : '+3 (N2→N5)'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedMashalIds(prev => ({
                            ...prev,
                            [q.id]: prev[q.id] !== undefined ? !prev[q.id] : !showAllMashal
                          }))
                        }
                        className={`px-2.5 py-1 rounded-xl text-[11px] font-bold flex items-center gap-1 border transition-all ${
                          (expandedMashalIds[q.id] ?? showAllMashal)
                            ? 'bg-amber-500/15 border-amber-500/30 text-amber-900 dark:text-amber-300'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                        title="Ver o contraer la analogía Mashal y pedagogía socrática"
                      >
                        <span>🏛️</span>
                        <span>{(expandedMashalIds[q.id] ?? showAllMashal) ? 'Ocultar Mashal' : 'Ver Mashal'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setEditingQuestion(q)}
                        className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-cyan-500/15 text-slate-700 dark:text-slate-300 text-[11px] font-bold flex items-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-cyan-500" />
                        <span>Editar</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateSingleQuestion({
                            ...q,
                            status: q.status === 'APROBADA' ? 'EN_REVISION' : 'APROBADA'
                          })
                        }
                        className={`px-3 py-1 rounded-xl text-[11px] font-black flex items-center gap-1 transition-all ${
                          q.status === 'APROBADA'
                            ? 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
                            : 'bg-amber-400 text-slate-950 shadow-2xs'
                        }`}
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                        <span>{q.status === 'APROBADA' ? 'Aprobada' : 'Aprobar'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white leading-relaxed">
                    <MathRenderer text={q.questionLatex} />
                  </div>

                  {/* Previsualización de Imagen o Receta SVG si existe */}
                  {q.imageUrl && (
                    <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                      <div className="flex items-center gap-2">
                        <ImageIcon className="w-4 h-4 text-cyan-500 shrink-0" />
                        <span className="text-[10px] uppercase font-bold text-slate-400">
                          Recurso Visual / Diagrama de Examen
                        </span>
                      </div>
                      <QuestionDiagramImage
                        src={q.imageUrl}
                        alt={`Diagrama de ${q.topicName || 'pregunta'}`}
                        className="max-h-44 w-auto rounded-xl bg-white p-1.5 border border-slate-200 dark:border-slate-700"
                        showRecipeBadge
                      />
                    </div>
                  )}

                  {/* Opciones con Letra, Estado y Trampas Cognitivas */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {q.options.map(opt => (
                      <div
                        key={opt.id}
                        className={`p-2.5 rounded-xl border flex items-start gap-2 ${
                          opt.isCorrect
                            ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-950 dark:text-emerald-200 font-bold'
                            : 'bg-white/80 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-md text-[10px] font-black flex items-center justify-center shrink-0 ${
                            opt.isCorrect
                              ? 'bg-emerald-500 text-slate-950'
                              : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                          }`}
                        >
                          {opt.label}
                        </span>
                        <div className="min-w-0 flex-1 space-y-1">
                          <MathRenderer text={opt.textLatex} />
                          {!opt.isCorrect && (
                            <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-[10px]">
                              <span className="px-1.5 py-0.2 rounded bg-rose-500/15 text-rose-700 dark:text-rose-300 font-bold border border-rose-500/30">
                                ⚠️ {opt.cognitiveTrapType || 'TRAMPA_DISTRACTOR'}
                              </span>
                              {opt.explanationLatex && (
                                <span className="text-slate-500 dark:text-slate-400 italic">
                                  {opt.explanationLatex}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Caja Pedagógica Método Mashal & Selah Socrático */}
                  {(expandedMashalIds[q.id] ?? showAllMashal) && (
                    <div className="p-3.5 rounded-2xl bg-amber-500/5 dark:bg-amber-950/20 border border-amber-500/25 space-y-2.5 text-xs animate-fadeIn">
                      <div className="flex items-center justify-between border-b border-amber-500/20 pb-1.5 flex-wrap gap-2">
                        <div className="flex items-center gap-1.5 font-black text-amber-800 dark:text-amber-300">
                          <span>🏛️</span>
                          <span className="uppercase tracking-wider text-[11px]">Método Pedagógico Mashal & Tutoría Socrática</span>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-900 dark:text-amber-200 text-[10px] font-bold">
                          {q.isAiEnriched ? '⚡ Enriquecido con IA DeepSeek' : '✨ Calibrado Mashal Oficial'}
                        </span>
                      </div>

                      {/* Analogía Didáctica Mashal */}
                      {q.mashalAnalogy && (
                        <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-950 dark:text-amber-100 space-y-0.5">
                          <span className="text-[10px] uppercase font-black tracking-wider text-amber-700 dark:text-amber-400 block flex items-center gap-1">
                            <span>💡</span>
                            <span>Analogía Mashal de la Vida Cotidiana (Parábola didáctica memorizable):</span>
                          </span>
                          <p className="italic text-[11.5px] leading-relaxed">
                            &ldquo;{q.mashalAnalogy}&rdquo;
                          </p>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                        {/* Tip de Examen (60s) */}
                        {q.examTip && (
                          <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-950 dark:text-emerald-100 space-y-0.5">
                            <span className="text-[9.5px] uppercase font-black tracking-wider text-emerald-700 dark:text-emerald-400 block">
                              ⏱️ Tip de Examen (&lt; 60 segundos):
                            </span>
                            <p className="leading-snug">{q.examTip}</p>
                          </div>
                        )}

                        {/* Análisis de Trampa Cognitiva */}
                        {q.trapAnalysis && (
                          <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-950 dark:text-rose-100 space-y-0.5">
                            <span className="text-[9.5px] uppercase font-black tracking-wider text-rose-700 dark:text-rose-400 block">
                              🪤 Trampa Cognitiva Principal:
                            </span>
                            <p className="leading-snug">{q.trapAnalysis}</p>
                          </div>
                        )}

                        {/* Regla de Oro */}
                        {q.goldenRule && (
                          <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-950 dark:text-indigo-100 space-y-0.5">
                            <span className="text-[9.5px] uppercase font-black tracking-wider text-indigo-700 dark:text-indigo-400 block">
                              ⚡ Regla de Oro Inviolable:
                            </span>
                            <p className="leading-snug">{q.goldenRule}</p>
                          </div>
                        )}

                        {/* Pista Salvavidas (90s) */}
                        {q.lifelineHint && (
                          <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-950 dark:text-cyan-100 space-y-0.5">
                            <span className="text-[9.5px] uppercase font-black tracking-wider text-cyan-700 dark:text-cyan-400 block">
                              🆘 Pista Salvavidas (Anti-Bloqueo 90s):
                            </span>
                            <p className="leading-snug">{q.lifelineHint}</p>
                          </div>
                        )}
                      </div>

                      {/* Solución Paso a Paso */}
                      {q.stepByStepSolution && (
                        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 space-y-0.5">
                          <span className="text-[9.5px] uppercase font-black tracking-wider text-slate-500 block">
                            📘 Demostración y Solución Paso a Paso:
                          </span>
                          <p className="leading-relaxed text-[11px]">{q.stepByStepSolution}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Resumen Socrático */}
                  <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 flex-wrap gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span>🎯 Clave: <strong className="text-emerald-600 dark:text-emerald-400">{correctOpt?.label}</strong></span>
                      {q.mashalAnalogy && (
                        <span className="text-amber-700 dark:text-amber-400 font-medium truncate max-w-sm hidden md:inline-block" title={q.mashalAnalogy}>
                          💡 Mashal: &ldquo;{q.mashalAnalogy}&rdquo;
                        </span>
                      )}
                    </div>
                    <span className="truncate max-w-xs text-slate-500">
                      ⚡ {q.goldenRule || 'Regla de oro oficial'}
                    </span>
                  </div>
                </div>
              );
            })}
              </div>
            </div>
          )}
        </section>
      )}

      {/* ========================================================================= */}
      {/* PASO 5: RESUMEN GLOBAL, AUDITORÍA Y EXPORTACIÓN SQL                       */}
      {/* ========================================================================= */}
      {activeStep === 'PASO_5_AUDITORIA' && (
        <section className="p-5 sm:p-7 rounded-3xl selah-card space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800 pb-4">
            <div>
              <span className="text-[10px] uppercase font-black tracking-wider text-emerald-600 dark:text-emerald-400 block">
                Paso 5 de 5 • Expediente Auditado y Persistencia
              </span>
              <h2 className="text-base sm:text-xl font-black text-slate-900 dark:text-white">
                Auditoría Global de Ingesta & Generación de SQL Oficial
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setActiveStep('PASO_4_PREGUNTAS')}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
            >
              ← Volver a Preguntas
            </button>
          </div>

          {/* Selector de Ámbito de Exportación: Todo el Examen o Solo Materia Activa */}
          <div className="p-4 rounded-2xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-[10px] uppercase font-black tracking-wider text-slate-500 block">
                Alcance de la Generación SQL:
              </span>
              <strong className="text-slate-900 dark:text-white text-sm">
                {exportScope === 'ALL'
                  ? `Todo el Examen Completo (${questions.length} preguntas en ${mappings.length} materias)`
                  : `Solo Materia Activa: ${activeSubjectInfo?.name || selectedSubjectTab} (${questionsToExport.length} preguntas)`}
              </strong>
            </div>

            <div className="flex items-center gap-1.5 p-1 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 shrink-0">
              <button
                type="button"
                onClick={() => setExportScope('ALL')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  exportScope === 'ALL'
                    ? 'bg-amber-400 text-slate-950 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                🌐 Todo el Examen ({questions.length})
              </button>

              {selectedSubjectTab !== 'TODAS' && (
                <button
                  type="button"
                  onClick={() => setExportScope('ACTIVE_SUBJECT')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    exportScope === 'ACTIVE_SUBJECT'
                      ? 'bg-cyan-500 text-slate-950 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  🎯 Solo Materia Activa ({questionsToExport.length})
                </button>
              )}
            </div>
          </div>

          {/* Tarjetas Cuantitativas Reales de la Auditoría (sincronizadas con el SQL generado) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
            {[
              { label: 'Materias', count: resolvedExportCounts.subjects, color: 'text-cyan-600 dark:text-cyan-400' },
              { label: 'Temas', count: resolvedExportCounts.topics, color: 'text-amber-600 dark:text-amber-400' },
              { label: 'Subtemas', count: resolvedExportCounts.subtopics, color: 'text-emerald-600 dark:text-emerald-400' },
              { label: 'Preguntas', count: questionsToExport.length, color: 'text-indigo-600 dark:text-indigo-400' },
              { label: 'Opciones (25%)', count: questionsToExport.length * 4, color: 'text-teal-600 dark:text-teal-400' },
              { label: 'Socráticas IA', count: questionsToExport.filter(q => q.isAiEnriched).length, color: 'text-orange-600 dark:text-orange-400' },
              { label: 'Retos Mashal', count: challengesToExport.length, color: 'text-purple-600 dark:text-purple-400' },
              { label: 'Dudas Isa', count: faqsToExport.length, color: 'text-sky-600 dark:text-sky-400' }
            ].map((stat, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800"
              >
                <span className="text-[10px] font-bold uppercase text-slate-500 block">{stat.label}</span>
                <strong className={`text-xl font-black block mt-0.5 ${stat.color}`}>
                  {stat.count.toLocaleString()}
                </strong>
              </div>
            ))}
          </div>

          {/* Estructura Visual de la Carpeta y Archivos SQL (Inserción + Rollback) */}
          <div className="p-4 rounded-2xl bg-slate-900 text-slate-200 font-mono text-xs border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5 text-amber-400 font-bold">
                📁 Paquete de Archivos en Carpeta Asignada:
              </span>
              <span className="text-slate-300">sql_ingestas/{folderName}/</span>
            </div>
            <div className="pl-2 space-y-2 text-[11px]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-emerald-400">
                <span className="flex items-center gap-2 font-bold">
                  <span>├── 📄</span>
                  <span>{sqlFileName}</span>
                </span>
                <span className="text-slate-400 font-normal text-[10px]">
                  Script de Inserción Atómica compacto (materias, temas, subtemas, preguntas y opciones)
                </span>
              </div>
              {hasReadingsInCurrentExport && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sky-400">
                  <span className="flex items-center gap-2 font-bold">
                    <span>├── 📖</span>
                    <span>{readingsSqlFileName}</span>
                  </span>
                  <span className="text-slate-400 font-normal text-[10px]">
                    Script Dedicado de Lecturas Base (actualiza contenido completo en public.lecturas_base)
                  </span>
                </div>
              )}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-rose-400">
                <span className="flex items-center gap-2 font-bold">
                  <span>└── 🗑️</span>
                  <span>{rollbackSqlFileName}</span>
                </span>
                <span className="text-slate-400 font-normal text-[10px]">
                  Script de Rollback / Eliminación Segura (revierte exactamente este lote)
                </span>
              </div>
            </div>
          </div>

          {/* Formulario de Metadatos de Auditoría (Revisor, Creador y Carpeta) */}
          <div className="p-5 rounded-2xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-200/60 dark:border-slate-800/60 pb-3">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <strong className="text-xs sm:text-sm text-slate-900 dark:text-white">
                Ficha Técnica de Auditoría del Archivo SQL
              </strong>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="text-slate-600 dark:text-slate-400 block font-bold mb-1">
                  Usuario Creador:
                </label>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={creatorUser}
                    onChange={e => setCreatorUser(e.target.value)}
                    className="min-w-0 flex-1 bg-transparent font-medium text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-600 dark:text-slate-400 block font-bold mb-1">
                  Revisor / Auditor Curricular:
                </label>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <input
                    type="text"
                    value={reviewerUser}
                    onChange={e => setReviewerUser(e.target.value)}
                    className="min-w-0 flex-1 bg-transparent font-medium text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-600 dark:text-slate-400 block font-bold mb-1">
                  Estado de Auditoría:
                </label>
                <select
                  value={reviewStatus}
                  onChange={e => setReviewStatus(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-bold text-slate-900 dark:text-white"
                >
                  <option value="BORRADOR">Borrador preliminar</option>
                  <option value="REVISADO">Revisado por comité</option>
                  <option value="APROBADO_PRODUCCION">Aprobado para Producción</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="text-slate-600 dark:text-slate-400 block font-bold mb-1">
                  Carpeta de Asignación del Archivo:
                </label>
                <div className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-[11px] text-slate-700 dark:text-slate-300 truncate">
                  sql_ingestas/{folderName}/
                </div>
              </div>

              <div>
                <label className="text-slate-600 dark:text-slate-400 block font-bold mb-1">
                  Materia Asignada en este Lote:
                </label>
                <div className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-[11px] text-cyan-700 dark:text-cyan-300 font-bold truncate">
                  {exportScope === 'ACTIVE_SUBJECT' && activeSubjectInfo ? activeSubjectInfo.name : 'Todas las Materias'}
                </div>
              </div>
            </div>

            <div>
              <label className="text-slate-600 dark:text-slate-400 block font-bold mb-1 text-xs">
                Notas y Justificación Pedagógica de la Revisión:
              </label>
              <textarea
                rows={2}
                value={reviewNotes}
                onChange={e => setReviewNotes(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
              />
            </div>

            {/* Botones de Acción: Descargas SQL (Inserción, Lecturas, Rollback, Carpeta Física Real y ZIP) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleDownloadSqlScript}
                className="px-3.5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 hover:brightness-105 text-slate-950 font-black text-xs shadow-xs flex items-center justify-center gap-1.5 transition-all"
                title="Descarga el script SQL principal liviano de inserción"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>1. Inserción (.sql)</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadReadingsSqlScript}
                disabled={!hasReadingsInCurrentExport}
                className="px-3.5 py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 disabled:opacity-40 text-slate-950 font-black text-xs shadow-xs flex items-center justify-center gap-1.5 transition-all"
                title={
                  hasReadingsInCurrentExport
                    ? 'Descarga el script SQL dedicado para actualizar los textos completos en public.lecturas_base'
                    : 'Solo disponible para Comprensión Lectora'
                }
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>2. Lecturas (.sql)</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadRollbackSqlScript}
                className="px-3.5 py-3 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-black text-xs shadow-xs flex items-center justify-center gap-1.5 transition-all"
                title="Descarga el script para revertir o eliminar este lote"
              >
                <Trash2 className="w-4 h-4 shrink-0" />
                <span>3. Rollback (.sql)</span>
              </button>

              <button
                type="button"
                onClick={() => handleDownloadFolderPackage(false)}
                className="px-3.5 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs shadow-xs flex items-center justify-center gap-1.5 transition-all"
                title="Te permite elegir un directorio en tu PC y crea físicamente la subcarpeta con INGESTA, LECTURAS, ROLLBACK y RESUMEN_AUDITORIA.json"
              >
                <Folder className="w-4 h-4 shrink-0" />
                <span>4. Carpeta en PC</span>
              </button>

              <button
                type="button"
                onClick={() => handleDownloadFolderPackage(true)}
                className="px-3.5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-black text-xs shadow-xs flex items-center justify-center gap-1.5 transition-all"
                title="Descarga un archivo .ZIP que contiene la carpeta completa con INGESTA, LECTURAS, ROLLBACK y RESUMEN_AUDITORIA.json"
              >
                <Download className="w-4 h-4 shrink-0 text-cyan-400" />
                <span>5. .ZIP Carpeta</span>
              </button>
            </div>

            {folderExportFeedback && (
              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs text-cyan-900 dark:text-cyan-200 font-bold flex items-center gap-2">
                <Folder className="w-4 h-4 text-cyan-500 shrink-0" />
                <span>{folderExportFeedback}</span>
              </div>
            )}

            <div className="pt-2">
              <button
                type="button"
                disabled={isSyncingSupabase}
                onClick={handleSyncToSupabase}
                className="w-full px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:brightness-105 text-slate-950 font-black text-xs sm:text-sm shadow-xs flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                <UploadCloud className="w-4 h-4" />
                <span>
                  {isSyncingSupabase
                    ? `Sincronizando (${syncProgress?.done || 0}/${syncProgress?.total || questionsToExport.length})...`
                    : `Sincronizar ${questionsToExport.length} Preguntas a Supabase`}
                </span>
              </button>
            </div>

            {syncResult && (
              <div
                className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                  syncResult.success
                    ? 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30'
                    : 'bg-rose-500/10 text-rose-800 dark:text-rose-300 border border-rose-500/30'
                }`}
              >
                {syncResult.success ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
                <span>{syncResult.message}</span>
              </div>
            )}
          </div>

          {/* Historial de Ingestas Auditadas Guardadas */}
          <div className="space-y-3 pt-2">
            <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
              <Folder className="w-4 h-4 text-cyan-500" />
              <span>Historial de Lotes de Ingesta Guardados ({auditBatches.length})</span>
            </h3>

            {auditBatches.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Aún no has generado ningún archivo SQL. Al hacer clic en &ldquo;Descargar Script SQL&rdquo;, se guardará en este expediente.
              </p>
            ) : (
              <div className="space-y-3">
                {auditBatches.map(batch => {
                  const rollbackName = batch.rollbackSqlFileName || `ROLLBACK_${batch.sqlFileName}`;
                  return (
                    <div
                      key={batch.id}
                      className="p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-[11px] text-amber-500 font-bold flex items-center gap-1">
                            📁 {batch.folderName}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 font-bold text-[10px]">
                            {batch.targetSubjectName || 'Todas las Materias'}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 font-bold text-[10px]">
                            {batch.reviewStatus}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono text-slate-600 dark:text-slate-400 flex items-center gap-2 flex-wrap">
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold">📄 {batch.sqlFileName}</span>
                          <span>•</span>
                          <span className="text-rose-500 dark:text-rose-400 font-bold">🗑️ {rollbackName}</span>
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-2 flex-wrap">
                          <span>Creado por: <strong>{batch.creatorUser}</strong></span>
                          <span>•</span>
                          <span>Revisado: <strong>{batch.reviewerUser}</strong></span>
                          <span>•</span>
                          <span>{new Date(batch.createdAtIso).toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedAuditBatch(batch);
                            setModalActiveTab('INSERT');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold hover:border-amber-400 flex items-center gap-1"
                          title="Inspeccionar carpeta y scripts SQL"
                        >
                          <FileText className="w-3.5 h-3.5 text-amber-500" />
                          <span>Expediente</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => downloadBlob(batch.sqlContent, batch.sqlFileName)}
                          className="px-3 py-1.5 rounded-xl bg-amber-400/15 text-amber-900 dark:text-amber-300 border border-amber-400/30 text-xs font-bold hover:bg-amber-400/25 flex items-center gap-1"
                          title="Descargar script de inserción"
                        >
                          <Download className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                          <span>Inserción</span>
                        </button>

                        {batch.rollbackSqlContent && (
                          <button
                            type="button"
                            onClick={() => downloadBlob(batch.rollbackSqlContent || '', rollbackName)}
                            className="px-3 py-1.5 rounded-xl bg-rose-500/15 text-rose-900 dark:text-rose-300 border border-rose-500/30 text-xs font-bold hover:bg-rose-500/25 flex items-center gap-1"
                            title="Descargar script de rollback / eliminación"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                            <span>Rollback</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            DeepSeekIngestionService.deleteAuditBatch(batch.id);
                            setAuditBatches(DeepSeekIngestionService.getAuditBatches());
                          }}
                          className="p-1.5 rounded-xl text-slate-400 hover:text-rose-500"
                          title="Eliminar del historial"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Modal de Edición de Pregunta In Situ */}
      {editingQuestion && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-3xl p-6 max-w-2xl w-full space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <strong className="text-base font-black text-slate-900 dark:text-white">
                Editar Pregunta #{editingQuestion.originalNumber || editingQuestion.id}
              </strong>
              <button
                type="button"
                onClick={() => setEditingQuestion(null)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {/* Bloque Familia de Problemas, Jerarquía y Calibración Psicométrica */}
              <div className="p-3.5 rounded-2xl bg-purple-500/10 border border-purple-500/25 space-y-3">
                <div className="flex items-center justify-between border-b border-purple-500/20 pb-1.5 flex-wrap gap-2">
                  <div className="flex items-center gap-1.5 font-black text-purple-900 dark:text-purple-300 text-xs">
                    <span>👨‍👩‍👧</span>
                    <span className="uppercase tracking-wider">Familia Conceptual & Ejercicios Gemelos</span>
                  </div>
                  <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400">
                    Selah Admisión v7.0.0
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-purple-900 dark:text-purple-200 font-bold block mb-1">
                      ID Familia Conceptual:
                    </label>
                    <input
                      type="text"
                      value={editingQuestion.conceptFamilyId || ''}
                      placeholder="Ej: fam-cinematica-mru-01"
                      onChange={e =>
                        setEditingQuestion({ ...editingQuestion, conceptFamilyId: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-purple-900 dark:text-purple-200 font-bold block mb-1">
                      Rol en la Familia:
                    </label>
                    <div className="flex items-center gap-2 pt-1.5">
                      <label className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 font-bold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingQuestion.isPrimaryQuestion ?? (editingQuestion.variantNumber === 1 || !editingQuestion.variantNumber)}
                          onChange={e =>
                            setEditingQuestion({
                              ...editingQuestion,
                              isPrimaryQuestion: e.target.checked,
                              variantNumber: e.target.checked ? 1 : Math.max(editingQuestion.variantNumber || 2, 2)
                            })
                          }
                          className="rounded text-purple-600 focus:ring-purple-500"
                        />
                        <span>👑 Reto Principal</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="text-purple-900 dark:text-purple-200 font-bold block mb-1">
                      Variante (# en Familia):
                    </label>
                    <select
                      value={editingQuestion.variantNumber || 1}
                      onChange={e =>
                        setEditingQuestion({
                          ...editingQuestion,
                          variantNumber: Number(e.target.value),
                          isPrimaryQuestion: Number(e.target.value) === 1
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-bold"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => (
                        <option key={v} value={v}>
                          {v === 1 ? 'Variante 1 (Principal)' : `Variante ${v} (Gemelo Isomórfico)`}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs pt-2 border-t border-purple-500/20">
                  <div>
                    <label className="text-slate-600 dark:text-slate-400 font-bold block mb-1">
                      Dificultad (1..5):
                    </label>
                    <select
                      value={editingQuestion.difficultyLevel || 3}
                      onChange={e =>
                        setEditingQuestion({
                          ...editingQuestion,
                          difficultyLevel: Number(e.target.value) as 1 | 2 | 3 | 4 | 5
                        })
                      }
                      className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-bold"
                    >
                      <option value={1}>★ 1 - Básico Directo</option>
                      <option value={2}>★★ 2 - Intermedio Inicial</option>
                      <option value={3}>★★★ 3 - Estándar Admisión</option>
                      <option value={4}>★★★★ 4 - Avanzado / Trampa</option>
                      <option value={5}>★★★★★ 5 - Reto Maestro</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-slate-600 dark:text-slate-400 font-bold block mb-1">
                      Tiempo (segundos):
                    </label>
                    <input
                      type="number"
                      min={30}
                      max={300}
                      step={15}
                      value={editingQuestion.estimatedSeconds || 90}
                      onChange={e =>
                        setEditingQuestion({
                          ...editingQuestion,
                          estimatedSeconds: Number(e.target.value)
                        })
                      }
                      className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-slate-600 dark:text-slate-400 font-bold block mb-1">
                      Cita Norma / Ley:
                    </label>
                    <input
                      type="text"
                      value={editingQuestion.citationLegal || ''}
                      placeholder="Ej: Art. 251 CPE, Ley 070"
                      onChange={e =>
                        setEditingQuestion({ ...editingQuestion, citationLegal: e.target.value })
                      }
                      className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="text-slate-600 dark:text-slate-400 font-bold block mb-1">
                      Gestión Convocatoria:
                    </label>
                    <input
                      type="text"
                      value={editingQuestion.examOriginSession || ''}
                      placeholder="Ej: Admisión 2024"
                      onChange={e =>
                        setEditingQuestion({ ...editingQuestion, examOriginSession: e.target.value })
                      }
                      className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-slate-600 dark:text-slate-400 font-bold block mb-1">Enunciado (KaTeX):</label>
                <textarea
                  rows={3}
                  value={editingQuestion.questionLatex}
                  onChange={e =>
                    setEditingQuestion({ ...editingQuestion, questionLatex: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-slate-600 dark:text-slate-400 font-bold block mb-1">
                  Opciones, Respuestas y Trampas Cognitivas por Distractor:
                </label>
                <div className="space-y-2.5">
                  {editingQuestion.options.map((opt, optIdx) => (
                    <div
                      key={opt.id}
                      className={`p-3 rounded-2xl border space-y-2 transition-all ${
                        opt.isCorrect
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-950 dark:text-emerald-200'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const updatedOpts = editingQuestion.options.map((o, idx) => ({
                              ...o,
                              isCorrect: idx === optIdx,
                              cognitiveTrapType: idx === optIdx ? 'RESPUESTA_CORRECTA' : (o.cognitiveTrapType === 'RESPUESTA_CORRECTA' ? 'LECTURA_APRESURADA' : o.cognitiveTrapType)
                            }));
                            setEditingQuestion({ ...editingQuestion, options: updatedOpts });
                          }}
                          className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center shrink-0 ${
                            opt.isCorrect
                              ? 'bg-emerald-500 text-slate-950 shadow-xs'
                              : 'bg-slate-200 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white'
                          }`}
                          title="Marcar como respuesta correcta"
                        >
                          {opt.label}
                        </button>
                        <input
                          type="text"
                          value={opt.textLatex}
                          placeholder={`Texto de la opción ${opt.label}...`}
                          onChange={e => {
                            const updatedOpts = [...editingQuestion.options];
                            updatedOpts[optIdx] = { ...opt, textLatex: e.target.value };
                            setEditingQuestion({ ...editingQuestion, options: updatedOpts });
                          }}
                          className="flex-1 min-w-0 bg-transparent text-xs text-slate-900 dark:text-white focus:outline-none font-medium"
                        />
                        {opt.isCorrect && (
                          <span className="text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-full shrink-0">
                            ✓ Correcta
                          </span>
                        )}
                      </div>

                      {!opt.isCorrect && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1.5 border-t border-slate-200/60 dark:border-slate-800/60 text-[11px]">
                          <div>
                            <label className="text-[10px] font-bold text-slate-400 block mb-0.5">
                              Trampa Cognitiva:
                            </label>
                            <select
                              value={opt.cognitiveTrapType || 'LECTURA_APRESURADA'}
                              onChange={e => {
                                const updatedOpts = [...editingQuestion.options];
                                updatedOpts[optIdx] = { ...opt, cognitiveTrapType: e.target.value };
                                setEditingQuestion({ ...editingQuestion, options: updatedOpts });
                              }}
                              className="w-full px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-[10px] font-semibold"
                            >
                              {COGNITIVE_TRAP_OPTIONS.map(trap => (
                                <option key={trap} value={trap}>{trap}</option>
                              ))}
                            </select>
                          </div>
                          <div className="sm:col-span-2">
                            <label className="text-[10px] font-bold text-slate-400 block mb-0.5">
                              Explicación / Por qué es trampa:
                            </label>
                            <input
                              type="text"
                              value={opt.explanationLatex || ''}
                              placeholder="Fundamento por el cual este distractor es incorrecto..."
                              onChange={e => {
                                const updatedOpts = [...editingQuestion.options];
                                updatedOpts[optIdx] = { ...opt, explanationLatex: e.target.value };
                                setEditingQuestion({ ...editingQuestion, options: updatedOpts });
                              }}
                              className="w-full px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-[10px]"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Campos Pedagógicos Socráticos / Método Mashal */}
              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-3">
                <span className="text-[10px] uppercase font-black tracking-wider text-amber-800 dark:text-amber-300 block">
                  🏛️ Método Mashal & Campos Pedagógicos Socráticos
                </span>

                <div>
                  <label className="text-amber-900 dark:text-amber-200 font-bold block mb-1">
                    Analogía Mashal de la Vida Cotidiana:
                  </label>
                  <textarea
                    rows={2}
                    value={editingQuestion.mashalAnalogy || ''}
                    placeholder="Parábola o analogía que conecte el concepto con una situación real cotidiana..."
                    onChange={e =>
                      setEditingQuestion({ ...editingQuestion, mashalAnalogy: e.target.value })
                    }
                    className="w-full p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-600 dark:text-slate-400 font-bold block mb-1">
                      Tip de Examen (&lt; 60s):
                    </label>
                    <input
                      type="text"
                      value={editingQuestion.examTip || ''}
                      placeholder="Atajo mental o técnica de descarte..."
                      onChange={e =>
                        setEditingQuestion({ ...editingQuestion, examTip: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="text-slate-600 dark:text-slate-400 font-bold block mb-1">
                      Análisis de Trampa Cognitiva:
                    </label>
                    <input
                      type="text"
                      value={editingQuestion.trapAnalysis || ''}
                      placeholder="Identifica el sesgo o error común..."
                      onChange={e =>
                        setEditingQuestion({ ...editingQuestion, trapAnalysis: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="text-slate-600 dark:text-slate-400 font-bold block mb-1">
                      Regla de Oro Inviolable:
                    </label>
                    <input
                      type="text"
                      value={editingQuestion.goldenRule || ''}
                      placeholder="Principio en una sola línea..."
                      onChange={e =>
                        setEditingQuestion({ ...editingQuestion, goldenRule: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="text-slate-600 dark:text-slate-400 font-bold block mb-1">
                      Pista Salvavidas (Alerta 90s):
                    </label>
                    <input
                      type="text"
                      value={editingQuestion.lifelineHint || ''}
                      placeholder="Pista breve sin revelar el inciso..."
                      onChange={e =>
                        setEditingQuestion({ ...editingQuestion, lifelineHint: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-slate-600 dark:text-slate-400 font-bold block mb-1">Solución Paso a Paso:</label>
                <textarea
                  rows={2}
                  value={editingQuestion.stepByStepSolution}
                  onChange={e =>
                    setEditingQuestion({ ...editingQuestion, stepByStepSolution: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-600 dark:text-slate-400 font-bold block mb-1">
                    Página del Cuadernillo / Libro:
                  </label>
                  <input
                    type="text"
                    value={editingQuestion.pageReference || ''}
                    placeholder="Ej: 14 o Pág. 14"
                    onChange={e =>
                      setEditingQuestion({ ...editingQuestion, pageReference: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="text-slate-600 dark:text-slate-400 font-bold block mb-1">
                    Lectura Base Asociada:
                  </label>
                  <select
                    value={editingQuestion.readingContextId || ''}
                    onChange={e =>
                      setEditingQuestion({
                        ...editingQuestion,
                        readingContextId: e.target.value || undefined
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  >
                    <option value="">-- Sin lectura base asociada --</option>
                    {readingContexts.map(rc => (
                      <option key={rc.id} value={rc.id}>
                        {rc.titulo} {rc.paginaReferencia ? `(${rc.paginaReferencia})` : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-600 dark:text-slate-400 font-bold block mb-1">
                  URL de Imagen o Receta SVG (opcional):
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={editingQuestion.imageUrl || ''}
                    placeholder="https://... o svg://pitagoras?a=3+cm&b=4+cm&c=c+%3D+%3F"
                    onChange={e =>
                      setEditingQuestion({ ...editingQuestion, imageUrl: e.target.value || undefined })
                    }
                    className="flex-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-mono"
                  />
                  {editingQuestion.imageUrl && (
                    <ImageIcon className="w-5 h-5 text-cyan-500 shrink-0" />
                  )}
                </div>
                <SvgDiagramPicker
                  value={editingQuestion.imageUrl}
                  onChange={nextUrl =>
                    setEditingQuestion({ ...editingQuestion, imageUrl: nextUrl })
                  }
                />
                {editingQuestion.imageUrl && (
                  <div className="mt-2 p-2 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex justify-center">
                    <QuestionDiagramImage
                      src={editingQuestion.imageUrl}
                      alt="Vista previa del gráfico"
                      className="max-h-40 w-auto rounded-xl bg-white p-1.5 border border-slate-200 dark:border-slate-700"
                      showRecipeBadge
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-[11px]">
                <div>
                  <span className="text-slate-400 block font-bold">Materia de Origen (Documento):</span>
                  <span className="text-slate-700 dark:text-slate-300 font-mono">
                    {editingQuestion.originSubjectRawName || 'No especificada'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block font-bold">Fuente Bibliográfica:</span>
                  <span className="text-slate-700 dark:text-slate-300 font-mono truncate block">
                    {editingQuestion.originSourceReference || 'Repositorio Oficial'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setEditingQuestion(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => handleUpdateSingleQuestion(editingQuestion)}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black shadow-xs flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Guardar Cambios</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal para Generar Preguntas Nuevas por Subtema con DeepSeek */}
      {showAiGenerateModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-3xl p-6 max-w-xl w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-500" />
                <strong className="text-base font-black text-slate-900 dark:text-white">
                  Generar Preguntas Nuevas con DeepSeek (25% Balanceado)
                </strong>
              </div>
              <button
                type="button"
                onClick={() => setShowAiGenerateModal(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-600 dark:text-slate-400 font-bold block mb-1">
                  1. Seleccionar Tema:
                </label>
                <select
                  value={generateTargetTopicId}
                  onChange={e => {
                    setGenerateTargetTopicId(e.target.value);
                    const selectedT = curricularTopics.find(t => t.id === e.target.value);
                    if (selectedT?.subtopics?.length) {
                      setGenerateTargetSubtopicId(selectedT.subtopics[0].id);
                    }
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold"
                >
                  {curricularTopics.map(t => (
                    <option key={t.id} value={t.id}>
                      {t.subjectId} • {t.nombre} ({t.subtopics.length} subtemas)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-slate-600 dark:text-slate-400 font-bold block mb-1">
                  2. Seleccionar Subtema Específico:
                </label>
                <select
                  value={generateTargetSubtopicId}
                  onChange={e => setGenerateTargetSubtopicId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold"
                >
                  {curricularTopics
                    .find(t => t.id === generateTargetTopicId)
                    ?.subtopics.map(st => (
                      <option key={st.id} value={st.id}>
                        {st.codigoSubtema} • {st.nombre}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="text-slate-600 dark:text-slate-400 font-bold block mb-1">
                  3. Cantidad de Preguntas a Generar:
                </label>
                <div className="flex items-center gap-2">
                  {[3, 5, 10, 15].map(cnt => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setGenerateTargetCount(cnt)}
                      className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all ${
                        generateTargetCount === cnt
                          ? 'bg-indigo-500 text-white shadow-xs'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {cnt} preguntas
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-900 dark:text-indigo-200 text-[11px] space-y-1">
                <strong>Garantía de Calidad Psicofuncional:</strong>
                <p>
                  Las preguntas se generarán con opciones A, B, C, D rigurosamente balanceadas (25% cada clave),
                  incorporando trampa cognitiva de examen, solución paso a paso, analogía Mashal y regla de oro.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setShowAiGenerateModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleGenerateQuestionsForSubtopic}
                disabled={isGeneratingNewQuestions}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black shadow-xs flex items-center gap-1.5 disabled:opacity-50"
              >
                {isGeneratingNewQuestions ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Generando con DeepSeek...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Generar {generateTargetCount} Preguntas</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Modal de Revisión y Auditoría de Expediente SQL */}
      {selectedAuditBatch && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-3xl p-6 max-w-3xl w-full space-y-4 shadow-2xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="min-w-0">
                <span className="text-[10px] font-black uppercase text-amber-500 tracking-wider block">
                  Expediente de Auditoría
                </span>
                <strong className="text-base font-black text-slate-900 dark:text-white truncate block font-mono">
                  {selectedAuditBatch.sqlFileName}
                </strong>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAuditBatch(null)}
                className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-slate-400 block text-[10px]">Creador:</span>
                <strong className="text-slate-800 dark:text-slate-200">{selectedAuditBatch.creatorUser}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Revisor:</span>
                <strong className="text-slate-800 dark:text-slate-200">{selectedAuditBatch.reviewerUser}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Estado:</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 font-bold text-[10px]">
                  {selectedAuditBatch.reviewStatus}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Preguntas:</span>
                <strong className="text-slate-800 dark:text-slate-200">{selectedAuditBatch.counts?.questions || 0}</strong>
              </div>
            </div>

            {selectedAuditBatch.reviewNotes && (
              <div className="text-xs bg-amber-500/10 border border-amber-500/20 p-3 rounded-2xl text-amber-900 dark:text-amber-200">
                <strong className="block text-[10px] uppercase tracking-wider mb-0.5">Notas del Revisor:</strong>
                <p>{selectedAuditBatch.reviewNotes}</p>
              </div>
            )}

            {/* Pestañas para alternar entre Script de Inserción y Script de Rollback */}
            <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
              <button
                type="button"
                onClick={() => setModalActiveTab('INSERT')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  modalActiveTab === 'INSERT'
                    ? 'bg-amber-400 text-slate-950 shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>📄 Inserción:</span>
                <span className="font-mono text-[11px] truncate max-w-[200px]">{selectedAuditBatch.sqlFileName}</span>
              </button>

              <button
                type="button"
                onClick={() => setModalActiveTab('ROLLBACK')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  modalActiveTab === 'ROLLBACK'
                    ? 'bg-rose-500 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>🗑️ Rollback / Eliminación:</span>
                <span className="font-mono text-[11px] truncate max-w-[200px]">
                  {selectedAuditBatch.rollbackSqlFileName || `ROLLBACK_${selectedAuditBatch.sqlFileName}`}
                </span>
              </button>
            </div>

            <div className="flex-1 min-h-0 flex flex-col space-y-1">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                <span>
                  {modalActiveTab === 'INSERT'
                    ? 'Contenido del Script SQL de Inserción:'
                    : 'Contenido del Script SQL de Eliminación / Rollback Seguro:'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const content = modalActiveTab === 'INSERT'
                      ? selectedAuditBatch.sqlContent
                      : (selectedAuditBatch.rollbackSqlContent || '-- Sin rollback');
                    navigator.clipboard.writeText(content);
                    setCopyFeedback('¡Script copiado al portapapeles!');
                    setTimeout(() => setCopyFeedback(null), 2500);
                  }}
                  className="text-cyan-600 dark:text-cyan-400 hover:underline flex items-center gap-1 font-mono text-[11px]"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copyFeedback || 'Copiar SQL'}</span>
                </button>
              </div>
              <textarea
                readOnly
                rows={12}
                value={
                  modalActiveTab === 'INSERT'
                    ? selectedAuditBatch.sqlContent
                    : (selectedAuditBatch.rollbackSqlContent || '-- Script de Rollback no registrado previamente para este lote.')
                }
                className="w-full flex-1 p-3 rounded-xl bg-slate-950 text-emerald-400 font-mono text-[11px] border border-slate-800 focus:outline-none resize-none"
              />
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800 flex-wrap gap-2">
              <span className="text-[11px] text-slate-500 font-mono">
                Carpeta: sql_ingestas/{selectedAuditBatch.folderName}/
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => setSelectedAuditBatch(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
                >
                  Cerrar
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const content = modalActiveTab === 'INSERT'
                      ? selectedAuditBatch.sqlContent
                      : (selectedAuditBatch.rollbackSqlContent || '');
                    const filename = modalActiveTab === 'INSERT'
                      ? selectedAuditBatch.sqlFileName
                      : (selectedAuditBatch.rollbackSqlFileName || `ROLLBACK_${selectedAuditBatch.sqlFileName}`);
                    downloadBlob(content, filename);
                  }}
                  className={`px-4 py-2 rounded-xl text-slate-950 text-xs font-black shadow-xs flex items-center gap-1.5 ${
                    modalActiveTab === 'INSERT'
                      ? 'bg-amber-400 hover:bg-amber-300'
                      : 'bg-rose-500 text-white hover:bg-rose-400'
                  }`}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Descargar Archivo Activo</span>
                </button>

                {selectedAuditBatch.rollbackSqlContent && (
                  <button
                    type="button"
                    onClick={() => {
                      downloadBlob(selectedAuditBatch.sqlContent, selectedAuditBatch.sqlFileName);
                      setTimeout(() => {
                        downloadBlob(
                          selectedAuditBatch.rollbackSqlContent || '',
                          selectedAuditBatch.rollbackSqlFileName || `ROLLBACK_${selectedAuditBatch.sqlFileName}`
                        );
                      }, 400);
                    }}
                    className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black shadow-xs flex items-center gap-1.5"
                  >
                    <Folder className="w-3.5 h-3.5" />
                    <span>Descargar Ambos (Carpeta)</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Modal de Protección Anti-Duplicados de Libros (Huella SHA-256 + Modo Delta) */}
      <DuplicateBookGuardModal
        match={duplicateBookMatch}
        isHydrating={isHydratingBook}
        onContinueFromSupabase={handleContinueExistingBookFromSupabase}
        onForceReloadDelta={handleForceReloadBookDelta}
        onCancel={handleCancelDuplicateBook}
      />
    </div>
  );
};
