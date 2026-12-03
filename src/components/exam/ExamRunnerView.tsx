import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { AcademicSearchService } from '../../domain/services/academicSearchService';
import { ExamSessionState, CompletedExamSummary } from '../../types/exam';
import { ExamEngine } from '../../domain/exam/examEngine';
import { OmrExamSheetService } from '../../domain/services/omrExamSheetService';
import { OmrBubbleSheetGrader } from './OmrBubbleSheetGrader';
import { MathRenderer } from '../socratic/MathRenderer';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import { ReadingPassageBox } from './ReadingPassageBox';
import { Badge } from '../common/Badge';
import {
  Play,
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Printer,
  AlertTriangle,
  Keyboard
} from 'lucide-react';

interface ExamRunnerViewProps {
  readonly onExamFinished: (summary: CompletedExamSummary) => void;
  readonly onLaunchSocraticTutor?: (questionId: string) => void;
  readonly initialCareerId?: string;
  readonly hideCareerSelector?: boolean;
}

const ANTI_BLOCK_THRESHOLD_SECONDS = 90;

export const ExamRunnerView: React.FC<ExamRunnerViewProps> = ({
  onExamFinished,
  initialCareerId,
  hideCareerSelector = false
}) => {
  const institutionsList = useMemo(() => AcademicSearchService.getInstitutions('ALL'), []);

  const initialResolved = useMemo(() => {
    return AcademicSearchService.resolveCareerAndInstitution(initialCareerId || 'umsa-medicina');
  }, [initialCareerId]);

  const [selectedInstId, setSelectedInstId] = useState<string>(initialResolved.institution.id);
  const [selectedCareerId, setSelectedCareerId] = useState<string>(initialResolved.career.id);
  const [isGeneratingOmr, setIsGeneratingOmr] = useState<boolean>(false);
  const [showFinishConfirm, setShowFinishConfirm] = useState<boolean>(false);
  const [isOmrTimerPaused, setIsOmrTimerPaused] = useState<boolean>(false);

  // Detector de Fricción Temporal por pregunta (Alerta Anti-Bloqueo > 90s)
  const [questionSecondsSpent, setQuestionSecondsSpent] = useState<number>(0);
  const [dismissedBlockAlertForQId, setDismissedBlockAlertForQId] = useState<string | null>(null);

  useEffect(() => {
    if (initialCareerId) {
      const res = AcademicSearchService.resolveCareerAndInstitution(initialCareerId);
      setSelectedInstId(res.institution.id);
      setSelectedCareerId(res.career.id);
    }
  }, [initialCareerId]);

  const [activeSession, setActiveSession] = useState<ExamSessionState | null>(() => {
    return ExamEngine.loadFromStorage();
  });

  // Reiniciar contador por pregunta al cambiar de reactivo
  useEffect(() => {
    setQuestionSecondsSpent(0);
  }, [activeSession?.currentQuestionIndex, activeSession?.sessionId]);

  // Cronómetro global del examen + cronómetro individual anti-bloqueo
  useEffect(() => {
    if (!activeSession || activeSession.isCompleted) return;
    if (activeSession.mode === 'HOJA_OMR_IMPRESA' && isOmrTimerPaused) return;

    const timer = setInterval(() => {
      setQuestionSecondsSpent(prev => prev + 1);
      setActiveSession(prev => {
        if (!prev) return null;
        if (prev.timeRemainingSeconds <= 1) {
          clearInterval(timer);
          const finishedSummary = ExamEngine.gradeSession({
            ...prev,
            timeRemainingSeconds: 0,
            isCompleted: true
          });
          onExamFinished(finishedSummary);
          return null;
        }

        const currentQ = prev.questions[prev.currentQuestionIndex];
        const nextAnswers = currentQ
          ? {
            ...prev.answers,
            [currentQ.id]: {
              ...prev.answers[currentQ.id],
              secondsSpent: (prev.answers[currentQ.id]?.secondsSpent || 0) + 1
            }
          }
          : prev.answers;

        const updated = {
          ...prev,
          answers: nextAnswers,
          timeRemainingSeconds: prev.timeRemainingSeconds - 1
        };
        ExamEngine.saveToStorage(updated);
        return updated;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [activeSession?.sessionId, activeSession?.isCompleted, activeSession?.mode, isOmrTimerPaused, onExamFinished]);

  const resolvedTarget = useMemo(() => {
    if (hideCareerSelector && initialCareerId) {
      return AcademicSearchService.resolveCareerAndInstitution(initialCareerId);
    }
    const inst =
      institutionsList.find(i => i.id === selectedInstId) || initialResolved.institution;
    const car = inst.careers.find(c => c.id === selectedCareerId) || inst.careers[0] || initialResolved.career;
    return { institution: inst, career: car };
  }, [hideCareerSelector, initialCareerId, institutionsList, selectedInstId, selectedCareerId, initialResolved]);

  const currentInstitution = resolvedTarget.institution;
  const currentCareer = resolvedTarget.career;

  const handleStartExam = async () => {
    const newSession = await ExamEngine.createSessionFromDb(currentCareer, 'DIGITAL');
    if (newSession.questions.length === 0) {
      alert('No hay preguntas activas en la base de datos para las materias de esta carrera.');
      return;
    }
    setShowFinishConfirm(false);
    setActiveSession(newSession);
  };

  const handleDownloadPrintableOmr = async () => {
    setIsGeneratingOmr(true);
    try {
      if (activeSession) {
        OmrExamSheetService.openPrintableOmrExam(
          currentInstitution.fullName,
          activeSession.career,
          activeSession.questions,
          activeSession.omrSheetCode
        );
        return;
      }
      const omrCode = OmrExamSheetService.generateOmrCode(currentCareer.id);
      const baseOmr = await ExamEngine.createSessionFromDb(currentCareer, 'HOJA_OMR_IMPRESA');
      if (baseOmr.questions.length === 0) {
        alert('No hay preguntas activas en la base de datos para generar la hoja OMR de esta carrera.');
        return;
      }
      const omrSession = { ...baseOmr, omrSheetCode: omrCode };
      ExamEngine.saveToStorage(omrSession);
      setIsOmrTimerPaused(false);
      setShowFinishConfirm(false);
      setActiveSession(omrSession);
      OmrExamSheetService.openPrintableOmrExam(
        currentInstitution.fullName,
        currentCareer,
        omrSession.questions,
        omrCode
      );
    } finally {
      setIsGeneratingOmr(false);
    }
  };

  const handleSelectOmrBubble = useCallback(
    (questionId: string, optionId: string | null, optionLabel: string | null) => {
      setActiveSession(prev => {
        if (!prev) return null;
        const currentAnswer = prev.answers[questionId];
        const elapsed = prev.totalDurationSeconds - prev.timeRemainingSeconds;
        const updated = {
          ...prev,
          answers: {
            ...prev.answers,
            [questionId]: {
              ...currentAnswer,
              selectedOptionId: optionId,
              selectedOptionLabel: optionLabel,
              answeredAtElapsedSeconds: elapsed
            }
          }
        };
        ExamEngine.saveToStorage(updated);
        return updated;
      });
    },
    []
  );

  const handleSelectOption = useCallback(
    (questionId: string, optionId: string, optionLabel: string) => {
      setActiveSession(prev => {
        if (!prev) return null;
        const currentAnswer = prev.answers[questionId];
        const elapsed = prev.totalDurationSeconds - prev.timeRemainingSeconds;
        const updated = {
          ...prev,
          answers: {
            ...prev.answers,
            [questionId]: {
              ...currentAnswer,
              selectedOptionId: optionId,
              selectedOptionLabel: optionLabel,
              answeredAtElapsedSeconds: elapsed
            }
          }
        };
        ExamEngine.saveToStorage(updated);
        return updated;
      });
    },
    []
  );

  const handleToggleFlag = useCallback((questionId: string) => {
    setActiveSession(prev => {
      if (!prev) return null;
      const currentAnswer = prev.answers[questionId];
      const updated = {
        ...prev,
        answers: {
          ...prev.answers,
          [questionId]: {
            ...currentAnswer,
            isFlaggedForReview: !currentAnswer.isFlaggedForReview
          }
        }
      };
      ExamEngine.saveToStorage(updated);
      return updated;
    });
  }, []);

  const goToQuestionIndex = useCallback((nextIndex: number) => {
    setActiveSession(prev => {
      if (!prev) return null;
      if (nextIndex < 0 || nextIndex >= prev.questions.length) return prev;
      const updated = { ...prev, currentQuestionIndex: nextIndex };
      ExamEngine.saveToStorage(updated);
      return updated;
    });
  }, []);

  // Atajos motrices de teclado (A-D / 1-4, F o Espacio para marcar, Flechas / Enter para navegar)
  useEffect(() => {
    if (!activeSession || activeSession.isCompleted || showFinishConfirm || activeSession.mode === 'HOJA_OMR_IMPRESA') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const targetTag = (event.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (targetTag === 'input' || targetTag === 'textarea' || targetTag === 'select') return;
      if (event.ctrlKey || event.altKey || event.metaKey) return;

      const currentQ = activeSession.questions[activeSession.currentQuestionIndex];
      if (!currentQ) return;

      const upper = event.key.toUpperCase();
      const letterMap: Record<string, string> = {
        A: 'A',
        '1': 'A',
        B: 'B',
        '2': 'B',
        C: 'C',
        '3': 'C',
        D: 'D',
        '4': 'D',
        E: 'E',
        '5': 'E'
      };

      const mappedLetter = letterMap[upper];
      if (mappedLetter) {
        const opt = currentQ.options.find(o => o.label.toUpperCase() === mappedLetter);
        if (opt) {
          event.preventDefault();
          handleSelectOption(currentQ.id, opt.id, opt.label);
        }
        return;
      }

      if (upper === 'F' || event.key === ' ') {
        event.preventDefault();
        handleToggleFlag(currentQ.id);
        return;
      }

      if (event.key === 'ArrowRight' || event.key === 'Enter') {
        if (activeSession.currentQuestionIndex < activeSession.questions.length - 1) {
          event.preventDefault();
          goToQuestionIndex(activeSession.currentQuestionIndex + 1);
        }
        return;
      }

      if (event.key === 'ArrowLeft') {
        if (activeSession.currentQuestionIndex > 0) {
          event.preventDefault();
          goToQuestionIndex(activeSession.currentQuestionIndex - 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSession, showFinishConfirm, handleSelectOption, handleToggleFlag, goToQuestionIndex]);

  const confirmAndGradeExam = () => {
    if (!activeSession) return;
    const summary = ExamEngine.gradeSession({
      ...activeSession,
      isCompleted: true
    });
    setShowFinishConfirm(false);
    setActiveSession(null);
    onExamFinished(summary);
  };

  const formatSeconds = (sec: number): string => {
    const mins = Math.floor(sec / 60);
    const remainingSecs = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(remainingSecs).padStart(2, '0')}`;
  };

  // Si no hay examen activo, pantalla de configuración y arranque
  if (!activeSession) {
    return (
      <div className="space-y-5 max-w-4xl mx-auto animate-fadeIn">
        <section className="relative overflow-hidden p-5 sm:p-7 rounded-3xl selah-card space-y-5">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400" />

          <header className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-800 dark:text-cyan-300 text-[11px] font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Simulador Oficial Cronometrado</span>
            </div>
            <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Rendir Simulacro Oficial
            </h1>
            <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
              Condiciones reales con cronómetro estricto, alerta anti-bloqueo de 90s y opción de cuadernillo PDF con Hoja Óptica OMR.
            </p>
          </header>

          {hideCareerSelector ? (
            <div className="p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 block">
                  Simulacro Calibrado:
                </span>
                <span className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white truncate block">
                  {currentCareer.careerName} ({currentInstitution.acronym})
                </span>
              </div>
              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                <span className="text-xs font-black text-amber-700 dark:text-amber-400">
                  Corte: ~{currentCareer.historicalCutoffScore} pts
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {currentCareer.typicalExamDurationMinutes} min
                </span>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="min-w-0">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1.5">
                  Institución Convocante:
                </label>
                <select
                  value={selectedInstId}
                  onChange={e => {
                    setSelectedInstId(e.target.value);
                    const inst = institutionsList.find(i => i.id === e.target.value);
                    if (inst && inst.careers[0]) setSelectedCareerId(inst.careers[0].id);
                  }}
                  className="w-full min-w-0 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs sm:text-sm rounded-2xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 font-medium"
                >
                  {institutionsList.map(i => (
                    <option key={i.id} value={i.id}>
                      {i.acronym} — {i.fullName} ({i.headquartersCity})
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-0">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1.5">
                  Carrera / Especialidad:
                </label>
                <select
                  value={selectedCareerId}
                  onChange={e => setSelectedCareerId(e.target.value)}
                  className="w-full min-w-0 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-xs sm:text-sm rounded-2xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 font-medium"
                >
                  {currentInstitution.careers.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.careerName} (Corte ~{c.historicalCutoffScore} pts)
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Información del Simulacro */}
          <div className="p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-slate-500 dark:text-slate-400 block font-medium">
                Tiempo Límite:
              </span>
              <strong className="text-slate-900 dark:text-white font-bold">
                {currentCareer.typicalExamDurationMinutes} minutos
              </strong>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block font-medium">
                Nota Mínima de Admisión:
              </span>
              <strong className="text-cyan-700 dark:text-cyan-300 font-extrabold">
                {currentCareer.historicalCutoffScore} / 100
              </strong>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block font-medium">
                Dificultad Oficial:
              </span>
              <Badge
                text={currentCareer.admissionDifficulty}
                variant={currentCareer.admissionDifficulty === 'EXTREMA' ? 'red' : 'gold'}
              />
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block font-medium">Formato:</span>
              <span className="text-slate-600 dark:text-slate-300 font-semibold">
                Digital + Hoja OMR 2B
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={handleStartExam}
              className="w-full py-3.5 rounded-xl font-black text-slate-950 text-sm bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 hover:brightness-110 transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Comenzar Simulacro Digital</span>
            </button>

            <button
              type="button"
              disabled={isGeneratingOmr}
              onClick={handleDownloadPrintableOmr}
              className="w-full py-3.5 rounded-xl font-bold text-slate-800 dark:text-cyan-200 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-cyan-500/40 hover:border-cyan-400 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Printer className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span>
                {isGeneratingOmr
                  ? 'Preparando Cuadernillo + Hoja OMR...'
                  : 'Modo Papel Real + Hoja de Burbujas OMR'}
              </span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  // Si el estudiante inició Modo Papel Real + Hoja Óptica OMR, mostrar Reloj de Pared + Plantilla de Burbujas
  if (activeSession.mode === 'HOJA_OMR_IMPRESA') {
    return (
      <OmrBubbleSheetGrader
        session={activeSession}
        isTimerPaused={isOmrTimerPaused}
        onTogglePauseTimer={() => setIsOmrTimerPaused(prev => !prev)}
        onSelectBubble={handleSelectOmrBubble}
        onReprintPdf={handleDownloadPrintableOmr}
        onGradeOmrSheet={confirmAndGradeExam}
        onCancelSession={() => {
          ExamEngine.clearStorage();
          setActiveSession(null);
        }}
      />
    );
  }

  // Vista de Examen Activo (Runner)
  const currentQIndex = activeSession.currentQuestionIndex;
  const currentQuestion = activeSession.questions[currentQIndex];
  const currentAnswer = activeSession.answers[currentQuestion.id];
  const answeredCount = Object.values(activeSession.answers).filter(
    a => a.selectedOptionId !== null
  ).length;
  const isTimeCritical = activeSession.timeRemainingSeconds < 300;
  const showAntiBlockBanner =
    questionSecondsSpent >= ANTI_BLOCK_THRESHOLD_SECONDS &&
    dismissedBlockAlertForQId !== currentQuestion.id;

  return (
    <div className="space-y-4 max-w-5xl mx-auto animate-fadeIn">
      {/* Top Banner: Cronómetro & Progreso */}
      <div className="selah-glass border border-slate-200/90 dark:border-slate-800 rounded-2xl sm:rounded-3xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2.5 shadow-lg sticky top-14 z-20">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-xs font-black uppercase tracking-wider text-cyan-700 dark:text-cyan-400 hidden sm:inline truncate max-w-[180px]">
            {activeSession.career.careerName}
          </span>
          <span className="text-xs text-slate-600 dark:text-slate-300">
            Preg.{' '}
            <strong className="text-slate-900 dark:text-white font-extrabold text-sm">
              {currentQIndex + 1}
            </strong>
            /{activeSession.questions.length}
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            ({answeredCount} hechas)
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={handleDownloadPrintableOmr}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-cyan-300 hover:border-cyan-400 hidden sm:inline-flex items-center gap-1.5"
            title="Imprimir cuadernillo y hoja óptica OMR"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Hoja OMR</span>
          </button>

          {/* Timer global */}
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-mono font-bold text-xs sm:text-sm ${isTimeCritical
              ? 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300 animate-pulse'
              : 'bg-cyan-500/10 border-cyan-500/35 text-cyan-800 dark:text-cyan-300'
              }`}
          >
            <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>{formatSeconds(activeSession.timeRemainingSeconds)}</span>
          </div>

          <button
            type="button"
            onClick={() => setShowFinishConfirm(true)}
            className="px-3.5 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-emerald-500 to-teal-400 hover:brightness-105 text-slate-950 transition-all shadow-xs"
          >
            Entregar
          </button>
        </div>
      </div>

      {/* Confirmación integrada unificada Claro/Oscuro */}
      {showFinishConfirm && (
        <div className="selah-card border-emerald-500/50 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs animate-fadeIn">
          <div>
            <strong className="text-sm text-emerald-700 dark:text-emerald-300 block">
              ¿Deseas entregar y calificar tu simulacro ahora?
            </strong>
            <span className="text-slate-600 dark:text-slate-300">
              Has respondido <strong>{answeredCount}</strong> de{' '}
              <strong>{activeSession.questions.length}</strong> preguntas.
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowFinishConfirm(false)}
              className="flex-1 sm:flex-initial px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold"
            >
              Seguir revisando
            </button>
            <button
              type="button"
              onClick={confirmAndGradeExam}
              className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black"
            >
              Sí, Calificar
            </button>
          </div>
        </div>
      )}

      {/* Detector de Fricción Temporal (Alerta Anti-Bloqueo > 90s) */}
      {showAntiBlockBanner && (
        <div className="bg-amber-50 dark:bg-amber-950/70 border border-amber-400 dark:border-amber-500/60 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-md">
          <div className="flex items-start sm:items-center gap-2.5 text-amber-900 dark:text-amber-200">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong>Alerta Anti-Bloqueo ({questionSecondsSpent}s en este reactivo):</strong> En un examen oficial no conviene pasar de 90s en una sola pregunta. Márcala para revisión y asegura primero los puntos rápidos.
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {currentQIndex < activeSession.questions.length - 1 && (
              <button
                type="button"
                onClick={() => {
                  if (!currentAnswer.isFlaggedForReview) {
                    handleToggleFlag(currentQuestion.id);
                  }
                  goToQuestionIndex(currentQIndex + 1);
                }}
                className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black"
              >
                🚩 Marcar y Pasar →
              </button>
            )}
            <button
              type="button"
              onClick={() => setDismissedBlockAlertForQId(currentQuestion.id)}
              className="px-2.5 py-1.5 rounded-xl bg-white/70 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold"
            >
              Ocultar
            </button>
          </div>
        </div>
      )}

      {/* Main Question Card & Navigation Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Question Card */}
        <div className="lg:col-span-8 min-w-0 selah-card rounded-3xl p-4 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-300 dark:border-slate-700/60">
            <span className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider">
              Materia:{' '}
              <strong className="text-cyan-700 dark:text-cyan-300">
                {currentQuestion.subjectName}
              </strong>{' '}
              {currentQuestion.topic ? `(${currentQuestion.topic})` : ''}
            </span>

            <div className="flex items-center gap-2">
              <span
                className={`text-[11px] font-mono px-2 py-0.5 rounded-md border ${questionSecondsSpent >= ANTI_BLOCK_THRESHOLD_SECONDS
                  ? 'bg-amber-100 dark:bg-amber-950/60 border-amber-400 text-amber-800 dark:text-amber-300 font-bold'
                  : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                  }`}
                title="Tiempo invertido en esta pregunta"
              >
                ⏱️ {questionSecondsSpent}s
              </span>

              <button
                type="button"
                onClick={() => handleToggleFlag(currentQuestion.id)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${currentAnswer.isFlaggedForReview
                  ? 'bg-amber-50 dark:bg-amber-950/70 border-amber-300 dark:border-amber-500 text-amber-800 dark:text-amber-300'
                  : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-200'
                  }`}
              >
                <Flag
                  className={`w-3.5 h-3.5 ${currentAnswer.isFlaggedForReview ? 'fill-current' : ''}`}
                />
                <span>
                  {currentAnswer.isFlaggedForReview ? 'Revisión Marcada' : 'Marcar (F)'}
                </span>
              </button>
            </div>
          </div>

          {/* Lectura Base Oficial (si la pregunta tiene lectura asociada) */}
          {currentQuestion.readingContentMarkdown && (
            <ReadingPassageBox
              title={currentQuestion.readingTitle}
              content={currentQuestion.readingContentMarkdown}
              source={currentQuestion.readingSource}
              pageReference={currentQuestion.readingPage}
            />
          )}

          {/* Statement */}
          <div className="text-base text-slate-900 dark:text-slate-100 font-medium leading-relaxed space-y-3">
            <MathRenderer text={currentQuestion.questionLatex} />
            {currentQuestion.diagramImageUrl && (
              <div className="flex justify-center pt-1">
                <QuestionDiagramImage
                  src={currentQuestion.diagramImageUrl}
                  alt={`Gráfico de ${currentQuestion.topic || 'pregunta'}`}
                />
              </div>
            )}
          </div>

          {/* Options */}
          <div className="space-y-3 pt-2">
            {currentQuestion.options.map(opt => {
              const isSelected = currentAnswer.selectedOptionId === opt.id;

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOption(currentQuestion.id, opt.id, opt.label)}
                  className={`w-full p-4 rounded-xl border text-left flex items-start gap-3 transition-all ${isSelected
                    ? 'bg-cyan-50 dark:bg-cyan-950/70 border-cyan-500 dark:border-cyan-400 text-cyan-950 dark:text-cyan-200 shadow-md shadow-cyan-500/10'
                    : 'bg-white/80 dark:bg-slate-900/60 border-slate-300 dark:border-slate-700/70 hover:border-slate-500 text-slate-700 dark:text-slate-200'
                    }`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border ${isSelected
                      ? 'bg-cyan-400 text-slate-950 border-cyan-400'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-300 dark:border-slate-700'
                      }`}
                  >
                    {opt.label}
                  </span>
                  <div className="text-sm flex-1 font-medium">
                    <MathRenderer text={opt.textLatex} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Nav Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-300 dark:border-slate-700/60">
            <button
              type="button"
              disabled={currentQIndex === 0}
              onClick={() => goToQuestionIndex(currentQIndex - 1)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 disabled:opacity-30 text-slate-700 dark:text-white transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Anterior (←)</span>
            </button>

            <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
              <Keyboard className="w-3.5 h-3.5 text-cyan-500" />
              <span>Atajos: A-D / 1-4 marcar • F bandera • ← → navegar</span>
            </span>

            <button
              type="button"
              disabled={currentQIndex === activeSession.questions.length - 1}
              onClick={() => goToQuestionIndex(currentQIndex + 1)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-500 hover:bg-cyan-400 disabled:opacity-30 text-slate-950 font-bold transition-all shadow-md shadow-cyan-500/10"
            >
              <span>Siguiente (→)</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right: Question Navigation Matrix */}
        <div className="lg:col-span-4 min-w-0 selah-card rounded-3xl p-4 sm:p-5 space-y-4 h-fit">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
            Grilla de Navegación ({activeSession.questions.length} preguntas)
          </span>

          <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-5 gap-1.5 sm:gap-2">
            {activeSession.questions.map((q, idx) => {
              const ans = activeSession.answers[q.id];
              const isCurrent = idx === currentQIndex;
              const isAnswered = ans.selectedOptionId !== null;
              const isFlagged = ans.isFlaggedForReview;

              let btnStyle =
                'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400';
              if (isCurrent) {
                btnStyle =
                  'ring-2 ring-cyan-400 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-extrabold';
              } else if (isFlagged) {
                btnStyle =
                  'bg-amber-100 dark:bg-amber-950/70 border-amber-300 dark:border-amber-500 text-amber-800 dark:text-amber-300 font-bold';
              } else if (isAnswered) {
                btnStyle =
                  'bg-cyan-100 dark:bg-cyan-950/60 border-cyan-300 dark:border-cyan-700 text-cyan-800 dark:text-cyan-300 font-bold';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => goToQuestionIndex(idx)}
                  className={`h-10 rounded-xl border text-xs flex items-center justify-center transition-all ${btnStyle}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-300 dark:border-slate-700/60 space-y-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-cyan-100 dark:bg-cyan-950/60 border border-cyan-300 dark:border-cyan-700 inline-block" />
              <span>Respondida</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-amber-100 dark:bg-amber-950/70 border border-amber-300 dark:border-amber-500 inline-block" />
              <span>Marcada para revisión</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 inline-block" />
              <span>Pendiente</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
