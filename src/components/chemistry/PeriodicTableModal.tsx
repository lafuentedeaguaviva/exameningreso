import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  X,
  Search,
  FlaskConical,
  Zap,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Timer
} from 'lucide-react';
import {
  ChemicalElementData,
  ElementCategory,
  PERIODIC_ELEMENTS_EXAM
} from '../../data/periodicTableElements';
import { buildBohrAtomRecipe } from '../../domain/services/svgDiagramResolver';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import { MathRenderer } from '../socratic/MathRenderer';
import { DesignTokens } from '../../styles/designTokens';

interface PeriodicTableModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onBackToHub?: () => void;
}

type ModalTab = 'TABLA' | 'FLASHCARD_5S';

const CATEGORY_LABELS: Record<ElementCategory, string> = {
  NO_METAL: 'No Metal',
  GAS_NOBLE: 'Gas Noble',
  METAL_ALCALINO: 'Alcalino',
  METAL_ALCALINOTERREO: 'Alcalinotérreo',
  METALOIDE: 'Metaloide',
  HALOGENO: 'Halógeno',
  METAL_TRANSICION: 'Transición',
  OTRO_METAL: 'Otro Metal'
};

const CATEGORY_BADGE_CLASSES: Record<ElementCategory, string> = {
  NO_METAL: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  GAS_NOBLE: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30',
  METAL_ALCALINO: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
  METAL_ALCALINOTERREO: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30',
  METALOIDE: 'bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30',
  HALOGENO: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
  METAL_TRANSICION: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
  OTRO_METAL: 'bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30'
};

interface QuickFlashcardQuestion {
  readonly prompt: string;
  readonly correctAnswer: string;
  readonly options: ReadonlyArray<string>;
  readonly element: ChemicalElementData;
}

function buildRandomChemFlashcard(): QuickFlashcardQuestion {
  const pool = PERIODIC_ELEMENTS_EXAM;
  const target = pool[Math.floor(Math.random() * pool.length)];
  const mode = Math.floor(Math.random() * 3); // 0: símbolo, 1: valencias, 2: masa atómica

  const distractors: string[] = [];
  const used = new Set<string>();

  let prompt = '';
  let correctAnswer = '';

  if (mode === 0) {
    prompt = `¿Cuál es el símbolo químico de **${target.name}** ($Z=${target.atomicNumber}$)?`;
    correctAnswer = target.symbol;
    used.add(correctAnswer);
    for (const el of [...pool].sort(() => Math.random() - 0.5)) {
      if (!used.has(el.symbol)) {
        used.add(el.symbol);
        distractors.push(el.symbol);
      }
      if (distractors.length === 3) break;
    }
  } else if (mode === 1) {
    prompt = `¿Cuáles son las valencias principales de **${target.name}** (${target.symbol})?`;
    correctAnswer = target.valences;
    used.add(correctAnswer);
    for (const el of [...pool].sort(() => Math.random() - 0.5)) {
      if (!used.has(el.valences)) {
        used.add(el.valences);
        distractors.push(el.valences);
      }
      if (distractors.length === 3) break;
    }
  } else {
    prompt = `¿Cuál es la masa atómica estándar de examen de **${target.name}** (${target.symbol})?`;
    correctAnswer = `${target.examAtomicMass} g/mol`;
    used.add(correctAnswer);
    for (const el of [...pool].sort(() => Math.random() - 0.5)) {
      const candidate = `${el.examAtomicMass} g/mol`;
      if (!used.has(candidate)) {
        used.add(candidate);
        distractors.push(candidate);
      }
      if (distractors.length === 3) break;
    }
  }

  const options = [correctAnswer, ...distractors].sort(() => Math.random() - 0.5);
  return { prompt, correctAnswer, options, element: target };
}

export const PeriodicTableModal: React.FC<PeriodicTableModalProps> = ({ isOpen, onClose, onBackToHub }) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('TABLA');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<ElementCategory | 'ALL'>('ALL');
  const [selectedElement, setSelectedElement] = useState<ChemicalElementData>(
    PERIODIC_ELEMENTS_EXAM[5] // Carbono por defecto
  );

  // Estado Entrenador Flashcard 5s
  const [card, setCard] = useState<QuickFlashcardQuestion>(() => buildRandomChemFlashcard());
  const [secondsLeft, setSecondsLeft] = useState<number>(5);
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [streak, setStreak] = useState<number>(0);
  const [hits, setHits] = useState<number>(0);
  const [totalAnswered, setTotalAnswered] = useState<number>(0);

  const filteredElements = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return PERIODIC_ELEMENTS_EXAM.filter(el => {
      if (selectedCategory !== 'ALL' && el.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        el.name.toLowerCase().includes(q) ||
        el.symbol.toLowerCase().includes(q) ||
        String(el.atomicNumber) === q
      );
    });
  }, [searchTerm, selectedCategory]);

  // Temporizador de 5 segundos en modo Flashcard
  useEffect(() => {
    if (!isOpen || activeTab !== 'FLASHCARD_5S' || pickedOption !== null) return;
    if (secondsLeft <= 0) {
      setPickedOption('__TIMEOUT__');
      setStreak(0);
      setTotalAnswered(prev => prev + 1);
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft(prev => prev - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [isOpen, activeTab, secondsLeft, pickedOption]);

  if (!isOpen) return null;

  const handleSelectFlashcardOption = (opt: string) => {
    if (pickedOption !== null) return;
    setPickedOption(opt);
    setTotalAnswered(prev => prev + 1);
    if (opt === card.correctAnswer) {
      setHits(prev => prev + 1);
      setStreak(prev => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNextCard = () => {
    setCard(buildRandomChemFlashcard());
    setSecondsLeft(5);
    setPickedOption(null);
  };

  const content = (
    <div className="fixed inset-0 z-[125] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-fadeIn">
      <div
        className={`${DesignTokens.surface.card} w-full max-w-4xl max-h-[90vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl`}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {onBackToHub && (
              <button
                type="button"
                onClick={onBackToHub}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500/15 text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors shrink-0"
                title="Volver al menú de Herramientas"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="w-9 h-9 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-tight">
                Tabla Periódica de Bolsillo · Modo Examen Bolivia
              </h2>
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Masas atómicas redondeadas, valencias y entrenador relámpago de 5s
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            aria-label="Cerrar Tabla Periódica"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Selector de Modo */}
        <div className="px-4 sm:px-5 pt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('TABLA')}
            className={`px-3.5 py-2 rounded-2xl text-xs font-black transition-all ${
              activeTab === 'TABLA'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            Consulta Rápida ({PERIODIC_ELEMENTS_EXAM.length} elementos)
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('FLASHCARD_5S');
              handleNextCard();
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-black transition-all ${
              activeTab === 'FLASHCARD_5S'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            Entrenador Relámpago 5s
          </button>
        </div>

        {/* Contenido */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1">
          {activeTab === 'TABLA' ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Izquierda: Buscador y grilla */}
              <div className="lg:col-span-2 space-y-3">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={e => setSearchTerm(e.target.value)}
                      placeholder="Buscar por símbolo (Fe), nombre (Hierro) o Z (26)..."
                      className="w-full pl-9 pr-3 py-2 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-white"
                    />
                  </div>
                  <select
                    value={selectedCategory}
                    onChange={e => setSelectedCategory(e.target.value as ElementCategory | 'ALL')}
                    className="px-3 py-2 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-white"
                  >
                    <option value="ALL">Todas las familias</option>
                    {(Object.keys(CATEGORY_LABELS) as ElementCategory[]).map(cat => (
                      <option key={cat} value={cat}>
                        {CATEGORY_LABELS[cat]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {filteredElements.map(el => {
                    const isSelected = selectedElement.symbol === el.symbol;
                    return (
                      <button
                        key={el.symbol}
                        type="button"
                        onClick={() => setSelectedElement(el)}
                        className={`p-2 rounded-2xl border text-center transition-all ${
                          isSelected
                            ? 'ring-2 ring-emerald-500 border-emerald-500 bg-emerald-500/10'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-emerald-400'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[9px] font-bold text-slate-500">
                          <span>{el.atomicNumber}</span>
                          <span>{el.examAtomicMass}</span>
                        </div>
                        <div className="text-lg font-black text-slate-900 dark:text-white leading-tight">
                          {el.symbol}
                        </div>
                        <div className="text-[9px] font-semibold text-slate-600 dark:text-slate-400 truncate">
                          {el.name}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Derecha: Ficha detallada + Bohr SVG */}
              <div className="p-4 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/70 space-y-3 h-fit">
                <div className="flex items-center justify-between">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border ${
                      CATEGORY_BADGE_CLASSES[selectedElement.category]
                    }`}
                  >
                    {CATEGORY_LABELS[selectedElement.category]}
                  </span>
                  <span className="text-xs font-black text-slate-500">
                    Grupo {selectedElement.group} · Periodo {selectedElement.period}
                  </span>
                </div>

                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-black text-slate-900 dark:text-white">
                    {selectedElement.symbol}
                  </span>
                  <div>
                    <div className="text-base font-black text-slate-900 dark:text-white">
                      {selectedElement.name}
                    </div>
                    <div className="text-xs font-bold text-slate-500">
                      Z = {selectedElement.atomicNumber} · Masa examen: {selectedElement.examAtomicMass} g/mol
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[10px] font-bold text-slate-500">Valencias</div>
                    <div className="font-black text-emerald-700 dark:text-emerald-300 mt-0.5">
                      {selectedElement.valences}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[10px] font-bold text-slate-500">Configuración</div>
                    <div className="font-bold text-slate-900 dark:text-white mt-0.5">
                      <MathRenderer text={`$${selectedElement.electronConfig}$`} />
                    </div>
                  </div>
                </div>

                {selectedElement.shells.length <= 4 && (
                  <div className="pt-1">
                    <QuestionDiagramImage
                      src={buildBohrAtomRecipe(
                        selectedElement.symbol,
                        selectedElement.atomicNumber,
                        selectedElement.shells
                      )}
                      alt={`Modelo de Bohr de ${selectedElement.name}`}
                    />
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Modo Entrenador Relámpago 5s */
            <div className="max-w-xl mx-auto space-y-4">
              <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-xs font-black">
                  <Timer
                    className={`w-4 h-4 ${
                      secondsLeft <= 2 ? 'text-rose-500 animate-pulse' : 'text-amber-500'
                    }`}
                  />
                  <span className="text-slate-900 dark:text-white">{secondsLeft}s</span>
                </div>
                <div className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                  Racha: {streak} · Aciertos: {hits}/{totalAnswered}
                </div>
              </div>

              <div className="p-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4 text-center">
                <div className="text-base font-black text-slate-900 dark:text-white">
                  <MathRenderer text={card.prompt} />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {card.options.map(opt => {
                    const isPicked = pickedOption === opt;
                    const isCorrect = opt === card.correctAnswer;
                    let btnStyle =
                      'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:border-emerald-500';
                    if (pickedOption !== null) {
                      if (isCorrect) {
                        btnStyle =
                          'bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-200';
                      } else if (isPicked) {
                        btnStyle = 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={pickedOption !== null}
                        onClick={() => handleSelectFlashcardOption(opt)}
                        className={`p-3.5 rounded-2xl border text-sm font-black transition-all ${btnStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {pickedOption !== null && (
                  <div className="pt-2 space-y-3">
                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black ${
                        pickedOption === card.correctAnswer
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {pickedOption === card.correctAnswer ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" /> ¡Correcto!
                        </>
                      ) : pickedOption === '__TIMEOUT__' ? (
                        <>
                          <XCircle className="w-4 h-4" /> Tiempo agotado · Respuesta: {card.correctAnswer}
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" /> Respuesta correcta: {card.correctAnswer}
                        </>
                      )}
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={handleNextCard}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Siguiente Flashcard (5s)
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
};
