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
  FileText,
  Lightbulb,
  LifeBuoy,
  Loader2,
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
  QuestionReviewStatus
} from '../../domain/services/questionReviewService';
import { MathRenderer } from '../socratic/MathRenderer';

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
    label: 'Observada',
    className: 'bg-amber-500/15 text-amber-300 border-amber-500/40'
  },
  BORRADOR: {
    label: 'Pendiente (Borrador)',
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
  onOpenEditor
}) => {
  const [showObserveBox, setShowObserveBox] = useState<boolean>(false);
  const [observeNoteDraft, setObserveNoteDraft] = useState<string>(question.auditNotes || '');
  const [isReadingExpanded, setIsReadingExpanded] = useState<boolean>(true);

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

  return (
    <article
      className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
        currentStatus === 'REVISION'
          ? 'bg-slate-900/95 border-amber-500/45 shadow-md shadow-amber-950/20'
          : currentStatus === 'OBSOLETA'
          ? 'bg-slate-950/60 border-rose-900/40 opacity-75'
          : isExpanded
          ? 'bg-slate-900/95 border-slate-700/90 shadow-lg shadow-slate-950/40'
          : 'bg-slate-900/60 border-slate-800/90 hover:border-slate-700 hover:bg-slate-900/90'
      }`}
    >
      {/* Cabecera clickeable + Enunciado */}
      <div className="px-4 py-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <button
            type="button"
            onClick={onToggleExpand}
            className="flex items-center gap-2 min-w-0 flex-wrap text-[11px] text-left"
          >
            <span className="font-mono font-bold text-slate-400 bg-slate-950/80 border border-slate-800 px-2 py-0.5 rounded-md shrink-0">
              {question.id}
            </span>

            <span
              className={`px-2 py-0.5 rounded-md border font-black text-[10px] uppercase tracking-wide shrink-0 ${statusMeta.className}`}
            >
              {statusMeta.label}
            </span>

            <span className="text-cyan-400 font-bold truncate max-w-[190px]">
              {question.subjectName}
            </span>

            {question.topic && (
              <>
                <span className="text-slate-600">›</span>
                <span className="text-slate-300 font-medium truncate max-w-[210px]">
                  {question.topic}
                </span>
              </>
            )}

            {showSubtopicInBreadcrumb && (
              <>
                <span className="text-slate-600">›</span>
                <span className="text-slate-400 truncate max-w-[160px]">
                  {question.subtopic}
                </span>
              </>
            )}

            {hasReading && (
              <span className="px-2 py-0.5 rounded-md bg-sky-500/15 border border-sky-500/30 text-sky-300 font-bold inline-flex items-center gap-1">
                <FileText className="w-3 h-3" />
                <span>Con Lectura</span>
              </span>
            )}
          </button>

          {/* Controles Directos de Cambio de Estado en Supabase (1 clic) */}
          <div className="flex items-center gap-1.5 flex-wrap shrink-0 text-[11px]">
            {question.pageReference && (
              <span className="text-slate-400 font-medium hidden md:inline-flex items-center gap-1 bg-slate-950/70 border border-slate-800 px-2 py-0.5 rounded-md">
                <BookOpen className="w-3 h-3 text-amber-400" />
                <span>Pág. {question.pageReference}</span>
              </span>
            )}

            <button
              type="button"
              disabled={isMutating}
              onClick={() => onQuickDecision(question, 'APROBADA')}
              className={`px-2.5 py-1 rounded-lg font-black inline-flex items-center gap-1 transition-all ${
                currentStatus === 'APROBADA'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
              }`}
              title="Aprobar directamente en Supabase"
            >
              {isMutating ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <CheckCircle2 className="w-3 h-3" />
              )}
              <span>Aprobar</span>
            </button>

            <button
              type="button"
              disabled={isMutating}
              onClick={() => {
                setObserveNoteDraft(question.auditNotes || '');
                setShowObserveBox(prev => !prev);
              }}
              className={`px-2.5 py-1 rounded-lg font-black inline-flex items-center gap-1 border transition-all ${
                currentStatus === 'REVISION'
                  ? 'bg-amber-500/25 border-amber-400 text-amber-200'
                  : 'bg-amber-500/10 hover:bg-amber-500/20 border-amber-500/30 text-amber-300'
              }`}
              title="Registrar observación directamente en Supabase"
            >
              <MessageSquareWarning className="w-3 h-3" />
              <span>Observar</span>
            </button>

            {currentStatus !== 'BORRADOR' && (
              <button
                type="button"
                disabled={isMutating}
                onClick={() => onQuickDecision(question, 'BORRADOR')}
                className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold inline-flex items-center gap-1"
                title="Volver a estado Borrador (Pendiente) en Supabase"
              >
                <RotateCcw className="w-3 h-3" />
                <span className="hidden sm:inline">Borrador</span>
              </button>
            )}

            <button
              type="button"
              disabled={isMutating}
              onClick={() => onOpenEditor(question)}
              className="px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-cyan-300 font-black inline-flex items-center gap-1"
              title="Editar enunciado, opciones, Mashal y notas"
            >
              <Edit3 className="w-3 h-3" />
              <span>Corregir</span>
            </button>

            <button
              type="button"
              onClick={onToggleExpand}
              className="w-7 h-7 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 flex items-center justify-center"
              title={isExpanded ? 'Contraer tarjeta' : 'Expandir lectura, opciones y Mashal'}
            >
              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Enunciado */}
        <button
          type="button"
          onClick={onToggleExpand}
          className="w-full text-left space-y-2"
        >
          <div
            className={`text-sm sm:text-[15px] font-semibold text-slate-100 leading-relaxed ${
              isExpanded ? '' : 'line-clamp-2'
            }`}
          >
            <MathRenderer text={question.questionLatex} />
          </div>

          {question.auditNotes && (
            <div className="px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200 flex items-start gap-2">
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

          {!isExpanded && (
            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 pt-0.5 flex-wrap">
              <div className="flex items-center gap-3 flex-wrap min-w-0">
                {correctOpt && (
                  <span className="text-emerald-400 font-semibold truncate max-w-lg">
                    ✓ Clave {correctOpt.label}: {correctOpt.textLatex.slice(0, 85)}
                    {correctOpt.textLatex.length > 85 ? '…' : ''}
                  </span>
                )}
              </div>
              <span className="text-cyan-400 font-semibold shrink-0">
                {hasReading ? 'Clic para ver lectura, opciones y Mashal' : 'Clic para ver opciones y Mashal'}
              </span>
            </div>
          )}
        </button>

        {/* Caja rápida de Observación (se guarda directo en Supabase) */}
        {showObserveBox && (
          <div className="p-3 rounded-xl bg-amber-500/8 border border-amber-500/30 space-y-2 animate-fadeIn">
            <label className="text-[10px] font-black uppercase tracking-wider text-amber-300 block">
              Escribe la observación a corregir (se registra al instante en Supabase como REVISION):
            </label>
            <textarea
              rows={2}
              value={observeNoteDraft}
              onChange={e => setObserveNoteDraft(e.target.value)}
              placeholder="Ej. Verificar cifra del inciso B con el texto base / mejorar redacción de la analogía Mashal..."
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
                Registrar Observación en Supabase
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Cuerpo Expandido: Texto de Lectura Base + Opciones + Mashal */}
      {isExpanded && (
        <div className="px-4 pb-4 pt-3 border-t border-slate-800/80 space-y-4">
          {/* LECTURA BASE DE COMPRENSIÓN LECTORA (Visible para poder responder/corregir la pregunta!) */}
          {hasReading && (
            <div
              className={`rounded-2xl border overflow-hidden ${
                isPlaceholderReading
                  ? 'bg-amber-950/25 border-amber-500/45'
                  : 'bg-sky-950/35 border-sky-500/35'
              }`}
            >
              <div
                className={`px-4 py-2.5 border-b flex items-center justify-between gap-2 flex-wrap ${
                  isPlaceholderReading
                    ? 'bg-amber-950/45 border-amber-500/30'
                    : 'bg-sky-950/60 border-sky-500/25'
                }`}
              >
                <div className="min-w-0">
                  <span
                    className={`text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 ${
                      isPlaceholderReading ? 'text-amber-300' : 'text-sky-400'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>
                      {isPlaceholderReading
                        ? 'Texto Base Pendiente (Resumen Genérico en BD)'
                        : 'Texto / Lectura Base de Comprensión'}
                    </span>
                  </span>
                  <h4 className="text-xs sm:text-sm font-black text-white truncate">
                    {question.readingTitle || 'Lectura de Referencia'}
                  </h4>
                </div>
                <div className="flex items-center gap-2 shrink-0 text-[11px] flex-wrap">
                  {(question.readingSource || question.readingPage) && (
                    <span className="px-2 py-0.5 rounded-md bg-slate-900/90 border border-sky-500/25 text-sky-200 font-semibold">
                      📖 {question.readingSource || 'Fuente Oficial'}
                      {question.readingPage ? ` • Pág. ${question.readingPage}` : ''}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenEditor(question)}
                    className={`px-2.5 py-1 rounded-lg font-bold inline-flex items-center gap-1 ${
                      isPlaceholderReading
                        ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                        : 'bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 border border-cyan-500/30'
                    }`}
                    title="Editar título, fuente y fragmento completo de lectura en Supabase"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>{isPlaceholderReading ? 'Pegar / Editar lectura' : 'Editar lectura'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsReadingExpanded(prev => !prev)}
                    className="px-2.5 py-1 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 font-bold"
                  >
                    {isReadingExpanded ? 'Contraer texto' : 'Leer texto completo'}
                  </button>
                </div>
              </div>

              <div
                className={`p-4 text-xs sm:text-[13px] text-slate-200 leading-relaxed whitespace-pre-line ${
                  isReadingExpanded ? 'max-h-[420px] overflow-y-auto' : 'line-clamp-4'
                }`}
              >
                {question.readingContentMarkdown}
              </div>
            </div>
          )}

          {/* Alternativas 2x2 equilibradas */}
          {question.options && question.options.length > 0 && (
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                Alternativas y Diagnóstico de Distractores
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 items-start">
                {question.options.map(opt => (
                  <div
                    key={opt.id}
                    className={`p-3 rounded-xl border transition-colors ${
                      opt.isCorrect
                        ? 'bg-emerald-500/8 border-emerald-500/35 border-l-4 border-l-emerald-400'
                        : 'bg-slate-950/70 border-slate-800/90'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center shrink-0 mt-0.5 ${
                          opt.isCorrect
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {opt.label}
                      </span>

                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <div
                            className={`text-xs sm:text-[13px] leading-snug ${
                              opt.isCorrect ? 'font-bold text-emerald-100' : 'text-slate-200'
                            }`}
                          >
                            <MathRenderer text={opt.textLatex} />
                          </div>
                          {opt.isCorrect && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-black shrink-0">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>Correcta</span>
                            </span>
                          )}
                        </div>

                        {opt.isCorrect && opt.explanationLatex && (
                          <p className="text-[11px] text-emerald-200/80 leading-relaxed border-t border-emerald-500/15 pt-1.5">
                            {opt.explanationLatex}
                          </p>
                        )}

                        {!opt.isCorrect && (opt.cognitiveTrapType || opt.explanationLatex) && (
                          <div className="border-t border-slate-800/80 pt-1.5 space-y-1">
                            {opt.cognitiveTrapType && (
                              <span className="inline-block px-1.5 py-0.5 rounded bg-rose-500/12 text-rose-300 border border-rose-500/25 text-[10px] font-bold tracking-wide">
                                {opt.cognitiveTrapType}
                              </span>
                            )}
                            {opt.explanationLatex && (
                              <p className="text-[11px] text-slate-400 leading-relaxed">
                                {opt.explanationLatex}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Panel Editorial Mashal */}
          {hasMashal ? (
            <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-4 space-y-3.5">
              <div className="flex items-center justify-between gap-2 border-b border-slate-800/80 pb-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Método Mashal y Guía Pedagógica</span>
                </span>
                <div className="flex items-center gap-2 text-[10px] text-slate-400">
                  {question.isMainQuestion !== undefined && (
                    <span className="inline-flex items-center gap-1 text-amber-300 font-bold">
                      {question.isMainQuestion ? (
                        <>
                          <Crown className="w-3 h-3" />
                          Principal
                        </>
                      ) : (
                        `Gemelo #${question.variantNumber || 2}`
                      )}
                    </span>
                  )}
                  <span className="font-mono inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {question.estimatedSeconds || 90}s · D{question.difficultyLevel || 3}
                  </span>
                  {question.conceptFamilyId && (
                    <button
                      type="button"
                      onClick={() => onOpenEditor(question)}
                      className="font-mono text-indigo-300 bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 px-2 py-0.5 rounded-md truncate max-w-[220px] inline-flex items-center gap-1"
                      title="Clic para editar familia de concepto, variante y metadatos"
                    >
                      <span>{question.conceptFamilyId}</span>
                      <Edit3 className="w-2.5 h-2.5 shrink-0" />
                    </button>
                  )}
                </div>
              </div>

              {question.mashalAnalogy && (
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 border-l-4 border-l-amber-400 space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>Analogía Mashal</span>
                  </span>
                  <p className="text-xs sm:text-[13px] text-slate-100 italic leading-relaxed">
                    &ldquo;{question.mashalAnalogy}&rdquo;
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                {question.trapAnalysis && (
                  <div className="p-3 rounded-xl bg-slate-900/75 border border-slate-800/90 space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Trampa Cognitiva</span>
                    </span>
                    <p className="text-slate-300 leading-relaxed text-[12px]">
                      {question.trapAnalysis}
                    </p>
                  </div>
                )}

                {question.examTip && (
                  <div className="p-3 rounded-xl bg-slate-900/75 border border-slate-800/90 space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5" />
                      <span>Tip de Examen (&lt; 60s)</span>
                    </span>
                    <p className="text-slate-300 leading-relaxed text-[12px]">
                      {question.examTip}
                    </p>
                  </div>
                )}

                {question.goldenRule && (
                  <div className="p-3 rounded-xl bg-slate-900/75 border border-slate-800/90 space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5" />
                      <span>Regla de Oro</span>
                    </span>
                    <p className="text-slate-200 font-medium leading-relaxed text-[12px]">
                      {question.goldenRule}
                    </p>
                  </div>
                )}

                {question.lifelineHint && (
                  <div className="p-3 rounded-xl bg-slate-900/75 border border-slate-800/90 space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                      <LifeBuoy className="w-3.5 h-3.5" />
                      <span>Pista Salvavidas (90s)</span>
                    </span>
                    <p className="text-slate-300 leading-relaxed text-[12px]">
                      {question.lifelineHint}
                    </p>
                  </div>
                )}
              </div>

              {question.stepByStepSolution && (
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                    📘 Solución Paso a Paso
                  </span>
                  <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                    {question.stepByStepSolution}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-slate-950/60 border border-dashed border-slate-800 text-xs text-slate-400 text-center">
              Esta pregunta aún no tiene analogía Mashal ni guía socrática cargada.
            </div>
          )}

          {/* Pie de trazabilidad + Botón Obsoleta */}
          <div className="flex items-center justify-between gap-2 flex-wrap text-[11px] text-slate-500 pt-1 border-t border-slate-800/60">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="inline-flex items-center gap-1 text-slate-400">
                <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
                {question.reviewedBy
                  ? `Revisó: ${question.reviewedBy}${formattedReviewDate ? ` (${formattedReviewDate})` : ''}`
                  : 'Sin firma de revisor'}
              </span>
              {institutionLabel && <span>🏛️ {institutionLabel}</span>}
              {question.bibliographicSource && (
                <span className="truncate max-w-sm">📚 {question.bibliographicSource}</span>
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
              className="px-2 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-bold inline-flex items-center gap-1 text-[10px]"
            >
              <Ban className="w-3 h-3" />
              <span>Marcar Obsoleta</span>
            </button>
          </div>
        </div>
      )}
    </article>
  );
};
