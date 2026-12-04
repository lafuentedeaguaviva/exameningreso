import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { StudyChallenge } from '../../types/challenges';
import { QuestionOption } from '../../types/questions';
import { MathRenderer } from '../socratic/MathRenderer';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import { ReadingPassageBox } from '../exam/ReadingPassageBox';
import { PredefinedTutorPanel } from './PredefinedTutorPanel';
import { Badge, BadgeVariant } from '../common/Badge';
import { SpeakTextButton } from '../common/SpeakTextButton';
import { ChallengeRoadmapEngine } from '../../domain/services/challengeRoadmapEngine';
import { TrapNotebookService } from '../../domain/services/trapNotebookService';
import { FormulaAndFlashcardDeckService } from '../../domain/services/formulaAndFlashcardDeckService';
import { ReadingComprehensionHelperService } from '../../domain/services/readingComprehensionHelperService';
import {
  X,
  Sparkles,
  Lightbulb,
  Trophy,
  Flame,
  BookOpenCheck,
  AlertTriangle,
  Clock,
  ShieldCheck,
  RotateCcw,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  Zap
} from 'lucide-react';

interface InteractiveChallengeModalProps {
  readonly challenge: StudyChallenge | null;
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onCompleteChallenge: (challengeId: string) => void;
  readonly onNextChallenge?: () => void;
  readonly hasNextChallenge?: boolean;
  readonly dailyCompletedCount?: number;
  readonly dailyGoalCount?: number;
}

export const InteractiveChallengeModal: React.FC<InteractiveChallengeModalProps> = ({
  challenge,
  isOpen,
  onClose,
  onCompleteChallenge,
  onNextChallenge,
  hasNextChallenge = false,
  dailyCompletedCount = 0,
  dailyGoalCount = 5
}) => {
  if (!isOpen || !challenge) return null;

  const initialQuestion = challenge.questions[0];

  // Estados de navegación amigable de 5 Pasos: 1. Problema -> 2. Solución -> 3. Tip -> 4. Tu Turno -> 5. Dominio Comprobado
  const [activeTab, setActiveTab] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [maxUnlockedTab, setMaxUnlockedTab] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Lista de hasta 5 ejercicios similares para la fase "Tu Turno"
  const similarQuestions = useMemo(() => {
    return ChallengeRoadmapEngine.getSimilarQuestionsForChallenge(challenge, 5);
  }, [challenge.id]);

  const [currentSimilarIndex, setCurrentSimilarIndex] = useState<number>(0);
  const [completedSimilarCount, setCompletedSimilarCount] = useState<number>(0);

  const currentVerificationQuestion =
    similarQuestions[currentSimilarIndex] || challenge.verificationQuestion || initialQuestion;

  // Estados de la Fase 1 y 2 (Problema Inicial + Solución)
  const [selectedOption, setSelectedOption] = useState<QuestionOption | null>(null);
  const [isAnswerConfirmed, setIsAnswerConfirmed] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [showSocraticChat, setShowSocraticChat] = useState<boolean>(false);
  const [showFormulaHelper, setShowFormulaHelper] = useState<boolean>(false);

  const unlockedFlashcardPreview = useMemo(
    () => FormulaAndFlashcardDeckService.buildCardFromChallenge(challenge, { isUnlockedOverride: true }),
    [challenge]
  );

  const readingSkillTip = useMemo(
    () =>
      ReadingComprehensionHelperService.isReadingQuestion(initialQuestion)
        ? ReadingComprehensionHelperService.classifyReadingSkill(initialQuestion)
        : null,
    [initialQuestion]
  );

  const detectedExtremeTraps = useMemo(
    () =>
      readingSkillTip
        ? ReadingComprehensionHelperService.detectExtremeTrapWordsInOptions(initialQuestion.options)
        : [],
    [readingSkillTip, initialQuestion.options]
  );

  const evidenceSentence = useMemo(() => {
    if (!initialQuestion.readingContentMarkdown) return null;
    const correctOpt = initialQuestion.options.find(o => o.isCorrect);
    return ReadingComprehensionHelperService.findEvidenceSentence(
      initialQuestion.readingContentMarkdown,
      initialQuestion.questionLatex,
      correctOpt?.textLatex || ''
    );
  }, [initialQuestion]);

  // Estados de la Fase 3 y 4 (Tip de Examen y Tu Turno con cronómetro de 90s)
  const [isInVerificationPhase, setIsInVerificationPhase] = useState<boolean>(false);
  const [showVerificationSalvavidas, setShowVerificationSalvavidas] = useState<boolean>(false);
  const [verificationSelectedOption, setVerificationSelectedOption] = useState<QuestionOption | null>(null);
  const [isVerificationConfirmed, setIsVerificationConfirmed] = useState<boolean>(false);
  const [isVerificationCorrect, setIsVerificationCorrect] = useState<boolean>(false);
  const [verificationSecondsLeft, setVerificationSecondsLeft] = useState<number>(90);
  const [challengeSecondsElapsed, setChallengeSecondsElapsed] = useState<number>(0);
  const [isChallengeCompleted, setIsChallengeCompleted] = useState<boolean>(false);

  // Reiniciar estados cada vez que cambia el reto activo
  useEffect(() => {
    setActiveTab(1);
    setMaxUnlockedTab(1);
    setCurrentSimilarIndex(0);
    setCompletedSimilarCount(0);
    setSelectedOption(null);
    setIsAnswerConfirmed(false);
    setIsCorrect(false);
    setShowSocraticChat(false);
    setIsInVerificationPhase(false);
    setShowVerificationSalvavidas(false);
    setVerificationSelectedOption(null);
    setIsVerificationConfirmed(false);
    setIsVerificationCorrect(false);
    setVerificationSecondsLeft(90);
    setChallengeSecondsElapsed(0);
    setIsChallengeCompleted(false);
  }, [challenge.id]);

  // Cronómetro general del Reto Mashal (Estándar 5 min = 300s)
  useEffect(() => {
    if (isChallengeCompleted) return;
    const interval = setInterval(() => {
      setChallengeSecondsElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isChallengeCompleted, challenge.id]);

  // Timer para el Reactivo de Comprobación de 90s
  useEffect(() => {
    let timer: any;
    if (isInVerificationPhase && !isVerificationConfirmed && verificationSecondsLeft > 0) {
      timer = setInterval(() => {
        setVerificationSecondsLeft(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isInVerificationPhase, isVerificationConfirmed, verificationSecondsLeft]);

  // Al confirmar la opción del problema: avanzamos a la Solución y explicamos las trampas
  const handleConfirmOption = async () => {
    if (!selectedOption || !initialQuestion) return;

    setIsAnswerConfirmed(true);
    setMaxUnlockedTab((prev) => Math.max(prev, 2) as 1 | 2 | 3 | 4 | 5);
    setActiveTab(2);

    if (selectedOption.isCorrect) {
      setIsCorrect(true);
    } else {
      setIsCorrect(false);

      // Registrar trampa detectada en el Cuaderno Inteligente
      const correctOpt = initialQuestion.options.find(o => o.isCorrect);
      TrapNotebookService.recordTrapFall({
        challengeId: challenge.id,
        challengeTitle: challenge.title,
        familyConceptId: challenge.familyConceptId,
        subjectCode: challenge.subjectCode,
        subjectName: challenge.subjectName,
        questionLatex: initialQuestion.questionLatex,
        chosenOptionId: selectedOption.id,
        chosenOptionText: selectedOption.textLatex,
        correctOptionId: correctOpt?.id || 'A',
        correctOptionText: correctOpt?.textLatex || '',
        trapExplanation: selectedOption.explanationLatex || initialQuestion.trapAnalysis || challenge.keyTakeaway,
        ruleOfGold: challenge.microLessonSummaryLatex
      });
    }
  };

  const handleGoToTip = () => {
    setMaxUnlockedTab((prev) => Math.max(prev, 3) as 1 | 2 | 3 | 4 | 5);
    setActiveTab(3);
  };

  const handleGoToTuTurno = () => {
    setIsInVerificationPhase(true);
    setMaxUnlockedTab((prev) => Math.max(prev, 4) as 1 | 2 | 3 | 4 | 5);
    setActiveTab(4);
  };

  // Confirmar el Reactivo de Comprobación Técnica
  const handleConfirmVerification = () => {
    if (!verificationSelectedOption || !currentVerificationQuestion) return;

    setIsVerificationConfirmed(true);
    if (verificationSelectedOption.isCorrect) {
      setIsVerificationCorrect(true);
      setCompletedSimilarCount((prev) => Math.max(prev, currentSimilarIndex + 1));
      setMaxUnlockedTab(5);
      setIsChallengeCompleted(true);
      onCompleteChallenge(challenge.id);
    } else {
      setIsVerificationCorrect(false);

      // Registrar trampa del ejercicio similar en el Cuaderno Inteligente
      const correctOpt = currentVerificationQuestion.options.find(o => o.isCorrect);
      TrapNotebookService.recordTrapFall({
        challengeId: `${challenge.id}-sim-${currentSimilarIndex + 1}`,
        challengeTitle: `${challenge.title} (Similar #${currentSimilarIndex + 1})`,
        familyConceptId: challenge.familyConceptId,
        subjectCode: challenge.subjectCode,
        subjectName: challenge.subjectName,
        questionLatex: currentVerificationQuestion.questionLatex,
        chosenOptionId: verificationSelectedOption.id,
        chosenOptionText: verificationSelectedOption.textLatex,
        correctOptionId: correctOpt?.id || 'A',
        correctOptionText: correctOpt?.textLatex || '',
        trapExplanation: verificationSelectedOption.explanationLatex || currentVerificationQuestion.trapAnalysis || challenge.keyTakeaway,
        ruleOfGold: challenge.microLessonSummaryLatex
      });
    }
  };

  const handleNextSimilarQuestion = () => {
    if (currentSimilarIndex < similarQuestions.length - 1) {
      setCurrentSimilarIndex((prev) => prev + 1);
      setVerificationSelectedOption(null);
      setIsVerificationConfirmed(false);
      setIsVerificationCorrect(false);
      setVerificationSecondsLeft(90);
      setShowVerificationSalvavidas(false);
    } else {
      handleGoToDominioComprobado();
    }
  };

  const handleGoToDominioComprobado = () => {
    setMaxUnlockedTab(5);
    setActiveTab(5);
    setIsChallengeCompleted(true);
    onCompleteChallenge(challenge.id);
  };

  const handleRetryVerification = () => {
    setVerificationSelectedOption(null);
    setIsVerificationConfirmed(false);
    setIsVerificationCorrect(false);
    setVerificationSecondsLeft(90);
  };

  const getPriorityBadge = (p: string): { text: string; variant: BadgeVariant } => {
    switch (p) {
      case 'CRITICA':
        return { text: 'Materia Crítica (+pts)', variant: 'red' };
      case 'INTERMEDIA':
        return { text: 'Refuerzo Intermedio', variant: 'gold' };
      default:
        return { text: 'Mantenimiento Activo', variant: 'cyan' };
    }
  };

  const formatElapsed = (sec: number): string => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')} / 5:00 min`;
  };

  const modalContent = (
    <div className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-5 animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-800 rounded-t-3xl sm:rounded-3xl max-w-3xl w-full max-h-[93dvh] flex flex-col shadow-2xl overflow-hidden animate-sheetUp">
        {/* Encabezado */}
        <header className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-cyan-50 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-800 flex items-center justify-center font-bold shrink-0">
                #{challenge.orderIndex}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-black uppercase text-cyan-700 dark:text-cyan-400 tracking-wider">
                    {challenge.subjectName}
                  </span>
                  <Badge
                    text={getPriorityBadge(challenge.priorityLevel).text}
                    variant={getPriorityBadge(challenge.priorityLevel).variant}
                  />
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-cyan-500" />
                    <span>{formatElapsed(challengeSecondsElapsed)}</span>
                  </span>
                  {activeTab < 5 && (
                    <button
                      type="button"
                      onClick={() => setShowFormulaHelper(prev => !prev)}
                      className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/70 dark:hover:bg-amber-900 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700/60 transition-colors"
                      title="Consultar fórmula de entrenamiento (solo disponible en retos, oculta en simulacro oficial)"
                    >
                      📐 {showFormulaHelper ? 'Ocultar Fórmula' : 'Ver Fórmula del Tema'}
                    </button>
                  )}
                </div>
                <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white truncate">
                  {challenge.title}
                </h2>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {showFormulaHelper && activeTab < 5 && (
            <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-600/50 text-xs space-y-1 animate-fadeIn">
              <div className="flex items-center justify-between text-[11px] font-black text-amber-900 dark:text-amber-300">
                <span>📐 Consulta de Mi Formulario (Permitida en Entrenamiento • Oculta en Examen Oficial):</span>
                <button
                  type="button"
                  onClick={() => setShowFormulaHelper(false)}
                  className="text-amber-700 dark:text-amber-400 underline"
                >
                  Cerrar
                </button>
              </div>
              <div className="text-slate-800 dark:text-slate-100 font-semibold leading-relaxed">
                <MathRenderer text={challenge.microLessonSummaryLatex} />
              </div>
            </div>
          )}

          {/* Barra de 5 Pasos: Problema -> Solución -> Tip -> Tu Turno -> Dominio Comprobado */}
          <div className="grid grid-cols-5 gap-1 sm:gap-1.5 text-[9px] sm:text-[10px] font-black">
            {[
              { step: 1 as const, label: '1. Problema', shortLabel: '1. Problema' },
              { step: 2 as const, label: '2. Solución', shortLabel: '2. Solución' },
              { step: 3 as const, label: '3. Tip de Examen', shortLabel: '3. Tip' },
              { step: 4 as const, label: '4. Tu Turno', shortLabel: '4. Tu Turno' },
              { step: 5 as const, label: '5. Dominio Comprobado', shortLabel: '5. Dominio' }
            ].map((s) => {
              const isCurrent = activeTab === s.step;
              const isUnlocked = s.step <= maxUnlockedTab;
              return (
                <button
                  key={s.step}
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => setActiveTab(s.step)}
                  className={`py-1.5 px-1 sm:px-2 rounded-lg text-center border truncate transition-all ${isCurrent
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-sm font-black'
                    : isUnlocked
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/25 cursor-pointer font-bold'
                      : 'bg-white dark:bg-slate-900 text-slate-400 border-slate-200 dark:border-slate-800 opacity-60 cursor-not-allowed'
                    }`}
                >
                  <span className="hidden sm:inline">{s.label}</span>
                  <span className="sm:hidden">{s.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Cuerpo con Scroll */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* ========================================================= */}
          {/* PASO 1: PROBLEMA                                          */}
          {/* ========================================================= */}
          {activeTab === 1 && (
            <div className="space-y-4 animate-fadeIn">
              {initialQuestion.readingContentMarkdown && (
                <ReadingPassageBox
                  title={initialQuestion.readingTitle}
                  content={initialQuestion.readingContentMarkdown}
                  source={initialQuestion.readingSource}
                  pageReference={initialQuestion.readingPage}
                  showPracticeTools={true}
                />
              )}

              <div className="p-4 bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-2xl space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-bold flex items-center gap-1.5 text-cyan-700 dark:text-cyan-400">
                    <Sparkles className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                    <span>📝 Pregunta de Examen:</span>
                  </span>
                  <SpeakTextButton
                    speechKey={`reto-q-${initialQuestion.id}`}
                    text={`${initialQuestion.questionLatex}. Opciones: ${initialQuestion.options
                      .map(o => `Inciso ${o.label}: ${o.textLatex}`)
                      .join('. ')}`}
                    labelIdle="Escuchar pregunta"
                  />
                </div>
                <div className="text-sm sm:text-base text-slate-900 dark:text-slate-100 font-semibold leading-relaxed">
                  <MathRenderer text={initialQuestion.questionLatex} />
                </div>
                {initialQuestion.diagramImageUrl && (
                  <div className="mt-3 flex justify-center">
                    <QuestionDiagramImage
                      src={initialQuestion.diagramImageUrl}
                      alt="Diagrama del reto"
                      className="max-h-52 w-auto rounded-2xl bg-white p-2 border border-slate-200 dark:border-slate-700 shadow-xs"
                    />
                  </div>
                )}
              </div>

              {/* Opciones de Respuesta */}
              <div className="space-y-2.5">
                {initialQuestion.options.map((opt) => {
                  const isSelected = selectedOption?.id === opt.id;
                  let optStyle = 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-700';

                  if (isAnswerConfirmed) {
                    if (opt.isCorrect) {
                      optStyle = 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500/70 text-emerald-900 dark:text-emerald-200';
                    } else if (isSelected) {
                      optStyle = 'bg-rose-50 dark:bg-rose-950/60 border-rose-500/70 text-rose-900 dark:text-rose-200';
                    } else {
                      optStyle = 'bg-slate-50 dark:bg-slate-950/30 border-slate-200 dark:border-slate-900 text-slate-500 dark:text-slate-600';
                    }
                  } else if (isSelected) {
                    optStyle = 'bg-cyan-50 dark:bg-cyan-950/70 border-cyan-500 dark:border-cyan-400 text-cyan-950 dark:text-cyan-200 shadow-md shadow-cyan-500/10';
                  }

                  return (
                    <button
                      key={opt.id}
                      disabled={isAnswerConfirmed}
                      onClick={() => setSelectedOption(opt)}
                      className={`w-full p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all ${optStyle}`}
                    >
                      <span className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border ${isSelected ? 'bg-cyan-400 text-slate-950 border-cyan-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-300 dark:border-slate-700'
                        }`}>
                        {opt.label}
                      </span>
                      <div className="text-xs sm:text-sm flex-1">
                        <MathRenderer text={opt.textLatex} />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Botón de Confirmación o Avance */}
              {!isAnswerConfirmed ? (
                <button
                  type="button"
                  onClick={handleConfirmOption}
                  disabled={!selectedOption}
                  className="w-full py-3.5 rounded-xl font-black text-sm bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 hover:brightness-110 disabled:opacity-40 transition-all shadow-md shadow-cyan-500/20 flex items-center justify-center gap-2"
                >
                  <span>Comprobar mi Respuesta</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="pt-2 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    Respuesta registrada. Revisa la solución explicada.
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTab(2)}
                    className="py-3 px-5 rounded-xl font-black text-xs bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 hover:brightness-110 shadow-md shadow-cyan-500/20 flex items-center gap-2"
                  >
                    <span>Ver Solución Explicada</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* PASO 2: SOLUCIÓN Y TRAMPAS EXPLICADAS                     */}
          {/* ========================================================= */}
          {activeTab === 2 && (
            <div className="space-y-4 animate-fadeIn">
              {/* Banner de resultado */}
              <div className={`p-4 rounded-2xl border text-xs sm:text-sm font-bold flex items-center justify-between gap-3 ${isCorrect
                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 text-emerald-800 dark:text-emerald-200'
                : 'bg-rose-50 dark:bg-rose-950/50 border-rose-400 text-rose-800 dark:text-rose-200'
                }`}>
                <div className="flex items-center gap-2">
                  <span className="text-base">{isCorrect ? '✅' : '⚠️'}</span>
                  <span>
                    {isCorrect
                      ? '¡Excelente deducción! Tu respuesta fue correcta. Revisa el análisis para afianzar el criterio:'
                      : '¡Cuidado con la trampa! Caíste en un distractor clásico. Revisa abajo por qué fallan los demás:'}
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/80 dark:bg-slate-900 text-[10px] font-black shrink-0">
                  Paso 2 de 4
                </span>
              </div>

              {/* Explicación de Opciones y Trampas Descartadas */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Explicación Paso a Paso de las Opciones:</span>
                  </span>
                  <SpeakTextButton
                    speechKey={`reto-sol-${initialQuestion.id}`}
                    text={`${initialQuestion.trapAnalysis
                      ? `Atención con la trampa: ${initialQuestion.trapAnalysis}. `
                      : ''
                      }${initialQuestion.options
                        .map(
                          o =>
                            `Inciso ${o.label}: ${o.isCorrect ? 'Correcta.' : 'Trampa descartada.'} ${o.explanationLatex || o.textLatex
                            }`
                        )
                        .join('. ')}`}
                    labelIdle="Escuchar solución"
                  />
                </div>

                {initialQuestion.trapAnalysis && (
                  <p className="text-xs text-rose-800 dark:text-rose-300/90 bg-rose-50 dark:bg-rose-950/30 p-2.5 rounded-xl border border-rose-200 dark:border-rose-900/40 leading-relaxed">
                    ⚠️ <strong>¿Dónde está la trampa?:</strong> {initialQuestion.trapAnalysis}
                  </p>
                )}

                <div className="space-y-2">
                  {initialQuestion.options.map((opt) => (
                    <div
                      key={opt.id}
                      className={`p-3 rounded-xl border text-xs flex items-start gap-2.5 ${opt.isCorrect
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-600/50 text-emerald-900 dark:text-emerald-200'
                        : 'bg-white/80 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-300'
                        }`}
                    >
                      <span className={`w-5 h-5 rounded-md flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5 ${opt.isCorrect ? 'bg-emerald-500 text-slate-950' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                        }`}>
                        {opt.label}
                      </span>
                      <div className="space-y-1 flex-1">
                        <span className={!opt.isCorrect ? 'line-through text-slate-500 dark:text-slate-400' : 'font-bold text-slate-900 dark:text-white'}>
                          <MathRenderer text={opt.textLatex} />
                        </span>
                        {opt.explanationLatex && (
                          <p className={`text-[11px] leading-relaxed ${opt.isCorrect ? 'text-emerald-700 dark:text-emerald-300 font-medium' : 'text-slate-500 dark:text-slate-400'}`}>
                            {opt.isCorrect ? '✔️ Clave Correcta: ' : '❌ Trampa Descartada: '}
                            {opt.explanationLatex}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Frase Evidencia resaltada dentro del artículo oficial */}
              {initialQuestion.readingContentMarkdown && evidenceSentence && (
                <ReadingPassageBox
                  title={initialQuestion.readingTitle}
                  content={initialQuestion.readingContentMarkdown}
                  source={initialQuestion.readingSource}
                  pageReference={initialQuestion.readingPage}
                  highlightEvidenceSentence={evidenceSentence}
                  defaultExpanded={false}
                />
              )}

              {/* Botón para consultar al profesor virtual */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowSocraticChat(!showSocraticChat)}
                  className="w-full py-2.5 px-4 rounded-xl font-bold text-xs border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-cyan-700 dark:text-cyan-300 flex items-center justify-center gap-1.5 transition-all shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{showSocraticChat ? 'Ocultar a Azriel (Tu Ayudante)' : '¿Te quedó alguna duda? Pregúntale a Azriel 🧑‍🎓'}</span>
                </button>
              </div>

              {/* Panel del Profesor Virtual con Preguntas Predefinidas ($0 Tokens + Supabase) */}
              {showSocraticChat && (
                <PredefinedTutorPanel
                  challenge={challenge}
                  question={initialQuestion}
                  selectedOption={selectedOption}
                />
              )}

              {/* Botón Principal para ir al Paso 3: Tip */}
              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab(1)}
                  className="px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                >
                  ← Ver Pregunta
                </button>
                <button
                  type="button"
                  onClick={handleGoToTip}
                  className="flex-1 py-3.5 px-4 rounded-xl font-black text-xs sm:text-sm bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
                >
                  <span>Ver Tip de Examen y Ejemplo →</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* PASO 3: TIP DE EXAMEN Y EJEMPLO DE LA VIDA REAL           */}
          {/* ========================================================= */}
          {activeTab === 3 && (
            <div className="space-y-4 animate-fadeIn">
              {/* Tarjeta 1: Ejemplo de la vida real */}
              <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-600/50 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-black text-xs sm:text-sm">
                    <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                    <span>💡 Ejemplo Fácil de la Vida Real (Mashal):</span>
                  </div>
                  <SpeakTextButton
                    speechKey={`reto-mashal-${challenge.id}`}
                    text={`Analogía práctica: ${challenge.mashalAnalogia ||
                      'Imagina un caso de la vida diaria para comprender el principio intuitivo.'
                      }. Tip secreto de examen: ${challenge.trucoExamen ||
                      challenge.keyTakeaway ||
                      'Desconfía de opciones con palabras absolutas y verifica siempre las unidades de medida.'
                      }`}
                    labelIdle="Escuchar Mashal y Tip"
                  />
                </div>
                <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  <MathRenderer
                    text={
                      challenge.mashalAnalogia ||
                      'Imagina un caso de la vida diaria: si comprimes un espacio a la mitad, las partículas chocan con el doble de frecuencia; el esfuerzo y la presión no desaparecen, se concentran.'
                    }
                  />
                </div>
              </div>

              {/* Tarjeta 2: Tip Secreto de Examen */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-cyan-50 via-teal-50 to-white dark:from-cyan-950/50 dark:via-slate-900 dark:to-slate-900 border border-cyan-300 dark:border-cyan-500/50 space-y-2 shadow-sm">
                <div className="flex items-center gap-2 text-cyan-800 dark:text-cyan-300 font-black text-xs sm:text-sm">
                  <Zap className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                  <span>⚡ Tip Secreto para Responder en Segundos:</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 font-bold leading-relaxed">
                  {challenge.trucoExamen || challenge.keyTakeaway || 'Desconfía de opciones con palabras absolutas y verifica siempre las unidades de medida.'}
                </p>
              </div>

              {/* Tarjeta 3: Análisis de Trampas Frecuentes */}
              {initialQuestion.trapAnalysis && (
                <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 space-y-1 text-xs">
                  <span className="font-black text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                    <span>Trampas Frecuentes en el Examen de Admisión:</span>
                  </span>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {initialQuestion.trapAnalysis}
                  </p>
                </div>
              )}

              {/* Habilidad Lectora Universal + Radar de Palabras Trampa (solo Comprensión Lectora) */}
              {readingSkillTip && (
                <div className="p-4 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/35 border border-indigo-200 dark:border-indigo-700/60 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-black text-indigo-900 dark:text-indigo-200 uppercase tracking-wide">
                      📖 Técnica Universal: {readingSkillTip.name}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-[10px] font-black">
                      Sirve para cualquier lectura
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                    {readingSkillTip.universalTip}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                    {readingSkillTip.steps.map((st, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-2.5 rounded-xl bg-white/90 dark:bg-slate-900/80 border border-indigo-200/70 dark:border-indigo-800/60 text-[11px] text-slate-700 dark:text-slate-300"
                      >
                        <strong className="text-indigo-700 dark:text-indigo-300 block mb-0.5">
                          Paso {sIdx + 1}
                        </strong>
                        <span>{st}</span>
                      </div>
                    ))}
                  </div>
                  {detectedExtremeTraps.length > 0 && (
                    <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-[11px] text-rose-900 dark:text-rose-200">
                      <strong>🎯 Radar de Extremos detectado en esta pregunta:</strong>{' '}
                      {detectedExtremeTraps
                        .map(t => `Opción [${t.optionLabel}] usa "${t.matchedPhrase}"`)
                        .join(' • ')}
                      . Sospecha siempre de absolutos que el autor nunca afirmó.
                    </div>
                  )}
                </div>
              )}

              {/* Navegación al pie */}
              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab(2)}
                  className="px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                >
                  ← Ver Solución
                </button>
                <button
                  type="button"
                  onClick={handleGoToTuTurno}
                  className="flex-1 py-3.5 px-4 rounded-xl font-black text-xs sm:text-sm bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                >
                  <span>¡Entendido! Ir a Tu Turno (90s) →</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* PASO 4: TU TURNO (COMPROBACIÓN EN 90S CON HASTA 5 EJERC.)  */}
          {/* ========================================================= */}
          {activeTab === 4 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="space-y-4">
                {/* Encabezado de Tu Turno con Selector de Ejercicios Similares (hasta 5) */}
                <div className="p-4 bg-gradient-to-r from-amber-50 via-white to-amber-50/40 dark:from-amber-950/70 dark:via-slate-900 dark:to-slate-900 border border-amber-300 dark:border-amber-500/50 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      <span className="font-black text-amber-900 dark:text-amber-200 text-xs sm:text-sm">
                        Tu Turno: Ejercicio {currentSimilarIndex + 1} de {similarQuestions.length}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200/80 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200">
                        Hasta 5 similares
                      </span>
                    </div>

                    {/* Cronómetro de 90s */}
                    <div className={`flex items-center gap-1 font-mono text-xs font-black px-2.5 py-1 rounded-lg border ${verificationSecondsLeft <= 20
                      ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border-rose-400 dark:border-rose-500 animate-pulse'
                      : 'bg-slate-50 dark:bg-slate-950 text-amber-800 dark:text-amber-300 border-slate-200 dark:border-slate-700'
                      }`}>
                      <Clock className="w-3.5 h-3.5" />
                      <span>{verificationSecondsLeft}s</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                    ¡Aplica el tip de examen y resuelve este reto gemelo! Si deseas mayor solidez, puedes resolver hasta {similarQuestions.length} ejercicios similares.
                  </p>

                  {/* Pastillas de los hasta 5 ejercicios similares */}
                  <div className="flex items-center gap-1.5 flex-wrap pt-1">
                    <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mr-1">
                      Ejercicios:
                    </span>
                    {similarQuestions.map((_, qIdx) => {
                      const isCurrent = qIdx === currentSimilarIndex;
                      const isPast = qIdx < completedSimilarCount;
                      return (
                        <button
                          key={qIdx}
                          type="button"
                          onClick={() => {
                            setCurrentSimilarIndex(qIdx);
                            setVerificationSelectedOption(null);
                            setIsVerificationConfirmed(false);
                            setIsVerificationCorrect(false);
                            setVerificationSecondsLeft(90);
                            setShowVerificationSalvavidas(false);
                          }}
                          className={`px-2.5 py-1 rounded-lg text-xs font-black border transition-all ${isCurrent
                            ? 'bg-amber-400 text-slate-950 border-amber-500 shadow-sm scale-105'
                            : isPast
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/25'
                              : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                            }`}
                        >
                          {isPast ? `✓ Ej. ${qIdx + 1}` : `Ej. ${qIdx + 1}`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Botón de Pista Rápida */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">
                    Ejercicio #{currentSimilarIndex + 1} de Comprobación:
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowVerificationSalvavidas(!showVerificationSalvavidas)}
                    className="text-xs text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-semibold flex items-center gap-1"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>{showVerificationSalvavidas ? 'Ocultar Pista' : '💡 Dame una pista'}</span>
                  </button>
                </div>

                {/* Pista Desplegable */}
                {showVerificationSalvavidas && (
                  <div className="p-3 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-600/50 text-xs text-cyan-900 dark:text-cyan-200 animate-fadeIn">
                    💡 <strong>Pista de Examen:</strong> {
                      currentVerificationQuestion.trapAnalysis ||
                      currentVerificationQuestion.socraticScaffold?.[0]?.guidingQuestion ||
                      'Recuerda aplicar el tip de examen: identifica la relación directa o inversa y descarta opciones trampa.'
                    }
                  </div>
                )}

                {/* Lectura Base Oficial (si la pregunta de comprobación tiene artículo asociado) */}
                {currentVerificationQuestion.readingContentMarkdown && (
                  <ReadingPassageBox
                    title={currentVerificationQuestion.readingTitle}
                    content={currentVerificationQuestion.readingContentMarkdown}
                    source={currentVerificationQuestion.readingSource}
                    pageReference={currentVerificationQuestion.readingPage}
                  />
                )}

                {/* Pregunta de Comprobación */}
                <div className="p-4 bg-slate-100/90 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 rounded-2xl space-y-2">
                  <div className="text-sm sm:text-base text-slate-900 dark:text-slate-100 font-semibold leading-relaxed">
                    <MathRenderer text={currentVerificationQuestion.questionLatex} />
                  </div>
                  {currentVerificationQuestion.diagramImageUrl && (
                    <div className="mt-3 flex justify-center">
                      <QuestionDiagramImage
                        src={currentVerificationQuestion.diagramImageUrl}
                        alt="Diagrama del ejercicio gemelo"
                        className="max-h-52 w-auto rounded-2xl bg-white p-2 border border-slate-200 dark:border-slate-700 shadow-xs"
                      />
                    </div>
                  )}
                </div>

                {/* Opciones de la Comprobación */}
                <div className="space-y-2.5">
                  {currentVerificationQuestion.options.map((opt) => {
                    const isSelected = verificationSelectedOption?.id === opt.id;
                    let optStyle = 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-700';

                    if (isVerificationConfirmed) {
                      if (opt.isCorrect) {
                        optStyle = 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500/70 text-emerald-900 dark:text-emerald-200';
                      } else if (isSelected) {
                        optStyle = 'bg-rose-50 dark:bg-rose-950/60 border-rose-500/70 text-rose-900 dark:text-rose-200';
                      } else {
                        optStyle = 'bg-slate-50 dark:bg-slate-950/30 border-slate-200 dark:border-slate-900 text-slate-500 dark:text-slate-600';
                      }
                    } else if (isSelected) {
                      optStyle = 'bg-amber-50 dark:bg-amber-950/70 border-amber-400 text-amber-950 dark:text-amber-200 shadow-md shadow-amber-500/10';
                    }

                    return (
                      <button
                        key={opt.id}
                        disabled={isVerificationConfirmed}
                        onClick={() => setVerificationSelectedOption(opt)}
                        className={`w-full p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all ${optStyle}`}
                      >
                        <span className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border ${isSelected ? 'bg-amber-400 text-slate-950 border-amber-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-300 dark:border-slate-700'
                          }`}>
                          {opt.label}
                        </span>
                        <div className="text-xs sm:text-sm flex-1">
                          <MathRenderer text={opt.textLatex} />
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Botón de Confirmación o Reintento o Éxito */}
                {!isVerificationConfirmed ? (
                  <button
                    onClick={handleConfirmVerification}
                    disabled={!verificationSelectedOption}
                    className="w-full py-3.5 rounded-xl font-black text-sm bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 hover:brightness-110 disabled:opacity-40 transition-all shadow-md shadow-amber-500/20"
                  >
                    Confirmar mi Respuesta del Ejercicio #{currentSimilarIndex + 1}
                  </button>
                ) : !isVerificationCorrect ? (
                  <div className="p-4 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-500/60 rounded-2xl space-y-3">
                    <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300 font-bold text-xs">
                      <AlertTriangle className="w-4 h-4 text-rose-500 dark:text-rose-400" />
                      <span>Caíste en la trampa del ejercicio (Registrada en tu Cuaderno de Trampas)</span>
                    </div>

                    {/* Explicación Específica de la Trampa */}
                    <div className="p-3 bg-white/90 dark:bg-slate-900/90 rounded-xl border border-rose-200 dark:border-rose-900/50 text-xs text-rose-900 dark:text-rose-200 leading-relaxed">
                      <strong>⚠️ Trampa Detectada:</strong>{' '}
                      {verificationSelectedOption?.explanationLatex ||
                        currentVerificationQuestion?.trapAnalysis ||
                        'Este distractor suele confundir porque parece correcto a primera vista, pero omite la premisa central del enunciado.'}
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setActiveTab(3)}
                        className="w-full sm:w-auto py-2.5 px-3.5 rounded-xl font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs"
                      >
                        <Lightbulb className="w-3.5 h-3.5" />
                        <span>Repasar Tip (Paso 3)</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleRetryVerification}
                        className="w-full sm:w-auto px-4 py-2.5 rounded-xl font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-xs flex items-center justify-center gap-1.5 transition-all"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reintentar</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleNextSimilarQuestion}
                        className="w-full sm:flex-1 py-2.5 px-4 rounded-xl font-black bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110 text-slate-950 text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm"
                      >
                        <span>
                          {currentSimilarIndex < similarQuestions.length - 1
                            ? `Siguiente Ejercicio (#${currentSimilarIndex + 2} de ${similarQuestions.length})`
                            : 'Finalizar y Ver Resumen'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-400 dark:border-emerald-500/50 space-y-3 animate-fadeIn">
                    <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-200 font-black text-sm">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                      <span>¡Respuesta Correcta del Ejercicio #{currentSimilarIndex + 1}!</span>
                    </div>

                    {/* Justificación Oficial */}
                    <div className="p-3 bg-white/95 dark:bg-slate-900/90 rounded-xl border border-emerald-300 dark:border-emerald-800 text-xs text-emerald-950 dark:text-emerald-200 leading-relaxed">
                      <strong>✅ Justificación Oficial:</strong>{' '}
                      {currentVerificationQuestion?.options.find((o) => o.isCorrect)?.explanationLatex ||
                        'Aplicación impecable del principio y descarte exitoso del distractor trampa.'}
                    </div>

                    <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                      ¡Excelente! Aplicaste el tip a la perfección. Puedes avanzar a la pantalla final de <strong>Dominio Comprobado</strong> o practicar otro ejercicio similar de los {similarQuestions.length} disponibles.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-1">
                      {currentSimilarIndex < similarQuestions.length - 1 ? (
                        <button
                          type="button"
                          onClick={handleNextSimilarQuestion}
                          className="w-full sm:flex-1 py-3 px-4 rounded-xl font-black bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2"
                        >
                          <Zap className="w-4 h-4 fill-current" />
                          <span>Practicar Ejercicio Similar #{currentSimilarIndex + 2} ({currentSimilarIndex + 1}/{similarQuestions.length})</span>
                        </button>
                      ) : null}

                      <button
                        type="button"
                        onClick={handleGoToDominioComprobado}
                        className="w-full sm:w-auto px-5 py-3 rounded-xl font-black bg-gradient-to-r from-emerald-500 to-teal-400 hover:brightness-110 text-slate-950 text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2"
                      >
                        <span>🏆 Ver Dominio Comprobado</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* PASO 5: DOMINIO COMPROBADO                                 */}
          {/* ========================================================= */}
          {activeTab === 5 && (
            <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-emerald-50 via-teal-50/50 to-cyan-50/50 dark:from-emerald-950/60 dark:to-cyan-950/60 border-2 border-emerald-400/60 dark:border-emerald-500/50 space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="font-black text-emerald-900 dark:text-emerald-200 text-base sm:text-lg flex items-center gap-2">
                  <Trophy className="w-6 h-6 text-amber-500 dark:text-amber-400" />
                  <span>¡Dominio Comprobado! Reto Completado</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-amber-900 dark:text-amber-200 font-black px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-500/40 shadow-xs">
                  <Flame className="w-3.5 h-3.5 text-amber-500 fill-current" />
                  <span>Práctica Registrada ({completedSimilarCount || 1} ejerc. resueltos)</span>
                </span>
              </div>

              {/* Insignia de Maestría Imparable (5/5) */}
              {completedSimilarCount >= 5 && (
                <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-slate-950 border-2 border-amber-300 shadow-lg shadow-amber-500/30 flex items-center gap-3 animate-fadeIn">
                  <div className="w-12 h-12 rounded-2xl bg-slate-950 text-amber-400 flex items-center justify-center shrink-0 font-black text-lg shadow-md border border-amber-400/50">
                    5/5
                  </div>
                  <div className="min-w-0">
                    <div className="font-black text-sm uppercase tracking-wide flex items-center gap-1.5">
                      <span>⭐ ¡Maestría Imparable Alcanzada!</span>
                    </div>
                    <p className="text-xs font-semibold leading-relaxed">
                      ¡Has resuelto con éxito los 5 ejercicios de esta familia conceptual! Tienes dominio blindado de este tema para el día del examen.
                    </p>
                  </div>
                </div>
              )}

              {/* Opción de profundizar hasta 5 ejercicios similares */}
              {completedSimilarCount < similarQuestions.length && (
                <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-600/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-amber-950 dark:text-amber-200">
                    <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 fill-current" />
                    <span>
                      Has resuelto <strong>{completedSimilarCount || 1} de {similarQuestions.length}</strong> ejercicios similares. ¡Resuelve los 5 para desbloquear la <strong>Insignia Dorada de Maestría Imparable</strong>!
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (currentSimilarIndex < similarQuestions.length - 1) {
                        setCurrentSimilarIndex((prev) => prev + 1);
                        setVerificationSelectedOption(null);
                        setIsVerificationConfirmed(false);
                        setIsVerificationCorrect(false);
                        setVerificationSecondsLeft(90);
                        setShowVerificationSalvavidas(false);
                      }
                      setActiveTab(4);
                    }}
                    className="w-full sm:w-auto px-3.5 py-2 rounded-xl font-black bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs shrink-0 transition-all shadow-xs flex items-center justify-center gap-1.5"
                  >
                    <span>⚡ Practicar Ejercicio #{Math.min(currentSimilarIndex + 2, similarQuestions.length)}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Este reto suma a tu cumplimiento diario del plan. Recuerda que <strong>tu puntaje oficial solo se modifica al rendir el Simulador Oficial Completo</strong>.
              </p>

              {/* Resumen Clave */}
              <div className="p-4 bg-white/95 dark:bg-slate-900/90 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                <span className="text-[11px] uppercase font-bold text-cyan-700 dark:text-cyan-300 block flex items-center gap-1.5">
                  <BookOpenCheck className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                  <span>📌 Regla de Oro para el Día del Examen:</span>
                </span>
                <div className="text-slate-900 dark:text-slate-100 font-semibold text-xs sm:text-sm leading-relaxed">
                  <MathRenderer text={challenge.microLessonSummaryLatex} />
                </div>
              </div>

              <div className="p-3.5 bg-slate-100/80 dark:bg-slate-950/80 rounded-xl border border-slate-200 dark:border-slate-800/80 text-xs text-slate-600 dark:text-slate-300">
                💡 <strong>🧠 Tip para Memorizar:</strong> {challenge.keyTakeaway}
              </div>

              {/* Tarjeta Coleccionable Desbloqueada: Flashcard 5s + Mi Formulario */}
              <div className="p-4 rounded-2xl bg-amber-50/90 dark:bg-amber-950/35 border border-amber-300 dark:border-amber-500/50 space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-black text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-amber-500 fill-current" />
                    <span>🃏 ¡Nueva Flashcard 5s y Fórmula guardadas en tu Libreta!</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-[10px] font-black">
                    ✓ Lista para el Calentamiento antes del Micro-Simulacro
                  </span>
                </div>
                <p className="text-[11px] text-slate-700 dark:text-slate-200">
                  <strong>Frente de tu tarjeta 5s:</strong> {unlockedFlashcardPreview.frontQuestion}
                </p>
              </div>

              {/* Progreso Diario */}
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700/60 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-300">
                  🎯 Tu Meta de Retos de Hoy (5 min c/u):
                </span>
                <strong className="text-emerald-600 dark:text-emerald-400 font-black">
                  {dailyCompletedCount} / {dailyGoalCount} completados hoy
                </strong>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedOption(null);
                    setIsAnswerConfirmed(false);
                    setIsCorrect(false);
                    setVerificationSelectedOption(null);
                    setIsVerificationConfirmed(false);
                    setIsVerificationCorrect(false);
                    setVerificationSecondsLeft(90);
                    setChallengeSecondsElapsed(0);
                    setActiveTab(1);
                  }}
                  className="w-full sm:w-auto px-4 py-3 rounded-xl font-bold bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 text-xs flex items-center justify-center gap-1.5 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Volver a Practicar</span>
                </button>

                {hasNextChallenge && onNextChallenge ? (
                  <button
                    type="button"
                    onClick={onNextChallenge}
                    className="w-full sm:flex-1 py-3 px-4 rounded-xl font-black bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110 text-slate-950 text-sm transition-all shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2"
                  >
                    <span>🚀 Siguiente Reto (5 min)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : null}

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm transition-all shadow-md shadow-emerald-500/20"
                >
                  Finalizar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : modalContent;
};
