import React, { useState } from 'react';
import {
  AlertTriangle,
  Ban,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Crown,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  Image as ImageIcon,
  Lightbulb,
  LifeBuoy,
  Loader2,
  MessageCircle,
  MessageSquareWarning,
  RotateCcw,
  Scale,
  Sparkles,
  Trophy,
  UserCheck
} from 'lucide-react';
import { QuestionCanonical } from '../../types/questions';
import {
  isPlaceholderReadingText,
  QuestionReviewService,
  QuestionReviewStatus,
  ReadingBaseRecord
} from '../../domain/services/questionReviewService';
import { MathRenderer } from '../socratic/MathRenderer';
import { ReadingMarkdownContent } from '../exam/ReadingPassageBox';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import { PredefinedTutorPanel } from '../challenges/PredefinedTutorPanel';
import { StudyChallenge } from '../../types/challenges';
import { AdaptiveQuestionEngineService } from '../../domain/services/adaptiveQuestionEngineService';
import { LogicReasoningHelperService } from '../../domain/services/logicReasoningHelperService';

interface QuestionInspectorCardProps {
  readonly question: QuestionCanonical;
  readonly institutionLabel?: string;
  readonly isExpanded: boolean;
  readonly isMutating?: boolean;
  readonly onToggleExpand: () => void;
  readonly onQuickDecision: (
    question: QuestionCanonical,
    status: QuestionReviewStatus,
    auditNotes?: string
  ) => Promise<void>;
  readonly onOpenEditor: (question: QuestionCanonical) => void;
  readonly onReadingSaved?: (reading: ReadingBaseRecord, sourceQuestionId: string) => void;
}

const STATUS_BADGE_MAP: Record<
  QuestionReviewStatus,
  { label: string; className: string }
> = {
  APROBADA: {
    label: 'Aprobada',
    className: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
  },
  REVISION: {
    label: 'Por Revisar',
    className: 'bg-amber-500/15 text-amber-300 border-amber-500/40'
  },
  BORRADOR: {
    label: 'Borrador',
    className: 'bg-slate-800 text-slate-300 border-slate-700'
  },
  OBSOLETA: {
    label: 'Obsoleta',
    className: 'bg-rose-500/15 text-rose-300 border-rose-500/35'
  }
};

export const QuestionInspectorCard: React.FC<QuestionInspectorCardProps> = ({
  question,
  institutionLabel,
  isExpanded,
  isMutating = false,
  onToggleExpand,
  onQuickDecision,
  onOpenEditor,
  onReadingSaved
}) => {
  const [showObserveBox, setShowObserveBox] = useState<boolean>(false);
  const [observeNoteDraft, setObserveNoteDraft] = useState<string>(question.auditNotes || '');
  const [isReadingExpanded, setIsReadingExpanded] = useState<boolean>(true);
  const [isEditingReadingInline, setIsEditingReadingInline] = useState<boolean>(false);
  const [readingTitleDraft, setReadingTitleDraft] = useState<string>(question.readingTitle || '');
  const [readingSourceDraft, setReadingSourceDraft] = useState<string>(question.readingSource || '');
  const [readingPageDraft, setReadingPageDraft] = useState<string>(question.readingPage || '');
  const [readingContentDraft, setReadingContentDraft] = useState<string>(
    question.readingContentMarkdown || ''
  );
  const [isSavingReading, setIsSavingReading] = useState<boolean>(false);
  const [readingSaveError, setReadingSaveError] = useState<string | null>(null);
  const [isBlindStudentMode, setIsBlindStudentMode] = useState<boolean>(false);
  const [simulatedPickId, setSimulatedPickId] = useState<string | null>(null);
  const [showMashalDetails, setShowMashalDetails] = useState<boolean>(true);
  const [showAzrielPreview, setShowAzrielPreview] = useState<boolean>(false);
  const [azrielPreviewOptionId, setAzrielPreviewOptionId] = useState<string | null>(null);

  const currentStatus: QuestionReviewStatus = question.status || 'BORRADOR';
  const statusMeta = STATUS_BADGE_MAP[currentStatus] || STATUS_BADGE_MAP.BORRADOR;

  const hasReading = Boolean(
    question.readingContentMarkdown && question.readingContentMarkdown.trim().length > 0
  );
  const isPlaceholderReading = isPlaceholderReadingText(question.readingContentMarkdown);

  const hasMashal = Boolean(
    question.mashalAnalogy ||
      question.trapAnalysis ||
      question.examTip ||
      question.goldenRule ||
      question.lifelineHint ||
      question.stepByStepSolution
  );

  const normalizedTopic = (question.topic || '').trim().toLowerCase();
  const normalizedSubtopic = (question.subtopic || '').trim().toLowerCase();
  const showSubtopicInBreadcrumb =
    Boolean(question.subtopic) && normalizedSubtopic !== normalizedTopic;

  const correctOpt = question.options?.find(o => o.isCorrect);

  const formattedReviewDate = question.reviewDate
    ? new Date(question.reviewDate).toLocaleDateString('es-BO', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    : null;

  const handleConfirmObservation = async () => {
    await onQuickDecision(question, 'REVISION', observeNoteDraft);
    setShowObserveBox(false);
  };

  const revealAnswers = !isBlindStudentMode || simulatedPickId !== null;

  const activeAzrielOptionId = azrielPreviewOptionId || simulatedPickId || (correctOpt?.id ?? null);
  const activeAzrielOption =
    question.options?.find(o => o.id === activeAzrielOptionId) || correctOpt || null;

  const azrielPreviewChallenge: StudyChallenge = {
    id: `preview-${question.id}`,
    weekNumber: 1,
    orderIndex: 1,
    title: question.subtopic || question.topic || question.subjectName,
    subjectCode: question.subjectCode,
    subjectName: question.subjectName,
    potentialPointsToRecover: 10,
    status: 'EN_PROGRESO',
    estimatedMinutes: Math.max(1, Math.round((question.estimatedSeconds || 60) / 60)),
    microLessonSummaryLatex: question.stepByStepSolution || question.goldenRule || '',
    keyTakeaway: question.goldenRule || question.examTip || '',
    priorityLevel: 'INTERMEDIA',
    mashalAnalogia: question.mashalAnalogy,
    trucoExamen: question.examTip,
    familyConceptId: question.conceptFamilyId,
    questions: [question]
  };

  return (
    <article
      className={`rounded-3xl border transition-all duration-200 overflow-hidden ${
        currentStatus === 'REVISION'
          ? 'bg-slate-900/95 border-amber-500/45 shadow-md shadow-amber-950/20'
          : currentStatus === 'OBSOLETA'
          ? 'bg-slate-950/60 border-rose-900/40 opacity-75'
          : isExpanded
          ? 'bg-slate-900/95 border-slate-700/90 shadow-lg shadow-slate-950/40'
          : 'bg-slate-900/60 border-slate-800/90 hover:border-slate-700 hover:bg-slate-900/90'
      }`}
    >
      {/* ===================================================================== */}
      {/* BARRA SUPERIOR DE CONTROL (Metadatos ordenados + Acciones 1 clic)     */}
      {/* ===================================================================== */}
      <div className="px-4 py-3 bg-slate-950/55 border-b border-slate-800/80 flex items-center justify-between gap-3 flex-wrap">
        <button
          type="button"
          onClick={onToggleExpand}
          className="flex items-center gap-2 min-w-0 flex-wrap text-[11px] text-left"
        >
          <span
            className={`px-2.5 py-0.5 rounded-full border font-black text-[10px] uppercase tracking-wide shrink-0 ${statusMeta.className}`}
          >
            {statusMeta.label}
          </span>

          {question.pedagogicalUse && (
            <span
              className={`px-2 py-0.5 rounded-full border font-black text-[10px] uppercase tracking-wide shrink-0 ${
                question.pedagogicalUse === 'NIVELACION'
                  ? 'bg-violet-500/15 border-violet-500/35 text-violet-300'
                  : question.pedagogicalUse === 'AMBOS'
                  ? 'bg-cyan-500/15 border-cyan-500/35 text-cyan-300'
                  : 'bg-slate-800 border-slate-700 text-slate-300'
              }`}
            >
              {question.pedagogicalUse === 'NIVELACION'
                ? 'Nivelación'
                : question.pedagogicalUse === 'AMBOS'
                ? 'Nivelación + Oficial'
                : 'Examen Oficial'}
            </span>
          )}

          <span className="text-cyan-400 font-black truncate max-w-[180px]">
            {question.subjectName}
          </span>

          {question.topic && (
            <>
              <span className="text-slate-600">›</span>
              <span className="text-slate-200 font-semibold truncate max-w-[200px]">
                {question.topic}
              </span>
            </>
          )}

          {showSubtopicInBreadcrumb && (
            <>
              <span className="text-slate-600">›</span>
              <span className="text-slate-400 truncate max-w-[160px]">{question.subtopic}</span>
            </>
          )}

          {question.diagramImageUrl && (
            <span className="px-2 py-0.5 rounded-md bg-teal-500/15 border border-teal-500/35 text-teal-300 font-bold inline-flex items-center gap-1">
              <ImageIcon className="w-3 h-3" />
              <span>{question.diagramImageUrl.startsWith('svg://') ? 'SVG' : 'Img'}</span>
            </span>
          )}

          {hasReading && (
            <span className="px-2 py-0.5 rounded-md bg-sky-500/15 border border-sky-500/30 text-sky-300 font-bold inline-flex items-center gap-1">
              <FileText className="w-3 h-3" />
              <span>Lectura</span>
            </span>
          )}
        </button>

        {/* Controles Directos de Decisión */}
        <div className="flex items-center gap-1.5 flex-wrap shrink-0 text-[11px]">
          <button
            type="button"
            disabled={isMutating}
            onClick={() => onQuickDecision(question, 'APROBADA')}
            className={`px-2.5 py-1 rounded-xl font-black inline-flex items-center gap-1 transition-all ${
              currentStatus === 'APROBADA'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
            }`}
            title="Aprobar directamente en Supabase"
          >
            {isMutating ? <Loader2 className="w-3 h-3 animate-spin" /> : <CheckCircle2 className="w-3 h-3" />}
            <span>Aprobar</span>
          </button>

          <button
            type="button"
            disabled={isMutating}
            onClick={() => {
              setObserveNoteDraft(question.auditNotes || '');
              setShowObserveBox(prev => !prev);
            }}
            className={`px-2.5 py-1 rounded-xl font-black inline-flex items-center gap-1 border transition-all ${
              currentStatus === 'REVISION'
                ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                : 'bg-amber-500/10 hover:bg-amber-500/20 border-amber-500/30 text-amber-300'
            }`}
            title="Registrar observación en Supabase"
          >
            <MessageSquareWarning className="w-3 h-3" />
            <span>Observar</span>
          </button>

          <button
            type="button"
            disabled={isMutating}
            onClick={() => onOpenEditor(question)}
            className="px-2.5 py-1 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-cyan-300 font-black inline-flex items-center gap-1"
            title="Corregir enunciado, gráfico SVG, opciones y Mashal"
          >
            <Edit3 className="w-3 h-3" />
            <span>Corregir</span>
          </button>

          {currentStatus !== 'BORRADOR' && (
            <button
              type="button"
              disabled={isMutating}
              onClick={() => onQuickDecision(question, 'BORRADOR')}
              className="px-2 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold inline-flex items-center gap-1"
              title="Pasar a Borrador"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          )}

          <button
            type="button"
            onClick={onToggleExpand}
            className="w-7 h-7 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 flex items-center justify-center"
            title={isExpanded ? 'Contraer tarjeta' : 'Expandir Vista Estudiante'}
          >
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Caja rápida de Observación */}
      {showObserveBox && (
        <div className="mx-4 mt-3 p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2 animate-fadeIn">
          <label className="text-[10px] font-black uppercase tracking-wider text-amber-300 block">
            Escribe la observación (se guarda en Supabase como Por Revisar):
          </label>
          <textarea
            rows={2}
            value={observeNoteDraft}
            onChange={e => setObserveNoteDraft(e.target.value)}
            placeholder="Ej. Ajustar ángulo en el gráfico SVG / revisar cálculo del inciso B..."
            className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowObserveBox(false)}
              className="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold"
            >
              Cancelar
            </button>
            <button
              type="button"
              disabled={isMutating}
              onClick={handleConfirmObservation}
              className="px-3.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black"
            >
              Guardar Observación
            </button>
          </div>
        </div>
      )}

      {/* Nota de auditoría existente */}
      {question.auditNotes && (
        <div className="mx-4 mt-3 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200 flex items-start gap-2">
          <MessageSquareWarning className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <strong className="text-amber-300">
              Observación
              {question.reviewedBy ? ` (${question.reviewedBy}` : ''}
              {formattedReviewDate ? ` • ${formattedReviewDate}` : ''}
              {question.reviewedBy ? ')' : ''}:
            </strong>{' '}
            <span>{question.auditNotes}</span>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODO CONTRAÍDO (Resumen rápido en 2 líneas)                           */}
      {/* ===================================================================== */}
      {!isExpanded && (
        <button
          type="button"
          onClick={onToggleExpand}
          className="w-full px-4 py-3 text-left space-y-2 hover:bg-slate-800/30 transition-colors"
        >
          <div className="text-sm font-semibold text-slate-100 leading-relaxed line-clamp-2">
            <MathRenderer text={question.questionLatex} />
          </div>
          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 flex-wrap">
            {correctOpt && (
              <div className="text-emerald-400 font-semibold flex items-center gap-1.5 min-w-0 max-w-lg">
                <span className="shrink-0">✓ Clave {correctOpt.label}:</span>
                <div className="truncate">
                  <MathRenderer text={correctOpt.textLatex} className="inline" />
                </div>
              </div>
            )}
            <span className="text-cyan-400 font-bold shrink-0">
              Clic para abrir Vista Estudiante →
            </span>
          </div>
        </button>
      )}

      {/* ===================================================================== */}
      {/* MODO EXPANDIDO: 1) VISTA ESTUDIANTE + 2) PANEL MASHAL ORDENADO        */}
      {/* ===================================================================== */}
      {isExpanded && (
        <div className="p-4 space-y-4">
          {/* 1. TARJETA FIEL A LA VISTA DEL ESTUDIANTE */}
          <div className="rounded-3xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4 shadow-sm">
            {/* Sub-barra de Vista Estudiante */}
            <div className="flex items-center justify-between gap-2 flex-wrap pb-2.5 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-[10px] font-black uppercase tracking-wider">
                  <Eye className="w-3.5 h-3.5" />
                  Vista como el Estudiante
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500">
                  <Clock className="w-3.5 h-3.5" />
                  {question.estimatedSeconds || 90}s · Nivel {question.difficultyLevel || 3}
                </span>
                {(() => {
                  const calibration = AdaptiveQuestionEngineService.getDifficultyCalibrationSuggestion(
                    question.id,
                    question.difficultyLevel || 3
                  );
                  if (!calibration) return null;
                  return (
                    <span
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/35 text-indigo-700 dark:text-indigo-300 text-[10px] font-black"
                      title={calibration.reason}
                    >
                      🎯 Motor sugiere Nivel {calibration.suggestedDifficulty} ({calibration.accuracyPct}%)
                    </span>
                  );
                })()}
                {LogicReasoningHelperService.isLogicSubject(question.subjectCode, question.subjectName) &&
                  LogicReasoningHelperService.isLeakedReadingTip(question.examTip) && (
                    <span
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-800 dark:text-amber-300 text-[10px] font-black"
                      title="Esta pregunta de Razonamiento Lógico tiene un tip de Comprensión Lectora; usa 'Auditar y Reparar Tips de Lógica' o edítala."
                    >
                      ⚠️ Tip de lectura detectado
                    </span>
                  )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsBlindStudentMode(prev => !prev);
                  setSimulatedPickId(null);
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-black border transition-colors ${
                  isBlindStudentMode
                    ? 'bg-indigo-500/15 border-indigo-500/40 text-indigo-700 dark:text-indigo-300'
                    : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
                title="Alterna entre probar la pregunta a ciegas como alumno o ver la clave marcada"
              >
                {isBlindStudentMode ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Probando como alumno</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Probar a ciegas</span>
                  </>
                )}
              </button>
            </div>

            {/* Lectura Base (si aplica — 100% editable directo desde el Revisor) */}
            {hasReading && (
              <div
                className={`rounded-2xl border overflow-hidden ${
                  isPlaceholderReading
                    ? 'bg-amber-50 dark:bg-amber-950/25 border-amber-300 dark:border-amber-500/45'
                    : 'bg-sky-50 dark:bg-sky-950/30 border-sky-200 dark:border-sky-500/35'
                }`}
              >
                <div className="px-3.5 py-2 border-b border-sky-200/70 dark:border-sky-500/25 flex items-center justify-between gap-2 flex-wrap">
                  <div className="min-w-0">
                    <span className="text-[10px] font-black uppercase tracking-wider text-sky-700 dark:text-sky-400 flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      {question.readingTitle || 'Lectura de Referencia'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    {question.readingId && (
                      <button
                        type="button"
                        onClick={() => {
                          if (!isEditingReadingInline) {
                            setReadingTitleDraft(question.readingTitle || 'Lectura de Referencia');
                            setReadingSourceDraft(question.readingSource || '');
                            setReadingPageDraft(question.readingPage || '');
                            setReadingContentDraft(question.readingContentMarkdown || '');
                            setReadingSaveError(null);
                            setIsReadingExpanded(true);
                          }
                          setIsEditingReadingInline(prev => !prev);
                        }}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 text-[10px] font-black text-sky-800 dark:text-sky-200 transition-colors"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>{isEditingReadingInline ? 'Cancelar edición' : 'Modificar lectura'}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setIsReadingExpanded(prev => !prev)}
                      className="text-[10px] font-black text-sky-700 dark:text-sky-300 hover:underline"
                    >
                      {isReadingExpanded ? 'Ocultar lectura' : 'Ver lectura completa'}
                    </button>
                  </div>
                </div>

                {isEditingReadingInline && question.readingId ? (
                  <div className="p-3.5 space-y-2.5 bg-white/80 dark:bg-slate-950/80">
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                      <div className="sm:col-span-2">
                        <label className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                          Título de la lectura
                        </label>
                        <input
                          type="text"
                          value={readingTitleDraft}
                          onChange={e => setReadingTitleDraft(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                          Autor / Fuente
                        </label>
                        <input
                          type="text"
                          value={readingSourceDraft}
                          onChange={e => setReadingSourceDraft(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                          Página
                        </label>
                        <input
                          type="text"
                          value={readingPageDraft}
                          onChange={e => setReadingPageDraft(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                        Texto completo de la lectura (se actualiza en todas las preguntas vinculadas)
                      </label>
                      <textarea
                        rows={7}
                        value={readingContentDraft}
                        onChange={e => setReadingContentDraft(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 leading-relaxed"
                      />
                    </div>

                    {readingSaveError && (
                      <div className="text-[11px] font-bold text-rose-600 dark:text-rose-400">
                        ⚠️ {readingSaveError}
                      </div>
                    )}

                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        disabled={isSavingReading}
                        onClick={() => setIsEditingReadingInline(false)}
                        className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
                      >
                        Cancelar
                      </button>
                      <button
                        type="button"
                        disabled={isSavingReading || !readingContentDraft.trim()}
                        onClick={async () => {
                          if (!question.readingId) return;
                          setIsSavingReading(true);
                          setReadingSaveError(null);
                          const res = await QuestionReviewService.saveReadingBase({
                            id: question.readingId,
                            materia_id: question.subjectCode,
                            institucion_id:
                              question.institutionId && question.institutionId !== 'general'
                                ? question.institutionId
                                : null,
                            titulo: readingTitleDraft.trim() || 'Lectura de Referencia',
                            contenido_markdown: readingContentDraft.trim(),
                            autor_o_fuente: readingSourceDraft.trim() || null,
                            pagina_referencia: readingPageDraft.trim() || null
                          });
                          setIsSavingReading(false);
                          if (!res.success) {
                            setReadingSaveError(res.error || 'No se pudo guardar la lectura.');
                            return;
                          }
                          onReadingSaved?.(res.reading, question.id);
                          setIsEditingReadingInline(false);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-xs font-black transition-colors"
                      >
                        {isSavingReading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                        <span>Guardar lectura en Supabase</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  isReadingExpanded && (
                    <div className="p-3.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed max-h-64 overflow-y-auto">
                      <ReadingMarkdownContent content={question.readingContentMarkdown || ''} />
                    </div>
                  )
                )}
              </div>
            )}

            {/* Enunciado (igual al Simulador del Estudiante) */}
            <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed">
              <MathRenderer text={question.questionLatex} />
            </div>

            {/* Gráfico SVG / Imagen centrado debajo del enunciado */}
            {question.diagramImageUrl && (
              <div className="flex flex-col items-center gap-2 py-1">
                <QuestionDiagramImage
                  src={question.diagramImageUrl}
                  alt={`Gráfico de ${question.topic || question.subjectName}`}
                  className="max-h-56 w-auto rounded-2xl bg-white p-2 border border-slate-200 dark:border-slate-700 shadow-xs"
                  showRecipeBadge={!isBlindStudentMode}
                />
                {!isBlindStudentMode && (
                  <button
                    type="button"
                    onClick={() => onOpenEditor(question)}
                    className="text-[10px] font-bold text-cyan-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
                  >
                    <Edit3 className="w-3 h-3" />
                    Ajustar gráfico SVG
                  </button>
                )}
              </div>
            )}

            {/* Opciones A..D estilo botón de estudiante */}
            {question.options && question.options.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                {question.options.map(opt => {
                  const isPicked = simulatedPickId === opt.id;
                  const showAsCorrect = revealAnswers && opt.isCorrect;
                  const showAsWrongPick = revealAnswers && isPicked && !opt.isCorrect;

                  return (
                    <div
                      key={opt.id}
                      onClick={() => {
                        if (isBlindStudentMode && simulatedPickId === null) {
                          setSimulatedPickId(opt.id);
                        }
                      }}
                      className={`p-3.5 rounded-2xl border transition-all ${
                        isBlindStudentMode && simulatedPickId === null ? 'cursor-pointer hover:border-cyan-500' : ''
                      } ${
                        showAsCorrect
                          ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-500/60 ring-1 ring-emerald-500/30'
                          : showAsWrongPick
                          ? 'bg-rose-50 dark:bg-rose-500/10 border-rose-500/50'
                          : 'bg-slate-50 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          className={`w-7 h-7 rounded-xl text-xs font-black flex items-center justify-center shrink-0 ${
                            showAsCorrect
                              ? 'bg-emerald-500 text-slate-950'
                              : showAsWrongPick
                              ? 'bg-rose-500 text-white'
                              : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {opt.label}
                        </span>

                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <div
                              className={`text-xs sm:text-sm leading-snug ${
                                showAsCorrect
                                  ? 'font-bold text-emerald-900 dark:text-emerald-100'
                                  : 'font-medium text-slate-800 dark:text-slate-100'
                              }`}
                            >
                              <MathRenderer text={opt.textLatex} />
                            </div>
                            {showAsCorrect && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[10px] font-black shrink-0">
                                ✓ Correcta
                              </span>
                            )}
                          </div>

                          {revealAnswers && opt.isCorrect && opt.explanationLatex && (
                            <div className="text-[11px] text-emerald-800 dark:text-emerald-200/90 leading-relaxed pt-1.5 border-t border-emerald-500/20">
                              <MathRenderer text={opt.explanationLatex} />
                            </div>
                          )}

                          {revealAnswers && !opt.isCorrect && (opt.cognitiveTrapType || opt.explanationLatex) && (
                            <div className="pt-1.5 border-t border-slate-200 dark:border-slate-800 space-y-1">
                              {opt.cognitiveTrapType && (
                                <span className="inline-block px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/25 text-[10px] font-bold">
                                  {opt.cognitiveTrapType}
                                </span>
                              )}
                              {opt.explanationLatex && (
                                <div className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                                  <MathRenderer text={opt.explanationLatex} />
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* 2. SECCIÓN PEDAGÓGICA ORDENADA (Solución + Método Mashal) */}
          {revealAnswers && (
            <div className="rounded-2xl bg-slate-950/80 border border-slate-800 overflow-hidden">
              <button
                type="button"
                onClick={() => setShowMashalDetails(prev => !prev)}
                className="w-full px-4 py-2.5 flex items-center justify-between gap-2 hover:bg-slate-900/70 transition-colors"
              >
                <span className="text-[11px] font-black uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Solución Paso a Paso & Guía Mashal ({hasMashal ? 'Completa' : 'Sin Mashal'})</span>
                </span>
                <div className="flex items-center gap-2 text-[10px] text-slate-400">
                  {question.isMainQuestion !== undefined && (
                    <span className="inline-flex items-center gap-1 text-amber-300 font-bold">
                      {question.isMainQuestion ? (
                        <>
                          <Crown className="w-3 h-3" /> Principal
                        </>
                      ) : (
                        `Gemelo #${question.variantNumber || 2}`
                      )}
                    </span>
                  )}
                  {showMashalDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              {showMashalDetails && (
                <div className="px-4 pb-4 pt-2 border-t border-slate-800/80 space-y-3">
                  {!hasMashal ? (
                    <p className="text-xs text-slate-400 text-center py-2">
                      Esta pregunta aún no tiene solución paso a paso ni analogía Mashal.
                    </p>
                  ) : (
                    <>
                      {/* Bloque A: Solución Paso a Paso + Regla de Oro */}
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5">
                        {question.stepByStepSolution && (
                          <div className="lg:col-span-2 p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                              📘 Solución Paso a Paso
                            </span>
                            <div className="text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                              <MathRenderer text={question.stepByStepSolution} />
                            </div>
                          </div>
                        )}
                        {question.goldenRule && (
                          <div className="p-3.5 rounded-xl bg-cyan-500/8 border border-cyan-500/25 space-y-1">
                            <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                              <Trophy className="w-3.5 h-3.5" />
                              <span>Regla de Oro</span>
                            </span>
                            <div className="text-xs text-slate-100 font-medium leading-relaxed">
                              <MathRenderer text={question.goldenRule} />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Bloque B: 4 Dimensiones Mashal en grilla 2x2 limpia */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                        {question.mashalAnalogy && (
                          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 border-l-4 border-l-amber-400 space-y-1">
                            <span className="text-[10px] font-black uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                              <Lightbulb className="w-3.5 h-3.5" />
                              <span>Analogía Mashal</span>
                            </span>
                            <div className="text-slate-100 italic leading-relaxed">
                              <MathRenderer text={question.mashalAnalogy} />
                            </div>
                          </div>
                        )}

                        {question.trapAnalysis && (
                          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                            <span className="text-[10px] font-black uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              <span>Trampa Cognitiva</span>
                            </span>
                            <div className="text-slate-300 leading-relaxed">
                              <MathRenderer text={question.trapAnalysis} />
                            </div>
                          </div>
                        )}

                        {question.examTip && (
                          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                              <Compass className="w-3.5 h-3.5" />
                              <span>Tip de Examen (&lt; 60s)</span>
                            </span>
                            <div className="text-slate-300 leading-relaxed">
                              <MathRenderer text={question.examTip} />
                            </div>
                          </div>
                        )}

                        {question.lifelineHint && (
                          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                            <span className="text-[10px] font-black uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                              <LifeBuoy className="w-3.5 h-3.5" />
                              <span>Pista Salvavidas (90s)</span>
                            </span>
                            <div className="text-slate-300 leading-relaxed">
                              <MathRenderer text={question.lifelineHint} />
                            </div>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {/* 2.5. VISTA PREVIA EN VIVO DE CONVERSACIÓN CON AZRIEL (PARA QUE EL REVISOR VERIFIQUE EL AYUDANTE) */}
          {revealAnswers && (
            <div className="rounded-2xl bg-slate-950/75 border border-cyan-500/25 overflow-hidden">
              <button
                type="button"
                onClick={() => setShowAzrielPreview(prev => !prev)}
                className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-slate-900/60 transition-colors"
              >
                <span className="text-[11px] font-black uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Conversación con Azriel (Probar Ayudante del Estudiante)</span>
                </span>
                <div className="flex items-center gap-2 text-[10px] text-slate-400">
                  <span className="hidden sm:inline font-bold text-cyan-400/90">
                    {showAzrielPreview ? 'Ocultar chat' : 'Ver cómo responde Azriel'}
                  </span>
                  {showAzrielPreview ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              {showAzrielPreview && (
                <div className="px-4 pb-4 pt-2.5 border-t border-slate-800/80 space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap text-[11px]">
                    <span className="text-slate-300 font-bold">
                      Simular respuesta marcada por el estudiante:
                    </span>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {question.options.map(opt => {
                        const isPicked = activeAzrielOption?.id === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setAzrielPreviewOptionId(opt.id)}
                            className={`px-2.5 py-1 rounded-lg border text-[11px] font-black transition-colors ${
                              isPicked
                                ? opt.isCorrect
                                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                                  : 'bg-rose-500/20 border-rose-400 text-rose-200'
                                : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
                            }`}
                          >
                            {opt.label} {opt.isCorrect ? '✓' : '✗'}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <PredefinedTutorPanel
                    challenge={azrielPreviewChallenge}
                    question={question}
                    selectedOption={activeAzrielOption}
                    previewMode
                  />
                </div>
              )}
            </div>
          )}

          {/* 3. PIE DE TRAZABILIDAD LIMPIO */}
          <div className="flex items-center justify-between gap-2 flex-wrap text-[11px] text-slate-400 pt-1">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-mono text-[10px] text-slate-500">{question.id}</span>
              <span className="inline-flex items-center gap-1">
                <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
                {question.reviewedBy
                  ? `${question.reviewedBy}${formattedReviewDate ? ` • ${formattedReviewDate}` : ''}`
                  : 'Pendiente de firma'}
              </span>
              {institutionLabel && <span>🏛️ {institutionLabel}</span>}
              {question.pageReference && (
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="w-3 h-3 text-amber-400" />
                  Pág. {question.pageReference}
                </span>
              )}
              {question.legalCitation && (
                <span className="inline-flex items-center gap-1 text-emerald-400">
                  <Scale className="w-3 h-3" />
                  {question.legalCitation}
                </span>
              )}
            </div>

            <button
              type="button"
              disabled={isMutating}
              onClick={() =>
                onQuickDecision(
                  question,
                  'OBSOLETA',
                  question.auditNotes || 'Marcada como obsoleta en revisión'
                )
              }
              className="px-2.5 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-bold inline-flex items-center gap-1 text-[10px]"
            >
              <Ban className="w-3 h-3" />
              <span>Obsoleta</span>
            </button>
          </div>
        </div>
      )}
    </article>
  );
};
