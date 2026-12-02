import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { CareerAdmissionTarget } from '../../types/admissions';
import {
  FormulaAndFlashcardDeckService,
  LivingFormulaFlashcardItem
} from '../../domain/services/formulaAndFlashcardDeckService';
import { MathRenderer } from '../socratic/MathRenderer';
import { SpeakTextButton } from '../common/SpeakTextButton';
import {
  X,
  Zap,
  BookOpenCheck,
  Printer,
  Lock,
  CheckCircle2,
  RotateCcw,
  Flame,
  Sparkles
} from 'lucide-react';

interface FormulaAndFlashcardModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly career: CareerAdmissionTarget;
  readonly todayChallengeIds?: ReadonlyArray<string>;
  readonly initialTab?: 'FLASHCARDS_5S' | 'FORMULARIO_VIVO';
  readonly initialScope?: 'TODAY' | 'UNLOCKED' | 'ALL';
  readonly initialSubjectFilter?: string;
}

export const FormulaAndFlashcardModal: React.FC<FormulaAndFlashcardModalProps> = ({
  isOpen,
  onClose,
  career,
  todayChallengeIds = [],
  initialTab = 'FORMULARIO_VIVO',
  initialScope = 'TODAY',
  initialSubjectFilter = 'TODAS'
}) => {
  const [activeTab, setActiveTab] = useState<'FLASHCARDS_5S' | 'FORMULARIO_VIVO'>(initialTab);
  const [deckScope, setDeckScope] = useState<'TODAY' | 'UNLOCKED' | 'ALL'>(initialScope);
  const [selectedSubject, setSelectedSubject] = useState<string>(initialSubjectFilter);
  const [showLockedFormulas, setShowLockedFormulas] = useState<boolean>(true);
  const [refreshCounter, setRefreshCounter] = useState<number>(0);

  // Estado del entrenador de memoria rápida (10s / 15s / Sin reloj)
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [timerPresetSeconds, setTimerPresetSeconds] = useState<10 | 15 | 0>(15);
  const [secondsLeft, setSecondsLeft] = useState<number>(15);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setDeckScope(initialScope);
      setSelectedSubject(initialSubjectFilter);
      setCurrentIndex(0);
      setIsFlipped(false);
      setSecondsLeft(timerPresetSeconds);
    }
  }, [isOpen, initialTab, initialScope, initialSubjectFilter]);

  const fullDeck = useMemo(
    () => FormulaAndFlashcardDeckService.buildDeckForCareer(career, todayChallengeIds),
    [career, todayChallengeIds, refreshCounter]
  );

  const subjectsList = useMemo(() => {
    const names = Array.from(new Set(fullDeck.map(item => item.subjectName)));
    return ['TODAS', ...names];
  }, [fullDeck]);

  const unlockedCards = useMemo(() => fullDeck.filter(c => c.isUnlocked), [fullDeck]);
  const todayCards = useMemo(() => {
    const matchingToday = fullDeck.filter(c => c.isTodayChallenge);
    if (matchingToday.length > 0) return matchingToday;
    return fullDeck.slice(0, 8);
  }, [fullDeck]);

  const activeFlashcardDeck = useMemo((): ReadonlyArray<LivingFormulaFlashcardItem> => {
    let base: ReadonlyArray<LivingFormulaFlashcardItem> = fullDeck;
    if (deckScope === 'TODAY') {
      base = todayCards;
    } else if (deckScope === 'UNLOCKED') {
      base = unlockedCards.length > 0 ? unlockedCards : todayCards;
    }
    if (selectedSubject !== 'TODAS') {
      const bySub = base.filter(c => c.subjectName === selectedSubject);
      if (bySub.length > 0) return bySub;
    }
    return base;
  }, [deckScope, fullDeck, todayCards, unlockedCards, selectedSubject]);

  const filteredFormulaList = useMemo(() => {
    return fullDeck.filter(item => {
      const subjectMatch = selectedSubject === 'TODAS' || item.subjectName === selectedSubject;
      const lockMatch = showLockedFormulas || item.isUnlocked;
      return subjectMatch && lockMatch;
    });
  }, [fullDeck, selectedSubject, showLockedFormulas]);

  const currentCard = activeFlashcardDeck[currentIndex % Math.max(1, activeFlashcardDeck.length)];

  useEffect(() => {
    setIsFlipped(false);
    setSecondsLeft(timerPresetSeconds);
  }, [currentIndex, deckScope, selectedSubject, timerPresetSeconds]);

  useEffect(() => {
    if (!isOpen || activeTab !== 'FLASHCARDS_5S' || timerPresetSeconds === 0 || isFlipped || !currentCard) {
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft(prev => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, activeTab, timerPresetSeconds, isFlipped, currentCard]);

  if (!isOpen) return null;

  const masteredCount = fullDeck.filter(c => c.isMastered5s).length;

  const handleGradeFlashcard = (knewIn5s: boolean) => {
    if (currentCard) {
      FormulaAndFlashcardDeckService.setMastered5s(currentCard.id, knewIn5s);
      setRefreshCounter(prev => prev + 1);
    }
    setCurrentIndex(prev => (prev + 1) % Math.max(1, activeFlashcardDeck.length));
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-5 animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-800 rounded-t-3xl sm:rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[92dvh] animate-sheetUp">
        {/* Cabecera */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-50 via-cyan-50/60 to-teal-50/60 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/30 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-300 text-[10px] font-black uppercase tracking-wider">
                📐 Libreta Viva vinculada a tus Retos
              </span>
              <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                ✓ {unlockedCards.length}/{fullDeck.length} fórmulas desbloqueadas • ⚡ {masteredCount} en &lt;5s
              </span>
            </div>
            <h2 className="text-base sm:text-xl font-black text-slate-900 dark:text-white truncate">
              Mi Formulario de Bolsillo & Flashcards de Fijación — {career.careerName}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selector de Modo Interno + Filtro de Materia */}
        <div className="px-4 sm:px-5 py-3 bg-slate-50 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('FORMULARIO_VIVO')}
              className={`px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
                activeTab === 'FORMULARIO_VIVO'
                  ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <BookOpenCheck className="w-3.5 h-3.5" />
              <span>📐 Mi Formulario Vivo ({unlockedCards.length}/{fullDeck.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('FLASHCARDS_5S')}
              className={`px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
                activeTab === 'FLASHCARDS_5S'
                  ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>🃏 Flashcards de Fijación ({timerPresetSeconds > 0 ? `${timerPresetSeconds}s` : 'Sin reloj'})</span>
            </button>
          </div>

          {/* Filtro por Materia */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {subjectsList.map(sub => (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSubject(sub)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 transition-all ${
                  selectedSubject === sub
                    ? 'bg-slate-900 dark:bg-cyan-500 text-white dark:text-slate-950'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>

        {/* Cuerpo Principal con Scroll */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {activeTab === 'FORMULARIO_VIVO' ? (
            <>
              {/* Barra de Progreso Coleccionable + Botones PDF */}
              <div className="p-4 rounded-2xl bg-cyan-50/70 dark:bg-slate-950 border border-cyan-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-xs font-black text-slate-900 dark:text-white block">
                    Cada Reto Socrático que completas desbloquea su Fórmula y su Flashcard de 5s
                  </span>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    Llevas <strong>{unlockedCards.length}</strong> de <strong>{fullDeck.length}</strong> fórmulas desbloqueadas en tu plan.
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setShowLockedFormulas(!showLockedFormulas)}
                    className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-300"
                  >
                    {showLockedFormulas ? 'Ver solo desbloqueadas' : 'Mostrar todas'}
                  </button>

                  {unlockedCards.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        FormulaAndFlashcardDeckService.exportPocketFormulaPdf(
                          career.careerName,
                          fullDeck,
                          true
                        )
                      }
                      className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-black flex items-center gap-1.5 shadow-xs"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>PDF Mis Dominadas ({unlockedCards.length})</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      FormulaAndFlashcardDeckService.exportPocketFormulaPdf(
                        career.careerName,
                        fullDeck,
                        false
                      )
                    }
                    className="px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-cyan-500 hover:opacity-90 text-white dark:text-slate-950 text-[11px] font-black flex items-center gap-1.5 shadow-xs"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>PDF Formulario Completo</span>
                  </button>
                </div>
              </div>

              {filteredFormulaList.length === 0 ? (
                <div className="p-8 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 space-y-2">
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                    Aún no tienes fórmulas desbloqueadas en este filtro.
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Completa tu primer Reto de Hoy para empezar a llenar tu Formulario Vivo, o pulsa &quot;Mostrar todas&quot;.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredFormulaList.map(item => (
                    <div
                      key={item.id}
                      className={`p-4 rounded-2xl border transition-all space-y-2.5 ${
                        item.isUnlocked
                          ? 'bg-white dark:bg-slate-950/90 border-emerald-300 dark:border-emerald-500/40 shadow-xs'
                          : 'bg-slate-50/90 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800/80'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 text-[10px] font-black uppercase">
                          {item.subjectName}
                        </span>
                        {item.isUnlocked ? (
                          <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> Desbloqueada en Reto
                          </span>
                        ) : item.isTodayChallenge ? (
                          <span className="text-[10px] font-black text-amber-600 dark:text-amber-400 flex items-center gap-1">
                            <Sparkles className="w-3 h-3" /> Toca Hoy
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                            <Lock className="w-3 h-3" /> Por estudiar en Reto
                          </span>
                        )}
                      </div>

                      <h4 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
                        {item.challengeTitle}
                      </h4>

                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-100 leading-relaxed">
                        <MathRenderer text={item.formulaOrRuleLatex} />
                      </div>

                      <div className="flex items-start justify-between gap-2 pt-1">
                        <p className="text-[11px] text-amber-800 dark:text-amber-300 leading-snug">
                          <strong>⚡ Atajo:</strong> {item.examTrick}
                        </p>
                        <SpeakTextButton
                          speechKey={`form-card-${item.id}`}
                          text={`${item.challengeTitle}. Regla de oro: ${item.formulaOrRuleLatex}. Atajo de examen: ${item.examTrick}`}
                          labelIdle="Oír"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            /* PESTAÑA DE RÁFAGA DE FLASHCARDS EN 5 SEGUNDOS */
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-amber-50/70 dark:bg-slate-950 border border-amber-200 dark:border-slate-800 text-xs">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setDeckScope('TODAY')}
                    className={`px-3 py-1.5 rounded-xl font-black text-[11px] transition-all ${
                      deckScope === 'TODAY'
                        ? 'bg-amber-500 text-slate-950 shadow-xs'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    🔥 Retos de Hoy ({todayCards.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeckScope('UNLOCKED')}
                    className={`px-3 py-1.5 rounded-xl font-black text-[11px] transition-all ${
                      deckScope === 'UNLOCKED'
                        ? 'bg-emerald-500 text-slate-950 shadow-xs'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    ✅ Mis Desbloqueadas ({unlockedCards.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeckScope('ALL')}
                    className={`px-3 py-1.5 rounded-xl font-black text-[11px] transition-all ${
                      deckScope === 'ALL'
                        ? 'bg-cyan-500 text-slate-950 shadow-xs'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    📚 Todas ({fullDeck.length})
                  </button>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1 mr-1">
                    <Flame className="w-3.5 h-3.5 text-amber-500" />
                    <span>Reloj:</span>
                  </span>
                  {([
                    { value: 10 as const, label: '10s' },
                    { value: 15 as const, label: '15s' },
                    { value: 0 as const, label: 'Sin reloj' }
                  ]).map(preset => (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => {
                        setTimerPresetSeconds(preset.value);
                        setSecondsLeft(preset.value);
                      }}
                      className={`px-2.5 py-1.5 rounded-xl font-black text-[11px] border transition-all ${
                        timerPresetSeconds === preset.value
                          ? 'bg-rose-500 text-white border-rose-400 shadow-xs'
                          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {currentCard && (
                <div className="p-5 sm:p-7 rounded-3xl bg-white dark:bg-slate-950 border-2 border-amber-400/70 dark:border-amber-500/50 shadow-xl space-y-5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-[10px] font-black uppercase">
                        {currentCard.subjectName} • Tarjeta {(currentIndex % activeFlashcardDeck.length) + 1}/{activeFlashcardDeck.length}
                      </span>
                      {currentCard.isMastered5s && (
                        <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400">
                          ⚡ Dominada
                        </span>
                      )}
                    </div>

                    {timerPresetSeconds > 0 && !isFlipped && (
                      <span
                        className={`px-3 py-1 rounded-xl font-mono font-black text-xs ${
                          secondsLeft === 0
                            ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                            : secondsLeft <= 3
                              ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 animate-pulse'
                              : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {secondsLeft === 0
                          ? '⏱️ Tiempo cumplido — voltea cuando estés listo'
                          : `⏱️ ${secondsLeft}s para recordar`}
                      </span>
                    )}
                  </div>

                  {/* Barra visual de tiempo */}
                  {timerPresetSeconds > 0 && !isFlipped && (
                    <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-rose-500 transition-all duration-1000"
                        style={{ width: `${(secondsLeft / timerPresetSeconds) * 100}%` }}
                      />
                    </div>
                  )}

                  {!isFlipped ? (
                    <div className="py-6 text-center space-y-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                        {timerPresetSeconds > 0
                          ? `Lee con calma e intenta recordar la regla clave (${timerPresetSeconds}s sugeridos):`
                          : 'Lee con calma e intenta recordar la regla clave a tu ritmo:'}
                      </span>
                      <h3 className="text-base sm:text-xl font-black text-slate-900 dark:text-white max-w-2xl mx-auto leading-snug">
                        {currentCard.frontQuestion}
                      </h3>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => setIsFlipped(true)}
                          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 hover:brightness-110 text-slate-950 font-black text-xs sm:text-sm shadow-md"
                        >
                          Voltear y Comprobar Respuesta Ahora →
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 animate-fadeIn">
                      <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-600/50 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-black text-emerald-800 dark:text-emerald-300">
                            ✅ Fórmula / Regla de Oro ({currentCard.challengeTitle}):
                          </span>
                          <SpeakTextButton
                            speechKey={`blitz-back-${currentCard.id}`}
                            text={`${currentCard.formulaOrRuleLatex}. Tip de examen: ${currentCard.examTrick}`}
                            labelIdle="Escuchar"
                          />
                        </div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                          <MathRenderer text={currentCard.formulaOrRuleLatex} />
                        </div>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-xs text-amber-950 dark:text-amber-200">
                        <strong>⚡ Tip Secreto de Examen:</strong> {currentCard.examTrick}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => handleGradeFlashcard(false)}
                          className="py-3 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Me costó • Repetir luego</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleGradeFlashcard(true)}
                          className="py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 hover:brightness-110 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md"
                        >
                          <Zap className="w-4 h-4 fill-current" />
                          <span>¡Lo recordé bien! (Siguiente)</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
