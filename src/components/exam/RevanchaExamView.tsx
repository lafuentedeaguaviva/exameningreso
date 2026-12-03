import React, { useEffect, useMemo, useState } from 'react';
import { CareerAdmissionTarget } from '../../types/admissions';
import { ExamSessionState, CompletedExamSummary } from '../../types/exam';
import { ExamEngine } from '../../domain/exam/examEngine';
import { ProgressHistoryService } from '../../domain/services/progressHistoryService';
import { TrapNotebookService } from '../../domain/services/trapNotebookService';
import { TrapNotebookModal } from '../challenges/TrapNotebookModal';
import { ExamResultsView } from './ExamResultsView';
import { MathRenderer } from '../socratic/MathRenderer';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import {
  Swords,
  ShieldCheck,
  BookOpen,
  Clock,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

interface RevanchaExamViewProps {
  readonly career: CareerAdmissionTarget;
  readonly onGoToOfficialSimulator: () => void;
  readonly onRevanchaCompleted?: (trapsCleared: number, minutesEarned: number) => void;
}

export const RevanchaExamView: React.FC<RevanchaExamViewProps> = ({
  career,
  onGoToOfficialSimulator,
  onRevanchaCompleted
}) => {
  const [isNotebookOpen, setIsNotebookOpen] = useState<boolean>(false);
  const [session, setSession] = useState<ExamSessionState | null>(null);
  const [completedSummary, setCompletedSummary] = useState<CompletedExamSummary | null>(null);

  const traps = useMemo(() => TrapNotebookService.getAllTraps(), [isNotebookOpen, completedSummary]);

  const trapsBySubject = useMemo(() => {
    const map = new Map<string, number>();
    traps.forEach(t => {
      map.set(t.subjectName, (map.get(t.subjectName) || 0) + 1);
    });
    return Array.from(map.entries());
  }, [traps]);

  useEffect(() => {
    if (!session || session.isCompleted) return;
    const timer = setInterval(() => {
      setSession(prev => {
        if (!prev) return null;
        if (prev.timeRemainingSeconds <= 1) {
          clearInterval(timer);
          const summary = ExamEngine.gradeSession({
            ...prev,
            timeRemainingSeconds: 0,
            isCompleted: true
          });
          void ProgressHistoryService.recordFromExamSummary(summary, 'REVANCHA');
          setCompletedSummary(summary);
          onRevanchaCompleted?.(
            summary.correctCount,
            Math.max(5, Math.ceil(summary.totalQuestions * 1.5))
          );
          return null;
        }
        const currQ = prev.questions[prev.currentQuestionIndex];
        const nextAnswers = currQ
          ? {
            ...prev.answers,
            [currQ.id]: {
              ...prev.answers[currQ.id],
              secondsSpent: (prev.answers[currQ.id]?.secondsSpent || 0) + 1
            }
          }
          : prev.answers;
        return {
          ...prev,
          answers: nextAnswers,
          timeRemainingSeconds: prev.timeRemainingSeconds - 1
        };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [session?.sessionId, session?.isCompleted]);

  const handleStartRevancha = () => {
    const revanchaSession = ExamEngine.createRevanchaSession(career, traps);
    // Evitar pisar un simulacro oficial guardado en storage
    ExamEngine.clearStorage();
    setCompletedSummary(null);
    setSession(revanchaSession);
  };

  const handleSelectOption = (questionId: string, optionId: string, optionLabel: string) => {
    setSession(prev => {
      if (!prev) return null;
      const elapsed = prev.totalDurationSeconds - prev.timeRemainingSeconds;
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [questionId]: {
            ...prev.answers[questionId],
            selectedOptionId: optionId,
            selectedOptionLabel: optionLabel,
            answeredAtElapsedSeconds: elapsed
          }
        }
      };
    });
  };

  const handleGradeRevancha = () => {
    if (!session) return;
    const summary = ExamEngine.gradeSession({
      ...session,
      isCompleted: true
    });
    void ProgressHistoryService.recordFromExamSummary(summary, 'REVANCHA');
    setSession(null);
    setCompletedSummary(summary);
    onRevanchaCompleted?.(
      summary.correctCount,
      Math.max(5, Math.ceil(summary.totalQuestions * 1.5))
    );
  };

  const formatTime = (sec: number): string => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (completedSummary) {
    return (
      <div className="space-y-4">
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div>
            <strong className="text-sm text-emerald-900 dark:text-emerald-200 block">
              ⚔️ ¡Simulacro de Revancha Finalizado! (No altera tu Nota Oficial)
            </strong>
            <span className="text-emerald-800/85 dark:text-emerald-300/85">
              Ya repasaste tus trampas críticas. Cuando estés listo, pasa al <strong>5. Simulador Oficial</strong> para actualizar tu puntaje real.
            </span>
          </div>
          <button
            type="button"
            onClick={onGoToOfficialSimulator}
            className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black flex items-center gap-1.5 shrink-0"
          >
            <span>Ir a 5. Simulador Oficial</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <ExamResultsView
          summary={completedSummary}
          onRestartExam={() => setCompletedSummary(null)}
        />
      </div>
    );
  }

  if (session) {
    const currentQ = session.questions[session.currentQuestionIndex];
    const currentAns = session.answers[currentQ.id];
    const answeredCount = Object.values(session.answers).filter(a => a.selectedOptionId !== null).length;

    return (
      <div className="max-w-4xl mx-auto space-y-4 animate-fadeIn">
        <div className="relative overflow-hidden p-4 rounded-3xl selah-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rose-500 via-orange-400 to-amber-400" />
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-2xl bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
              <Swords className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-black uppercase tracking-wider text-rose-600 dark:text-rose-400 block truncate">
                Modo Desquite Anti-Trampas • Incisos Mezclados
              </span>
              <strong className="text-sm text-slate-900 dark:text-white">
                Trampa {session.currentQuestionIndex + 1} de {session.questions.length} ({answeredCount} respondidas)
              </strong>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
            <span className="px-3 py-1.5 rounded-2xl bg-rose-500/10 border border-rose-500/35 font-mono font-black text-xs sm:text-sm text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{formatTime(session.timeRemainingSeconds)}</span>
            </span>
            <button
              type="button"
              onClick={handleGradeRevancha}
              className="px-4 py-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:brightness-105 text-slate-950 text-xs font-black shadow-xs"
            >
              Calificar Revancha
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 rounded-3xl selah-card space-y-5">
          <div className="flex items-center justify-between text-xs border-b border-slate-200 dark:border-slate-800 pb-3">
            <span className="px-2.5 py-0.5 rounded-lg bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 font-black uppercase">
              {currentQ.subjectName} • {currentQ.topic}
            </span>
            <span className="text-slate-400 font-semibold">
              Ojo: la respuesta correcta cambió de letra
            </span>
          </div>

          <div className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed space-y-3">
            <MathRenderer text={currentQ.questionLatex} />
            {currentQ.diagramImageUrl && (
              <div className="flex justify-center pt-1">
                <QuestionDiagramImage
                  src={currentQ.diagramImageUrl}
                  alt={`Gráfico de ${currentQ.topic || 'pregunta'}`}
                />
              </div>
            )}
          </div>

          <div className="space-y-2.5">
            {currentQ.options.map(opt => {
              const isSelected = currentAns?.selectedOptionId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOption(currentQ.id, opt.id, opt.label)}
                  className={`w-full p-4 rounded-2xl border text-left flex items-start gap-3 transition-all ${isSelected
                    ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-950 dark:text-rose-100 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-slate-400 text-slate-700 dark:text-slate-200'
                    }`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center shrink-0 border ${isSelected
                      ? 'bg-rose-500 text-white border-rose-500'
                      : 'bg-white dark:bg-slate-900 text-slate-500 border-slate-300 dark:border-slate-700'
                      }`}
                  >
                    {opt.label}
                  </span>
                  <div className="text-sm font-medium flex-1">
                    <MathRenderer text={opt.textLatex} />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              disabled={session.currentQuestionIndex === 0}
              onClick={() =>
                setSession(prev =>
                  prev ? { ...prev, currentQuestionIndex: Math.max(0, prev.currentQuestionIndex - 1) } : null
                )
              }
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 disabled:opacity-35 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            {session.currentQuestionIndex < session.questions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setSession(prev =>
                    prev
                      ? {
                        ...prev,
                        currentQuestionIndex: Math.min(
                          prev.questions.length - 1,
                          prev.currentQuestionIndex + 1
                        )
                      }
                      : null
                  )
                }
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black flex items-center gap-1"
              >
                <span>Siguiente Trampa</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleGradeRevancha}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Entregar y Verificar Desquite</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5 animate-fadeIn">
      <div className="relative overflow-hidden p-5 sm:p-7 rounded-3xl selah-card space-y-5">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rose-500 via-orange-400 to-amber-400" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <span className="px-3 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-[10px] font-black uppercase tracking-wider inline-block">
              ⚔️ Paso 3 • Antes del Simulador Oficial
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Simulacro de Revancha (Mis Trampas)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Antes de arriesgar tu nota en el <strong>4. Simulador Oficial</strong>, enfréntate únicamente a los reactivos donde caíste antes con opciones mezcladas.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsNotebookOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-300 text-xs font-black flex items-center gap-2 shrink-0 self-start sm:self-center shadow-xs"
          >
            <BookOpen className="w-4 h-4" />
            <span>📓 Repasar Cuaderno ({traps.length})</span>
          </button>
        </div>

        {traps.length === 0 ? (
          <div className="p-6 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-700/60 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              ¡Tu Cuaderno está en 0 Trampas Pendientes!
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
              A medida que resuelvas Retos Diarios o Simulacros, cualquier distractor donde caigas aparecerá aquí para tu revancha. Hoy tienes vía libre hacia el Simulador Oficial.
            </p>
            <button
              type="button"
              onClick={onGoToOfficialSimulator}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 text-xs sm:text-sm font-black inline-flex items-center gap-2 shadow-md"
            >
              <span>Continuar al 5. Simulador Oficial</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {trapsBySubject.map(([subName, count]) => (
                <div
                  key={subName}
                  className="p-3 rounded-2xl bg-white dark:bg-slate-950 border border-rose-200 dark:border-slate-800 text-xs"
                >
                  <span className="text-[10px] font-bold text-slate-400 uppercase block truncate">
                    {subName}
                  </span>
                  <strong className="text-base font-black text-rose-600 dark:text-rose-400">
                    {count} trampa{count === 1 ? '' : 's'}
                  </strong>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={handleStartRevancha}
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-rose-600 to-orange-500 hover:brightness-110 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-rose-500/20"
              >
                <Swords className="w-4 h-4" />
                <span>Iniciar Simulacro de Revancha ({traps.length} preg.)</span>
              </button>

              <button
                type="button"
                onClick={onGoToOfficialSimulator}
                className="w-full py-3.5 px-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-emerald-400 text-slate-800 dark:text-slate-200 font-bold text-xs sm:text-sm flex items-center justify-center gap-2"
              >
                <span>Saltar directo a 5. Simulador Oficial</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      <TrapNotebookModal
        isOpen={isNotebookOpen}
        onClose={() => setIsNotebookOpen(false)}
        defaultSubjectCode={career.subjectWeights[0]?.subjectId}
      />
    </div>
  );
};
