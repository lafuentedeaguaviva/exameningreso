import React, { useEffect, useState } from 'react';
import { ExamSessionState } from '../../types/exam';
import {
  Clock,
  Printer,
  CheckCircle2,
  Pause,
  Play,
  Keyboard,
  Trash2
} from 'lucide-react';

interface OmrBubbleSheetGraderProps {
  readonly session: ExamSessionState;
  readonly isTimerPaused: boolean;
  readonly onTogglePauseTimer: () => void;
  readonly onSelectBubble: (questionId: string, optionId: string | null, optionLabel: string | null) => void;
  readonly onReprintPdf: () => void;
  readonly onGradeOmrSheet: () => void;
  readonly onCancelSession: () => void;
}

function formatWallClock(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const OmrBubbleSheetGrader: React.FC<OmrBubbleSheetGraderProps> = ({
  session,
  isTimerPaused,
  onTogglePauseTimer,
  onSelectBubble,
  onReprintPdf,
  onGradeOmrSheet,
  onCancelSession
}) => {
  const [activeRowIndex, setActiveRowIndex] = useState<number>(0);
  const [showConfirmCancel, setShowConfirmCancel] = useState<boolean>(false);

  const totalQuestions = session.questions.length;
  const answeredCount = Object.values(session.answers).filter(a => a.selectedOptionId !== null).length;
  const isCriticalTime = session.timeRemainingSeconds < 300;

  // Captura relámpago por teclado: A/B/C/D o 1-4 rellena la burbuja y salta a la siguiente fila
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const targetTag = (event.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (targetTag === 'input' || targetTag === 'textarea' || targetTag === 'select') return;
      if (event.ctrlKey || event.altKey || event.metaKey) return;

      const currentQuestion = session.questions[activeRowIndex];
      if (!currentQuestion) return;

      const keyUpper = event.key.toUpperCase();
      const map: Record<string, string> = {
        A: 'A',
        '1': 'A',
        B: 'B',
        '2': 'B',
        C: 'C',
        '3': 'C',
        D: 'D',
        '4': 'D'
      };

      const targetLetter = map[keyUpper];
      if (targetLetter) {
        const opt = currentQuestion.options.find(o => o.label.toUpperCase() === targetLetter);
        if (opt) {
          event.preventDefault();
          onSelectBubble(currentQuestion.id, opt.id, opt.label);
          if (activeRowIndex < totalQuestions - 1) {
            setActiveRowIndex(prev => prev + 1);
          }
        }
        return;
      }

      if (event.key === 'Backspace' || event.key === 'Delete') {
        event.preventDefault();
        const currAns = session.answers[currentQuestion.id];
        if (currAns?.selectedOptionId) {
          onSelectBubble(currentQuestion.id, null, null);
        } else if (activeRowIndex > 0) {
          const prevQ = session.questions[activeRowIndex - 1];
          if (prevQ) onSelectBubble(prevQ.id, null, null);
          setActiveRowIndex(prev => Math.max(0, prev - 1));
        }
        return;
      }

      if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        setActiveRowIndex(prev => Math.min(totalQuestions - 1, prev + 1));
        return;
      }

      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveRowIndex(prev => Math.max(0, prev - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeRowIndex, session.questions, session.answers, totalQuestions, onSelectBubble]);

  return (
    <div className="max-w-5xl mx-auto space-y-5 animate-fadeIn">
      {/* 1. Reloj Oficial de Pared + Controles de Cuadernillo OMR (Unificado Claro/Oscuro) */}
      <div className="relative overflow-hidden p-4 sm:p-6 rounded-3xl selah-card space-y-4">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-400 to-amber-400" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-800 dark:text-amber-300 text-[10px] font-black uppercase tracking-wider">
                🖨️ Papel Real • {session.omrSheetCode || 'OMR-OFICIAL'}
              </span>
              <span className="text-xs text-cyan-700 dark:text-cyan-300 font-bold truncate">
                {session.career.careerName}
              </span>
            </div>
            <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Resuelve en tu Hoja Impresa y Pasa tus Burbujas Aquí
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              1) Resuelve con lápiz 2B mirando este reloj. 2) Transcribe tus burbujas en 30 segundos para calificar tu <strong>Nota Oficial</strong> y <strong>Brecha Real</strong>.
            </p>
          </div>

          {/* Reloj de Pared Adaptable */}
          <div className="flex flex-col sm:items-end gap-2 shrink-0">
            <div
              className={`px-4 sm:px-5 py-2.5 rounded-2xl border font-mono text-2xl sm:text-3xl font-black flex items-center justify-center gap-2.5 ${
                isCriticalTime
                  ? 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300 animate-pulse'
                  : 'bg-cyan-500/10 border-cyan-500/40 text-cyan-800 dark:text-cyan-300'
              }`}
            >
              <Clock className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>{formatWallClock(session.timeRemainingSeconds)}</span>
            </div>
            <div className="grid grid-cols-2 sm:flex items-center gap-2">
              <button
                type="button"
                onClick={onTogglePauseTimer}
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                {isTimerPaused ? <Play className="w-3.5 h-3.5 text-emerald-500" /> : <Pause className="w-3.5 h-3.5 text-amber-500" />}
                <span>{isTimerPaused ? 'Reanudar' : 'Pausar'}</span>
              </button>

              <button
                type="button"
                onClick={onReprintPdf}
                className="px-3 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-800 dark:text-cyan-200 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Abrir PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Barra de Instrucciones Rápidas */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-amber-500/10 border border-amber-400/35 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2.5 text-amber-950 dark:text-amber-200">
          <Keyboard className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 hidden sm:block" />
          <span>
            <strong>Transcripción rápida:</strong> Toca cada burbuja <strong>A, B, C, D</strong> (en teclado avanza sola a la siguiente fila).
          </span>
        </div>
        <span className="font-black text-slate-900 dark:text-white shrink-0">
          Marcadas: {answeredCount} / {totalQuestions}
        </span>
      </div>

      {/* 3. Hoja Digital de Burbujas OMR */}
      <div className="p-4 sm:p-6 rounded-3xl selah-card space-y-5 relative">
        {/* 4 Marcas Fiduciales Decorativas de Hoja Óptica */}
        <span className="w-3.5 h-3.5 bg-slate-900 dark:bg-slate-400 inline-block absolute top-3 left-3 rounded-xs" />
        <span className="w-3.5 h-3.5 bg-slate-900 dark:bg-slate-400 inline-block absolute top-3 right-3 rounded-xs" />
        <span className="w-3.5 h-3.5 bg-slate-900 dark:bg-slate-400 inline-block absolute bottom-3 left-3 rounded-xs" />
        <span className="w-3.5 h-3.5 bg-slate-900 dark:bg-slate-400 inline-block absolute bottom-3 right-3 rounded-xs" />

        <div className="text-center border-b border-slate-200 dark:border-slate-800 pb-3">
          <span className="text-[11px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">
            PLANTILLA OFICIAL DE RESPUESTAS OMR • FILA ACTIVA #{activeRowIndex + 1}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 max-h-[52vh] overflow-y-auto px-1 py-1">
          {session.questions.map((question, qIdx) => {
            const answer = session.answers[question.id];
            const isCurrentRow = qIdx === activeRowIndex;

            return (
              <div
                key={question.id}
                onClick={() => setActiveRowIndex(qIdx)}
                className={`px-3 py-2 rounded-xl border flex items-center justify-between gap-2 cursor-pointer transition-all ${
                  isCurrentRow
                    ? 'bg-cyan-50 dark:bg-cyan-950/60 border-cyan-500 ring-2 ring-cyan-400/40'
                    : 'bg-slate-50/80 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-slate-400'
                }`}
              >
                <span className="font-mono text-xs font-black text-slate-700 dark:text-slate-300 w-7">
                  {String(qIdx + 1).padStart(2, '0')}.
                </span>

                <div className="flex items-center gap-1.5">
                  {question.options.slice(0, 4).map(opt => {
                    const isFilled = answer?.selectedOptionId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          if (isFilled) {
                            onSelectBubble(question.id, null, null);
                          } else {
                            onSelectBubble(question.id, opt.id, opt.label);
                            if (qIdx < totalQuestions - 1) {
                              setActiveRowIndex(qIdx + 1);
                            }
                          }
                        }}
                        className={`w-7 h-7 rounded-full font-mono text-xs font-black border-2 flex items-center justify-center transition-all ${
                          isFilled
                            ? 'bg-slate-950 dark:bg-cyan-400 text-white dark:text-slate-950 border-slate-950 dark:border-cyan-300 scale-105 shadow-sm'
                            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700 hover:border-slate-500'
                        }`}
                        title={`Pregunta ${qIdx + 1} — Burbuja ${opt.label}`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Pie de Calificación de Hoja Óptica */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          {!showConfirmCancel ? (
            <button
              type="button"
              onClick={() => setShowConfirmCancel(true)}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Descartar esta Hoja OMR</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold text-rose-600 dark:text-rose-400">¿Cancelar sesión en papel?</span>
              <button
                type="button"
                onClick={onCancelSession}
                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-black"
              >
                Sí, descartar
              </button>
              <button
                type="button"
                onClick={() => setShowConfirmCancel(false)}
                className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold"
              >
                No
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onGradeOmrSheet}
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-500 hover:brightness-110 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              Calificar Mi Hoja OMR ({answeredCount}/{totalQuestions}) y Actualizar Brecha →
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
