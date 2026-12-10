import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Building2,
  CheckCheck,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  FileCheck2,
  GraduationCap,
  Layers,
  Loader2,
  MessageSquareWarning,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  UserCheck,
  Zap
} from 'lucide-react';
import {
  AdmissionExamRecord,
  CareerProgramRecord,
  ExamSubjectWeightRecord,
  InstitutionRecord,
  SubjectRecord,
  SubtopicRecord,
  TopicRecord
} from '../../types/adminSchema';
import { QuestionCanonical } from '../../types/questions';
import { AuthenticatedUser } from '../../types/auth';
import {
  formatAuthenticatedActorLabel,
  QuestionReviewService,
  QuestionReviewStatus,
  ReadingBaseRecord
} from '../../domain/services/questionReviewService';
import { ADMIN_TOKENS } from './adminTokens';
import { resolveRootInstitutionId } from './HierarchyInstitutionPicker';
import { QuestionInspectorCard } from './QuestionInspectorCard';
import { QuestionEditorModal } from './QuestionEditorModal';
import { SubjectSqlBackupExporter } from '../../domain/services/subjectSqlBackupExporter';
import { FolderPackageExporter } from '../../domain/services/folderPackageExporter';
import { DeepSeekIngestionService } from '../../domain/services/deepseekIngestionService';
import { ReadingComprehensionHelperService } from '../../domain/services/readingComprehensionHelperService';

interface CurriculumAndQuestionsSectionProps {
  readonly subjects: ReadonlyArray<SubjectRecord>;
  readonly institutions: ReadonlyArray<InstitutionRecord>;
  readonly exams: ReadonlyArray<AdmissionExamRecord>;
  readonly examWeights: ReadonlyArray<ExamSubjectWeightRecord>;
  readonly careers: ReadonlyArray<CareerProgramRecord>;
  readonly topics: ReadonlyArray<TopicRecord>;
  readonly subtopics: ReadonlyArray<SubtopicRecord>;
  readonly readings?: ReadonlyArray<ReadingBaseRecord>;
  readonly questions: ReadonlyArray<QuestionCanonical>;
  readonly currentUser?: AuthenticatedUser | null;
  readonly onCreateTopic: (topic: TopicRecord) => Promise<void>;
  readonly onDeleteTopic: (id: string) => Promise<void>;
  readonly onCreateSubtopic: (subtopic: SubtopicRecord) => Promise<void>;
  readonly onDeleteSubtopic: (id: string) => Promise<void>;
  readonly onQuestionUpdated?: (updated: QuestionCanonical) => void;
  readonly onBulkQuestionsUpdated?: (
    ids: ReadonlyArray<string>,
    status: QuestionReviewStatus,
    reviewerName: string,
    reviewedAtIso: string
  ) => void;
  readonly onNotify?: (message: string, type?: 'success' | 'error') => void;
}

interface SubjectExamUsageItem {
  readonly exam: AdmissionExamRecord;
  readonly weight: ExamSubjectWeightRecord;
  readonly ownerInstitution?: InstitutionRecord;
  readonly linkedCareers: ReadonlyArray<{
    readonly career: CareerProgramRecord;
    readonly branch?: InstitutionRecord;
  }>;
}

interface RootInstitutionUsageGroup {
  readonly rootInstitution: InstitutionRecord;
  readonly examItems: ReadonlyArray<SubjectExamUsageItem>;
  readonly totalCareersCount: number;
}

type QuickQuestionFilter =
  | 'ALL'
  | 'BORRADOR'
  | 'REVISION'
  | 'APROBADA'
  | 'OBSOLETA'
  | 'NO_MASHAL';

const PAGE_SIZE = 12;

export const CurriculumAndQuestionsSection: React.FC<CurriculumAndQuestionsSectionProps> = ({
  subjects,
  institutions,
  exams,
  examWeights,
  careers,
  topics,
  subtopics,
  readings = [],
  questions,
  currentUser = null,
  onCreateTopic,
  onDeleteTopic,
  onCreateSubtopic,
  onDeleteSubtopic,
  onQuestionUpdated,
  onBulkQuestionsUpdated,
  onNotify
}) => {
  // Ordenar materias poniendo primero las que ya tienen preguntas en Supabase
  const sortedSubjects = useMemo(() => {
    const qCounts = new Map<string, number>();
    questions.forEach(q => qCounts.set(q.subjectCode, (qCounts.get(q.subjectCode) || 0) + 1));
    return [...subjects].sort((a, b) => {
      const diff = (qCounts.get(b.id) || 0) - (qCounts.get(a.id) || 0);
      if (diff !== 0) return diff;
      return a.nombre.localeCompare(b.nombre, 'es');
    });
  }, [subjects, questions]);

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(() => {
    const withQ = sortedSubjects.find(s => questions.some(q => q.subjectCode === s.id));
    return withQ?.id || sortedSubjects[0]?.id || 'ALL';
  });

  useEffect(() => {
    if (selectedSubjectId !== 'ALL' && questions.length > 0) {
      const hasAny = questions.some(q => q.subjectCode === selectedSubjectId);
      if (!hasAny) {
        const firstWithQ = sortedSubjects.find(s => questions.some(q => q.subjectCode === s.id));
        if (firstWithQ) setSelectedSubjectId(firstWithQ.id);
      }
    }
  }, [questions.length, sortedSubjects]);

  const authenticatedReviewerLabel = useMemo(
    () => formatAuthenticatedActorLabel(currentUser),
    [currentUser]
  );

  const [reviewerName, setReviewerName] = useState<string>(() =>
    QuestionReviewService.getSavedReviewerName(currentUser)
  );

  useEffect(() => {
    if (authenticatedReviewerLabel) {
      setReviewerName(authenticatedReviewerLabel);
      QuestionReviewService.saveReviewerName(authenticatedReviewerLabel);
    }
  }, [authenticatedReviewerLabel]);
  const [selectedTopicId, setSelectedTopicId] = useState<string>('ALL');
  const [selectedSubtopicId, setSelectedSubtopicId] = useState<string>('ALL');
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [quickFilter, setQuickFilter] = useState<QuickQuestionFilter>('ALL');
  const [viewMode, setViewMode] = useState<'COMPACT' | 'FULL'>('FULL');
  const [expandedQuestionIds, setExpandedQuestionIds] = useState<Record<string, boolean>>({});
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Estados de curaduría en vivo con Supabase
  const [mutatingQuestionId, setMutatingQuestionId] = useState<string | null>(null);
  const [editingQuestion, setEditingQuestion] = useState<QuestionCanonical | null>(null);
  const [isSavingEdit, setIsSavingEdit] = useState<boolean>(false);
  const [isBulkMutating, setIsBulkMutating] = useState<boolean>(false);

  // Paneles colapsables superiores (0 columnas verticales quitando espacio)
  const [isExportingSubjectSql, setIsExportingSubjectSql] = useState<boolean>(false);
  const [isAutoAssigningDiagrams, setIsAutoAssigningDiagrams] = useState<boolean>(false);
  const [isReEnrichingReading, setIsReEnrichingReading] = useState<boolean>(false);
  const [reEnrichReadingProgress, setReEnrichReadingProgress] = useState<{ done: number; total: number } | null>(null);
  const [showExamUsageDrawer, setShowExamUsageDrawer] = useState<boolean>(false);
  const [showTopicManagerDrawer, setShowTopicManagerDrawer] = useState<boolean>(false);
  const [newTopicName, setNewTopicName] = useState<string>('');
  const [newSubtopicName, setNewSubtopicName] = useState<string>('');

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedSubjectId, selectedTopicId, selectedSubtopicId, selectedFamilyId, searchQuery, quickFilter]);

  const instById = useMemo(() => {
    const map = new Map<string, InstitutionRecord>();
    institutions.forEach(i => map.set(i.id, i));
    return map;
  }, [institutions]);

  const selectedSubject = useMemo(
    () => subjects.find(s => s.id === selectedSubjectId) || null,
    [subjects, selectedSubjectId]
  );

  const subjectStatsMap = useMemo(() => {
    const map = new Map<string, { total: number; observed: number; draft: number }>();
    subjects.forEach(s => map.set(s.id, { total: 0, observed: 0, draft: 0 }));
    questions.forEach(q => {
      const curr = map.get(q.subjectCode) || { total: 0, observed: 0, draft: 0 };
      const st = q.status || 'BORRADOR';
      curr.total += 1;
      if (st === 'REVISION') curr.observed += 1;
      if (st === 'BORRADOR') curr.draft += 1;
      map.set(q.subjectCode, curr);
    });
    return map;
  }, [subjects, questions]);

  const scopedTopics = useMemo(
    () =>
      selectedSubjectId === 'ALL'
        ? topics
        : topics.filter(t => t.materia_id === selectedSubjectId),
    [topics, selectedSubjectId]
  );

  const activeTopicSubtopics = useMemo(() => {
    if (selectedTopicId === 'ALL') return [];
    return subtopics.filter(st => st.tema_id === selectedTopicId);
  }, [subtopics, selectedTopicId]);

  const subjectQuestions = useMemo(
    () =>
      selectedSubjectId === 'ALL'
        ? questions
        : questions.filter(q => q.subjectCode === selectedSubjectId),
    [questions, selectedSubjectId]
  );

  const auditStats = useMemo(() => {
    let approved = 0;
    let observed = 0;
    let draft = 0;
    let obsolete = 0;
    let withMashal = 0;

    subjectQuestions.forEach(q => {
      const st = q.status || 'BORRADOR';
      if (st === 'APROBADA') approved++;
      else if (st === 'REVISION') observed++;
      else if (st === 'OBSOLETA') obsolete++;
      else draft++;

      if (q.mashalAnalogy && q.mashalAnalogy.trim().length > 10) withMashal++;
    });

    const mashalPct =
      subjectQuestions.length > 0 ? Math.round((withMashal / subjectQuestions.length) * 100) : 0;

    return { approved, observed, draft, obsolete, withMashal, mashalPct };
  }, [subjectQuestions]);

  // Uso en Exámenes y Carreras
  const usageByRootGroups = useMemo<ReadonlyArray<RootInstitutionUsageGroup>>(() => {
    if (selectedSubjectId === 'ALL') return [];
    const matchingWeights = examWeights.filter(w => w.materia_id === selectedSubjectId);
    const groupsMap = new Map<string, SubjectExamUsageItem[]>();

    for (const weight of matchingWeights) {
      const exam = exams.find(e => e.id === weight.examen_id);
      if (!exam) continue;
      const ownerInstitution = instById.get(exam.institucion_id);
      const rootId =
        resolveRootInstitutionId(exam.institucion_id, institutions) || exam.institucion_id;

      const linkedCareers = careers
        .filter(c => c.examen_admision_id === exam.id)
        .map(c => ({ career: c, branch: instById.get(c.institucion_id) }))
        .sort((a, b) => a.career.nombre_carrera.localeCompare(b.career.nombre_carrera, 'es'));

      const list = groupsMap.get(rootId) || [];
      list.push({ exam, weight, ownerInstitution, linkedCareers });
      groupsMap.set(rootId, list);
    }

    const groups: RootInstitutionUsageGroup[] = [];
    groupsMap.forEach((items, rootId) => {
      const rootInst = instById.get(rootId) || {
        id: rootId,
        institucion_padre_id: null,
        tipo_institucion: 'UNIVERSIDAD',
        nombre: rootId.toUpperCase(),
        sigla: rootId.toUpperCase(),
        departamento: 'NACIONAL',
        ciudad_o_municipio: '',
        logo_url: '',
        activo: true
      };
      groups.push({
        rootInstitution: rootInst,
        examItems: [...items].sort((a, b) =>
          a.exam.nombre_examen.localeCompare(b.exam.nombre_examen, 'es')
        ),
        totalCareersCount: items.reduce((sum, item) => sum + item.linkedCareers.length, 0)
      });
    });

    return groups;
  }, [selectedSubjectId, examWeights, exams, careers, institutions, instById]);

  const totalExamsCount = useMemo(
    () => usageByRootGroups.reduce((sum, g) => sum + g.examItems.length, 0),
    [usageByRootGroups]
  );

  const availableFamilies = useMemo(() => {
    const counts = new Map<string, number>();
    subjectQuestions.forEach(item => {
      if (selectedTopicId !== 'ALL' && item.topicId !== selectedTopicId) return;
      if (item.conceptFamilyId) {
        counts.set(item.conceptFamilyId, (counts.get(item.conceptFamilyId) || 0) + 1);
      }
    });
    return Array.from(counts.entries())
      .map(([id, count]) => ({ id, count }))
      .sort((a, b) => a.id.localeCompare(b.id));
  }, [subjectQuestions, selectedTopicId]);

  const allSubjectFamilyIds = useMemo(() => {
    const set = new Set<string>();
    subjectQuestions.forEach(q => {
      if (q.conceptFamilyId) set.add(q.conceptFamilyId);
    });
    return Array.from(set).sort();
  }, [subjectQuestions]);

  // Preguntas filtradas finales
  const visibleQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return subjectQuestions.filter(item => {
      if (selectedTopicId !== 'ALL' && item.topicId !== selectedTopicId) return false;
      if (selectedSubtopicId !== 'ALL' && item.subtopicId !== selectedSubtopicId) return false;
      if (selectedFamilyId !== 'ALL' && (item.conceptFamilyId || '') !== selectedFamilyId) {
        return false;
      }

      const st = item.status || 'BORRADOR';
      const hasMashal = Boolean(item.mashalAnalogy && item.mashalAnalogy.trim().length > 10);

      if (quickFilter === 'BORRADOR' && st !== 'BORRADOR') return false;
      if (quickFilter === 'REVISION' && st !== 'REVISION') return false;
      if (quickFilter === 'APROBADA' && st !== 'APROBADA') return false;
      if (quickFilter === 'OBSOLETA' && st !== 'OBSOLETA') return false;
      if (quickFilter === 'NO_MASHAL' && hasMashal) return false;

      if (!q) return true;
      return (
        item.questionLatex.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        (item.topic || '').toLowerCase().includes(q) ||
        (item.subtopic || '').toLowerCase().includes(q) ||
        (item.conceptFamilyId || '').toLowerCase().includes(q) ||
        (item.readingTitle || '').toLowerCase().includes(q) ||
        (item.readingContentMarkdown || '').toLowerCase().includes(q) ||
        (item.mashalAnalogy || '').toLowerCase().includes(q) ||
        (item.trapAnalysis || '').toLowerCase().includes(q) ||
        (item.auditNotes || '').toLowerCase().includes(q)
      );
    });
  }, [subjectQuestions, selectedTopicId, selectedSubtopicId, selectedFamilyId, quickFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(visibleQuestions.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedQuestions = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return visibleQuestions.slice(start, start + PAGE_SIZE);
  }, [visibleQuestions, safePage]);

  // Handlers de Curaduría en Vivo (Directo a Supabase)
  const handleQuickDecision = async (
    question: QuestionCanonical,
    status: QuestionReviewStatus,
    auditNotes?: string
  ) => {
    setMutatingQuestionId(question.id);
    try {
      const res = await QuestionReviewService.updateReviewDecision({
        question,
        status,
        reviewerName,
        auditNotes
      });
      if (res.success) {
        onQuestionUpdated?.(res.updated);
        const label =
          status === 'APROBADA'
            ? 'aprobada'
            : status === 'REVISION'
            ? 'observada (en revisión)'
            : status === 'OBSOLETA'
            ? 'marcada como obsoleta'
            : 'pasada a pendiente (borrador)';
        onNotify?.(`✓ ${question.id} ${label} y registrada en Supabase por ${reviewerName}.`, 'success');
      } else {
        onNotify?.(res.error || 'No se pudo actualizar en Supabase.', 'error');
      }
    } finally {
      setMutatingQuestionId(null);
    }
  };

  const handleSaveFullCorrection = async (params: {
    question: QuestionCanonical;
    status: QuestionReviewStatus;
    reviewerName: string;
    auditNotes: string;
  }) => {
    setIsSavingEdit(true);
    try {
      setReviewerName(params.reviewerName);
      const res = await QuestionReviewService.saveFullQuestionCorrection(params);
      if (res.success) {
        onQuestionUpdated?.(res.updated);
        setEditingQuestion(null);
        onNotify?.(
          `✓ Corrección completa de ${params.question.id} guardada en Supabase (${params.status}).`,
          'success'
        );
      } else {
        onNotify?.(res.error || 'Error guardando la corrección en Supabase.', 'error');
      }
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleBulkStatusChange = async (targetStatus: QuestionReviewStatus) => {
    const targets = visibleQuestions.filter(q => (q.status || 'BORRADOR') !== targetStatus);
    if (targets.length === 0) return;

    setIsBulkMutating(true);
    try {
      const ids = targets.map(q => q.id);
      const res = await QuestionReviewService.bulkSetQuestionsStatus({
        questionIds: ids,
        status: targetStatus,
        reviewerName
      });
      if (res.success) {
        onBulkQuestionsUpdated?.(ids, targetStatus, reviewerName, res.reviewedAtIso);
        onNotify?.(
          `✓ ${res.count} preguntas actualizadas a ${targetStatus} en Supabase por ${reviewerName}.`,
          'success'
        );
      } else {
        onNotify?.(res.error || 'Error actualizando en lote en Supabase.', 'error');
      }
    } finally {
      setIsBulkMutating(false);
    }
  };

  const handleQuickAddTopic = async () => {
    if (!newTopicName.trim() || selectedSubjectId === 'ALL') return;
    const slug = `${selectedSubjectId}-t-${newTopicName
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 28)}`;
    await onCreateTopic({
      id: slug,
      materia_id: selectedSubjectId,
      nombre: newTopicName.trim(),
      codigo_tema: `T-${String(scopedTopics.length + 1).padStart(2, '0')}`,
      orden: scopedTopics.length + 1,
      activo: true
    });
    setNewTopicName('');
  };

  const handleQuickAddSubtopic = async () => {
    if (!newSubtopicName.trim() || selectedTopicId === 'ALL') return;
    const slug = `${selectedTopicId}-st-${newSubtopicName
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 28)}`;
    await onCreateSubtopic({
      id: slug,
      tema_id: selectedTopicId,
      nombre: newSubtopicName.trim(),
      codigo_subtema: `ST-${String(activeTopicSubtopics.length + 1).padStart(2, '0')}`,
      orden: activeTopicSubtopics.length + 1,
      activo: true
    });
    setNewSubtopicName('');
  };

  const isQuestionExpanded = (id: string) => {
    if (expandedQuestionIds[id] !== undefined) return Boolean(expandedQuestionIds[id]);
    return viewMode === 'FULL';
  };

  return (
    <div className="space-y-4">
      {/* =================================================================== */}
      {/* PANEL SUPERIOR COMPACTO: 1) MATERIA -> 2) TEMA HORIZONTAL -> KPIS   */}
      {/* (100% ANCHO LIBRE PARA REVISAR PREGUNTAS, LECTURAS Y MASHAL)        */}
      {/* =================================================================== */}
      <div className={`${ADMIN_TOKENS.cardElevated} p-4 sm:p-5 space-y-3.5`}>
        {/* Fila 1: Título + Revisor Activo */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 border-b border-slate-800 pb-3">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400 block">
              Curaduría Directa en Supabase • Cambios Registrados en Vivo
            </span>
            <h3 className="text-sm sm:text-base font-black text-white">
              1. Elige Materia → 2. Filtra Tema → 3. Revisa Lectura, Observa, Corrige o Aprueba
            </h3>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
              <UserCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span className="text-slate-400 font-bold shrink-0">Revisor:</span>
              {authenticatedReviewerLabel ? (
                <span
                  className="text-emerald-300 font-bold truncate max-w-[230px]"
                  title="Identidad verificada por tu inicio de sesión (Correo / Google)"
                >
                  {reviewerName}
                </span>
              ) : (
                <input
                  type="text"
                  value={reviewerName}
                  onChange={e => {
                    setReviewerName(e.target.value);
                    QuestionReviewService.saveReviewerName(e.target.value);
                  }}
                  placeholder="Tu nombre..."
                  className="bg-transparent text-white font-bold focus:outline-none w-44 sm:w-52"
                />
              )}
            </div>

            {selectedSubject && (
              <>
                {ReadingComprehensionHelperService.isReadingSubjectOrContext({
                  subjectId: selectedSubject.id,
                  subjectName: selectedSubject.nombre
                }) &&
                  subjectQuestions.length > 0 && (
                    <button
                      type="button"
                      disabled={isReEnrichingReading}
                      onClick={async () => {
                        const targetQuestions =
                          visibleQuestions.length > 0 ? visibleQuestions : subjectQuestions;
                        const confirmed = window.confirm(
                          `¿Re-generar con DeepSeek la Solución Paso a Paso, Tip de Examen único, Regla de Oro y Analogía Mashal con enfoque 100% de Comprensión Lectora para ${targetQuestions.length} pregunta(s) visible(s) y guardarlas en Supabase?`
                        );
                        if (!confirmed) return;

                        setIsReEnrichingReading(true);
                        setReEnrichReadingProgress({ done: 0, total: targetQuestions.length });
                        try {
                          const byId = new Map(targetQuestions.map(q => [q.id, q]));
                          const res = await DeepSeekIngestionService.reEnrichReadingQuestionsInSupabase({
                            questions: targetQuestions,
                            onProgress: (done, total) => setReEnrichReadingProgress({ done, total }),
                            onItemUpdated: item => {
                              const orig = byId.get(item.id);
                              if (!orig || !onQuestionUpdated) return;
                              onQuestionUpdated({
                                ...orig,
                                trapAnalysis: item.trapAnalysis,
                                stepByStepSolution: item.stepByStepSolution,
                                examTip: item.examTip,
                                mashalAnalogy: item.mashalAnalogy,
                                goldenRule: item.goldenRule,
                                lifelineHint: item.lifelineHint,
                                options: orig.options.map(o => {
                                  const aiOpt = item.options.find(x => x.id === o.id || x.label === o.label);
                                  if (!aiOpt) return o;
                                  return {
                                    ...o,
                                    cognitiveTrapType: aiOpt.cognitiveTrapType as any,
                                    explanationLatex: aiOpt.explanationLatex
                                  };
                                })
                              });
                            }
                          });

                          if (res.errors.length > 0 && res.updatedCount === 0) {
                            onNotify?.(res.errors[0], 'error');
                          } else {
                            onNotify?.(
                              `Guía Lectora corregida en Supabase: ${res.updatedCount}/${targetQuestions.length} preguntas actualizadas (~$${res.totalCostUsd.toFixed(4)} USD).`,
                              res.errors.length > 0 ? 'error' : 'success'
                            );
                          }
                        } finally {
                          setIsReEnrichingReading(false);
                          setReEnrichReadingProgress(null);
                        }
                      }}
                      className="px-3 py-1.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 disabled:opacity-50 border border-indigo-500/40 text-xs font-black text-indigo-200 flex items-center gap-1.5 shrink-0 transition-colors"
                      title="Re-enriquece con DeepSeek las preguntas visibles de Comprensión Lectora usando evidencia textual, tip único y regla lectora, guardando directo en Supabase"
                    >
                      {isReEnrichingReading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isReEnrichingReading && reEnrichReadingProgress
                          ? `Corrigiendo (${reEnrichReadingProgress.done}/${reEnrichReadingProgress.total})...`
                          : `Corregir Guía Lectora IA (${visibleQuestions.length || subjectQuestions.length})`}
                      </span>
                    </button>
                  )}

                {!ReadingComprehensionHelperService.isReadingSubjectOrContext({
                  subjectId: selectedSubject.id,
                  subjectName: selectedSubject.nombre
                }) &&
                  subjectQuestions.length > 0 && (
                    <button
                      type="button"
                      disabled={isAutoAssigningDiagrams}
                      onClick={async () => {
                        const targetQuestions =
                          visibleQuestions.length > 0 ? visibleQuestions : subjectQuestions;
                        setIsAutoAssigningDiagrams(true);
                        try {
                          const byId = new Map(targetQuestions.map(q => [q.id, q]));
                          const res = await QuestionReviewService.autoAssignSvgDiagramsInSupabase(
                            targetQuestions
                          );
                          if (res.error) {
                            onNotify?.(res.error, 'error');
                            return;
                          }
                          res.updated.forEach(item => {
                            const orig = byId.get(item.id);
                            if (orig && onQuestionUpdated) {
                              onQuestionUpdated({ ...orig, diagramImageUrl: item.imageUrl });
                            }
                          });
                          onNotify?.(
                            res.updated.length > 0
                              ? `Gráficas SVG asignadas y guardadas en Supabase: ${res.updated.length} nuevas gráficas (de ${res.scannedWithoutDiagram} preguntas sin imagen, $0 tokens).`
                              : `Escaneo completado ($0 tokens): las ${res.scannedWithoutDiagram} preguntas sin imagen no requerían diagrama automático o ya estaban completas.`,
                            'success'
                          );
                        } finally {
                          setIsAutoAssigningDiagrams(false);
                        }
                      }}
                      className="px-3 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 disabled:opacity-50 border border-cyan-500/40 text-xs font-black text-cyan-200 flex items-center gap-1.5 shrink-0 transition-colors"
                      title="Detecta y guarda automáticamente gráficas vectoriales svg:// ($0 tokens) para las preguntas visibles sin imagen de esta materia"
                    >
                      {isAutoAssigningDiagrams ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Zap className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isAutoAssigningDiagrams ? 'Asignando SVG...' : 'Auto-asignar Gráficas SVG'}
                      </span>
                    </button>
                  )}

                <button
                  type="button"
                  disabled={isExportingSubjectSql}
                  onClick={async () => {
                    setIsExportingSubjectSql(true);
                    try {
                      const pkg = await SubjectSqlBackupExporter.buildSplitCorrectedSubjectSqlPackageFromSupabase(
                        {
                          subject: selectedSubject,
                          topics,
                          subtopics,
                          readings,
                          questions: subjectQuestions,
                          reviewerName
                        },
                        35
                      );
                      if (pkg.isSplit) {
                        await FolderPackageExporter.exportToRealFolderOrZip({
                          folderName: pkg.folderName,
                          preferZipOnly: true,
                          files: pkg.files
                        });
                        const sqlPartsCount = pkg.files.filter(f => f.name.endsWith('.sql')).length;
                        onNotify?.(
                          `Respaldo SQL completo en ${sqlPartsCount} partes (.zip): ${pkg.folderName}.zip (${pkg.counts.questions} preg., ${pkg.counts.options} opc., ${pkg.counts.readings} lecturas, ${pkg.counts.challenges} retos, ${pkg.counts.tutorFaqs} FAQs).`,
                          'success'
                        );
                      } else {
                        SubjectSqlBackupExporter.downloadSqlFile(pkg.singleFile.name, pkg.singleFile.content);
                        onNotify?.(
                          `SQL completo (9 capas) descargado: ${pkg.singleFile.name} (${pkg.counts.questions} preg., ${pkg.counts.readings} lecturas, ${pkg.counts.books} libros, ${pkg.counts.challenges} retos, ${pkg.counts.tutorFaqs} FAQs Isa).`,
                          'success'
                        );
                      }
                    } finally {
                      setIsExportingSubjectSql(false);
                    }
                  }}
                  className="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 disabled:opacity-50 border border-emerald-500/40 text-xs font-black text-emerald-300 flex items-center gap-1.5 shrink-0 transition-colors"
                  title="Descargar respaldo SQL completo de las 9 capas de esta materia (temas, subtemas, libros, lecturas, preguntas, opciones, Retos Mashal y FAQs de Isa)"
                >
                  {isExportingSubjectSql ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Download className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {isExportingSubjectSql
                      ? 'Generando SQL 9 capas...'
                      : `Descargar SQL Completo (${subjectQuestions.length})`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowExamUsageDrawer(prev => !prev)}
                  className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 text-xs font-bold text-slate-300 flex items-center gap-1.5 shrink-0"
                >
                  <Building2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Exámenes ({totalExamsCount})</span>
                  {showExamUsageDrawer ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Fila 2: Selector Horizontal de Materias */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 shrink-0">
            Materia:
          </span>
          {sortedSubjects.map(s => {
            const stats = subjectStatsMap.get(s.id) || { total: 0, observed: 0, draft: 0 };
            const isActive = selectedSubjectId === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSelectedSubjectId(s.id);
                  setSelectedTopicId('ALL');
                  setSelectedSubtopicId('ALL');
                  setSelectedFamilyId('ALL');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 font-black shadow-xs'
                    : stats.total > 0
                    ? 'bg-slate-950/90 border border-slate-700 text-slate-100 hover:border-cyan-500/50'
                    : 'bg-slate-950/50 border border-slate-800/80 text-slate-500 hover:text-slate-300'
                }`}
              >
                <span className="truncate max-w-[190px]">{s.nombre}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-black ${
                    isActive ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-cyan-300'
                  }`}
                >
                  {stats.total}
                </span>
                {stats.observed > 0 && (
                  <span className="px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[10px] font-black">
                    {stats.observed} obs
                  </span>
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setSelectedSubjectId('ALL');
              setSelectedTopicId('ALL');
              setSelectedSubtopicId('ALL');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-1.5 ${
              selectedSubjectId === 'ALL'
                ? 'bg-slate-200 text-slate-950 font-black'
                : 'bg-slate-950/60 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <span>Todas ({questions.length})</span>
          </button>
        </div>

        {/* Fila 3: BARRA HORIZONTAL DE TEMAS (En lugar de columna vertical — 0 espacio desperdiciado!) */}
        <div className="pt-2 border-t border-slate-800/70 space-y-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin flex-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 shrink-0 mr-1 flex items-center gap-1">
                <Layers className="w-3 h-3 text-cyan-400" />
                <span>Temas ({scopedTopics.length}):</span>
              </span>

              <button
                type="button"
                onClick={() => {
                  setSelectedTopicId('ALL');
                  setSelectedSubtopicId('ALL');
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 transition-all ${
                  selectedTopicId === 'ALL'
                    ? 'bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 font-black'
                    : 'bg-slate-950/80 border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                Todos ({subjectQuestions.length})
              </button>

              {scopedTopics.map(topic => {
                const tCount = subjectQuestions.filter(q => q.topicId === topic.id).length;
                const tObs = subjectQuestions.filter(
                  q => q.topicId === topic.id && q.status === 'REVISION'
                ).length;
                const isActive = selectedTopicId === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => {
                      setSelectedTopicId(topic.id);
                      setSelectedSubtopicId('ALL');
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 transition-all flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-cyan-500/20 border border-cyan-400 text-cyan-200 font-black'
                        : 'bg-slate-950/80 border border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    <span className="truncate max-w-[190px]">{topic.nombre}</span>
                    <span className="text-[10px] text-cyan-400 font-black">{tCount}</span>
                    {tObs > 0 && (
                      <span className="text-[9.5px] text-amber-400 font-black">• {tObs} obs</span>
                    )}
                  </button>
                );
              })}
            </div>

            {selectedSubjectId !== 'ALL' && (
              <button
                type="button"
                onClick={() => setShowTopicManagerDrawer(prev => !prev)}
                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 text-[11px] font-bold flex items-center gap-1 shrink-0"
              >
                <Plus className="w-3 h-3" />
                <span>{showTopicManagerDrawer ? 'Cerrar Temario' : 'Gestionar Temas'}</span>
              </button>
            )}
          </div>

          {/* Subtemas horizontales (solo si se eligió un tema con subtemas) */}
          {selectedTopicId !== 'ALL' && activeTopicSubtopics.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pl-2">
              <span className="text-[10px] font-bold text-slate-500 shrink-0">Subtemas:</span>
              <button
                type="button"
                onClick={() => setSelectedSubtopicId('ALL')}
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${
                  selectedSubtopicId === 'ALL'
                    ? 'bg-teal-500/20 text-teal-200 border border-teal-500/40'
                    : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                Todos
              </button>
              {activeTopicSubtopics.map(st => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() =>
                    setSelectedSubtopicId(selectedSubtopicId === st.id ? 'ALL' : st.id)
                  }
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 inline-flex items-center gap-1 ${
                    selectedSubtopicId === st.id
                      ? 'bg-teal-500/20 text-teal-200 border border-teal-500/40'
                      : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span>↳ {st.nombre}</span>
                  {st.dato_flashcard_frente && <Zap className="w-2.5 h-2.5 text-amber-400" />}
                </button>
              ))}
            </div>
          )}

          {/* Cajón Colapsable para Crear/Eliminar Temas y Subtemas */}
          {showTopicManagerDrawer && selectedSubjectId !== 'ALL' && (
            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs animate-fadeIn">
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase text-cyan-400 block">
                  Crear Nuevo Tema en {selectedSubject?.nombre}
                </span>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newTopicName}
                    onChange={e => setNewTopicName(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleQuickAddTopic()}
                    placeholder="Nombre del tema..."
                    className={`${ADMIN_TOKENS.inputField} text-xs flex-1`}
                  />
                  <button
                    type="button"
                    onClick={handleQuickAddTopic}
                    className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 font-black shrink-0"
                  >
                    + Crear
                  </button>
                </div>
                {selectedTopicId !== 'ALL' && (
                  <button
                    type="button"
                    onClick={async () => {
                      await onDeleteTopic(selectedTopicId);
                      setSelectedTopicId('ALL');
                    }}
                    className="text-[11px] text-rose-400 hover:underline inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Eliminar tema seleccionado</span>
                  </button>
                )}
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase text-teal-400 block">
                  {selectedTopicId === 'ALL'
                    ? 'Selecciona un tema arriba para agregarle subtemas'
                    : 'Agregar Subtema al tema seleccionado'}
                </span>
                <div className="flex gap-2">
                  <input
                    type="text"
                    disabled={selectedTopicId === 'ALL'}
                    value={newSubtopicName}
                    onChange={e => setNewSubtopicName(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleQuickAddSubtopic()}
                    placeholder="Nombre del subtema..."
                    className={`${ADMIN_TOKENS.inputField} text-xs flex-1 disabled:opacity-40`}
                  />
                  <button
                    type="button"
                    disabled={selectedTopicId === 'ALL'}
                    onClick={handleQuickAddSubtopic}
                    className="px-3 py-1.5 rounded-xl bg-teal-400 disabled:opacity-40 text-slate-950 font-black shrink-0"
                  >
                    + Subtema
                  </button>
                </div>
                {selectedSubtopicId !== 'ALL' && (
                  <button
                    type="button"
                    onClick={async () => {
                      await onDeleteSubtopic(selectedSubtopicId);
                      setSelectedSubtopicId('ALL');
                    }}
                    className="text-[11px] text-rose-400 hover:underline inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Eliminar subtema seleccionado</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Fila 4: 4 KPIs de Curaduría (clicables) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <button
            type="button"
            onClick={() => setQuickFilter(quickFilter === 'BORRADOR' ? 'ALL' : 'BORRADOR')}
            className={`p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${
              quickFilter === 'BORRADOR'
                ? 'bg-cyan-500/15 border-cyan-400'
                : 'bg-slate-950/80 border-slate-800/90 hover:border-slate-700'
            }`}
          >
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-500 block">
                Pendientes (Borrador)
              </span>
              <strong className="text-lg font-black text-slate-100">{auditStats.draft}</strong>
            </div>
            <Layers className="w-5 h-5 text-slate-400" />
          </button>

          <button
            type="button"
            onClick={() => setQuickFilter(quickFilter === 'REVISION' ? 'ALL' : 'REVISION')}
            className={`p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${
              quickFilter === 'REVISION'
                ? 'bg-amber-500/15 border-amber-400'
                : 'bg-slate-950/80 border-slate-800/90 hover:border-amber-500/40'
            }`}
          >
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-500 block">
                Por Revisar (Revisión)
              </span>
              <strong className="text-lg font-black text-amber-400">{auditStats.observed}</strong>
            </div>
            <MessageSquareWarning className="w-5 h-5 text-amber-400/70" />
          </button>

          <button
            type="button"
            onClick={() => setQuickFilter(quickFilter === 'APROBADA' ? 'ALL' : 'APROBADA')}
            className={`p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${
              quickFilter === 'APROBADA'
                ? 'bg-emerald-500/15 border-emerald-400'
                : 'bg-slate-950/80 border-slate-800/90 hover:border-emerald-500/40'
            }`}
          >
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-500 block">Aprobadas</span>
              <strong className="text-lg font-black text-emerald-400">{auditStats.approved}</strong>
            </div>
            <CheckCircle2 className="w-5 h-5 text-emerald-500/70" />
          </button>

          <button
            type="button"
            onClick={() => setQuickFilter(quickFilter === 'NO_MASHAL' ? 'ALL' : 'NO_MASHAL')}
            className={`p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${
              quickFilter === 'NO_MASHAL'
                ? 'bg-indigo-500/15 border-indigo-400'
                : 'bg-slate-950/80 border-slate-800/90 hover:border-amber-500/40'
            }`}
          >
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-500 block">Con Mashal</span>
              <div className="flex items-baseline gap-1.5">
                <strong className="text-lg font-black text-cyan-400">
                  {auditStats.mashalPct}%
                </strong>
                <span className="text-[10px] text-slate-500">
                  ({auditStats.withMashal}/{subjectQuestions.length})
                </span>
              </div>
            </div>
            <Sparkles className="w-5 h-5 text-amber-400/70" />
          </button>
        </div>

        {/* Panel Colapsable de Exámenes y Carreras */}
        {selectedSubject && showExamUsageDrawer && (
          <div className="pt-3 border-t border-slate-800 space-y-2.5 animate-fadeIn">
            {usageByRootGroups.length === 0 ? (
              <p className="text-xs text-slate-500 italic">
                Esta materia aún no está vinculada a exámenes oficiales en el Paso 3.
              </p>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 max-h-60 overflow-y-auto pr-1">
                {usageByRootGroups.map(group => (
                  <div
                    key={group.rootInstitution.id}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between border-b border-slate-800/80 pb-1.5">
                      <strong className="text-cyan-300 truncate">
                        {group.rootInstitution.sigla} — {group.rootInstitution.nombre}
                      </strong>
                      <span className="text-[10px] text-slate-500 shrink-0">
                        {group.examItems.length} examen(es)
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {group.examItems.map(({ exam, weight, linkedCareers }) => (
                        <div key={exam.id} className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-slate-200 font-semibold flex items-center gap-1.5 truncate">
                              <FileCheck2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                              <span className="truncate">{exam.nombre_examen}</span>
                            </span>
                            <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 font-black text-[10px] shrink-0">
                              {weight.ponderacion_porcentaje}%
                            </span>
                          </div>
                          {linkedCareers.length > 0 && (
                            <div className="flex flex-wrap gap-1 pl-5">
                              <GraduationCap className="w-3 h-3 text-emerald-400 mt-0.5 shrink-0" />
                              {linkedCareers.slice(0, 4).map(({ career }) => (
                                <span
                                  key={career.id}
                                  className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-400 truncate max-w-[180px]"
                                >
                                  {career.nombre_carrera}
                                </span>
                              ))}
                              {linkedCareers.length > 4 && (
                                <span className="text-[10px] text-teal-400 font-bold">
                                  +{linkedCareers.length - 4} más
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* =================================================================== */}
      {/* ZONA PRINCIPAL FULL-WIDTH: BÚSQUEDA + ACCIONES EN LOTE + PREGUNTAS  */}
      {/* =================================================================== */}
      <section className="space-y-3.5">
        <div className={`${ADMIN_TOKENS.cardSurface} p-4 space-y-3`}>
          <div className="flex flex-col sm:flex-row items-center gap-2.5">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Buscar por texto de lectura, enunciado, ID, familia, observación, Mashal o trampa..."
                className={`${ADMIN_TOKENS.inputField} pl-9 text-xs`}
              />
            </div>

            {availableFamilies.length > 0 && (
              <select
                value={selectedFamilyId}
                onChange={e => setSelectedFamilyId(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-indigo-300 text-xs font-bold shrink-0 max-w-[240px]"
                title="Filtrar por familia de concepto (familia_concepto_id)"
              >
                <option value="ALL">Todas las familias ({availableFamilies.length})</option>
                {availableFamilies.map(fam => (
                  <option key={fam.id} value={fam.id}>
                    {fam.id} ({fam.count})
                  </option>
                ))}
              </select>
            )}

            <div className="flex items-center p-1 rounded-xl bg-slate-950 border border-slate-800 shrink-0 text-[11px]">
              <button
                type="button"
                onClick={() => {
                  setViewMode('COMPACT');
                  setExpandedQuestionIds({});
                }}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  viewMode === 'COMPACT'
                    ? 'bg-cyan-500 text-slate-950 font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Lista Rápida
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode('FULL');
                  setExpandedQuestionIds({});
                }}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  viewMode === 'FULL'
                    ? 'bg-amber-400 text-slate-950 font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Vista Estudiante (Completa)
              </button>
            </div>
          </div>

          {/* Filtros de Estado + Acciones Directas en Lote a Supabase */}
          <div className="flex items-center justify-between gap-2 flex-wrap text-[11px]">
            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { id: 'ALL', label: `Todas (${subjectQuestions.length})` },
                { id: 'BORRADOR', label: `📝 Pendientes (${auditStats.draft})` },
                { id: 'REVISION', label: `🟠 Por Revisar (${auditStats.observed})` },
                { id: 'APROBADA', label: `✅ Aprobadas (${auditStats.approved})` },
                { id: 'OBSOLETA', label: `🚫 Obsoletas (${auditStats.obsolete})` },
                { id: 'NO_MASHAL', label: 'Sin Mashal' }
              ].map(f => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setQuickFilter(f.id as QuickQuestionFilter)}
                  className={`px-2.5 py-1 rounded-lg font-bold border transition-all ${
                    quickFilter === f.id
                      ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
                      : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {visibleQuestions.length > 0 && (
              <div className="flex items-center gap-1.5 flex-wrap shrink-0">
                <button
                  type="button"
                  disabled={isBulkMutating}
                  onClick={() => handleBulkStatusChange('BORRADOR')}
                  className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold flex items-center gap-1.5"
                  title="Pasa las preguntas visibles a Pendiente (Borrador) en Supabase para revisarlas una por una"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                  <span>Pasar a Pendiente</span>
                </button>

                <button
                  type="button"
                  disabled={isBulkMutating}
                  onClick={() => handleBulkStatusChange('APROBADA')}
                  className="px-3 py-1 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 font-black flex items-center gap-1.5"
                >
                  {isBulkMutating ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <CheckCheck className="w-3.5 h-3.5" />
                  )}
                  <span>Aprobar visibles ({visibleQuestions.length})</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Lista Full-Width de Tarjetas con Texto Base + Opciones + Mashal + Cambio Directo */}
        {paginatedQuestions.length === 0 ? (
          <div className={`${ADMIN_TOKENS.cardSurface} py-14 px-6 text-center space-y-2`}>
            <BookOpen className="w-8 h-8 text-slate-600 mx-auto" />
            <p className="text-sm font-bold text-slate-300">
              No hay reactivos para los filtros actuales
            </p>
            <p className="text-xs text-slate-500">
              Elige otra materia o tema arriba, o cambia el filtro de estado.
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {paginatedQuestions.map(q => {
              const originInst = instById.get(q.institutionId);
              const instLabel = originInst ? originInst.sigla || originInst.nombre : undefined;
              const expanded = isQuestionExpanded(q.id);

              return (
                <QuestionInspectorCard
                  key={q.id}
                  question={q}
                  institutionLabel={instLabel}
                  isExpanded={expanded}
                  isMutating={mutatingQuestionId === q.id}
                  onToggleExpand={() =>
                    setExpandedQuestionIds(prev => ({
                      ...prev,
                      [q.id]: !expanded
                    }))
                  }
                  onQuickDecision={handleQuickDecision}
                  onOpenEditor={target => setEditingQuestion(target)}
                  onReadingSaved={savedReading => {
                    questions.forEach(item => {
                      if (item.readingId === savedReading.id) {
                        onQuestionUpdated?.({
                          ...item,
                          readingTitle: savedReading.titulo,
                          readingContentMarkdown: savedReading.contenido_markdown,
                          readingSource: savedReading.autor_o_fuente || undefined,
                          readingPage: savedReading.pagina_referencia || undefined
                        });
                      }
                    });
                    onNotify?.(
                      `Lectura "${savedReading.titulo}" actualizada en Supabase y sincronizada en sus preguntas vinculadas.`,
                      'success'
                    );
                  }}
                />
              );
            })}
          </div>
        )}

        {/* Paginación */}
        {totalPages > 1 && (
          <div
            className={`${ADMIN_TOKENS.cardSurface} px-4 py-3 flex items-center justify-between gap-3 text-xs`}
          >
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 disabled:opacity-40 text-slate-200 font-bold flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            <span className="text-slate-400 font-semibold">
              Página <strong className="text-white">{safePage}</strong> de{' '}
              <strong className="text-cyan-400">{totalPages}</strong> ({visibleQuestions.length} reactivos)
            </span>

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 disabled:opacity-40 text-slate-200 font-bold flex items-center gap-1"
            >
              <span>Siguiente</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>

      {/* Modal Completo de Corrección (con Familia + Texto Base Editable + Enunciado + Opciones + Mashal) */}
      {editingQuestion && (
        <QuestionEditorModal
          question={editingQuestion}
          topics={topics}
          subtopics={subtopics}
          institutions={institutions}
          exams={exams}
          readings={readings}
          existingFamilies={allSubjectFamilyIds}
          defaultReviewerName={reviewerName}
          isSaving={isSavingEdit}
          onClose={() => setEditingQuestion(null)}
          onSave={handleSaveFullCorrection}
        />
      )}
    </div>
  );
};
