import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  CheckCircle2,
  Flame,
  Gamepad2,
  Sparkles,
  X,
  XCircle
} from 'lucide-react';
import {
  CampsCurriculumService,
  ResolvedCampTopicNode
} from '../../domain/services/campsCurriculumService';
import { StudyToolId } from '../../domain/services/studyToolsRegistryService';
import { InlineVerticalMathExercise, InlineVerticalOp } from './InlineVerticalMathExercise';

interface CampGameLabMissionModalProps {
  readonly topic: ResolvedCampTopicNode | null;
  readonly onOpenStudyTool?: (toolId: StudyToolId) => void;
  readonly onClose: () => void;
  readonly onCompleted: () => void;
}

interface QuickChallenge {
  readonly prompt: string;
  readonly visualHint?: string;
  readonly options: ReadonlyArray<string>;
  readonly answer: string;
}

const SPRINT_BANKS: Record<string, ReadonlyArray<QuickChallenge>> = {
  FRACTIONS: [
    { prompt: '¿Cuánto es 1/4 + 1/6 usando MCM(4,6) = 12?', visualHint: '3/12 + 2/12', options: ['5/12', '2/10', '1/5', '7/12'], answer: '5/12' },
    { prompt: 'Convierte 7/4 a número mixto:', visualHint: '7 ÷ 4', options: ['1 3/4', '1 1/4', '2 1/4', '3 1/4'], answer: '1 3/4' },
    { prompt: 'Calcula 3/4 de Bs. 80:', visualHint: '(80 ÷ 4) × 3', options: ['Bs. 60', 'Bs. 20', 'Bs. 40', 'Bs. 50'], answer: 'Bs. 60' },
    { prompt: 'Divide: (2/5) ÷ (1/3)', visualHint: 'Voltea la segunda', options: ['6/5', '2/15', '3/5', '5/6'], answer: '6/5' }
  ],
  PERCENTAGES: [
    { prompt: 'Una polera cuesta Bs. 100 con 20% de descuento. ¿Cuánto pagas?', options: ['Bs. 80', 'Bs. 20', 'Bs. 90', 'Bs. 75'], answer: 'Bs. 80' },
    { prompt: '¿Cuánto es el 50% de 64?', options: ['32', '16', '34', '28'], answer: '32' },
    { prompt: '¿Cuánto es el 10% de 250?', options: ['25', '2.5', '50', '10'], answer: '25' },
    { prompt: '¿Cuánto es el 25% de 80?', options: ['20', '25', '15', '40'], answer: '20' },
    { prompt: 'Si suben 10% a Bs. 50, ¿cuánto cuesta ahora?', options: ['Bs. 55', 'Bs. 60', 'Bs. 51', 'Bs. 45'], answer: 'Bs. 55' }
  ],
  RULE_OF_THREE: [
    { prompt: 'Si 3 cuadernos cuestan Bs. 18, ¿cuánto cuestan 5 cuadernos?', options: ['Bs. 30', 'Bs. 24', 'Bs. 36', 'Bs. 25'], answer: 'Bs. 30' },
    { prompt: '2 obreros pintan una pared en 6 horas. ¿Cuánto tardan 4 obreros?', options: ['3 horas', '12 horas', '4 horas', '2 horas'], answer: '3 horas' },
    { prompt: 'Un bus recorre 120 km en 2 horas. ¿Cuántos km recorre en 5 horas?', options: ['300 km', '240 km', '360 km', '250 km'], answer: '300 km' },
    { prompt: 'Si 4 lápices valen Bs. 12, ¿cuánto valen 7 lápices?', options: ['Bs. 21', 'Bs. 24', 'Bs. 18', 'Bs. 28'], answer: 'Bs. 21' }
  ],
  INTEGERS: [
    { prompt: 'Calcula: (−7) + (+12)', options: ['+5', '−5', '+19', '−19'], answer: '+5' },
    { prompt: 'Calcula: (−4) × (−6)', options: ['+24', '−24', '−10', '+10'], answer: '+24' },
    { prompt: 'Calcula: (−3)²', options: ['+9', '−9', '+6', '−6'], answer: '+9' },
    { prompt: 'Calcula: (−15) ÷ (+3)', options: ['−5', '+5', '−12', '+12'], answer: '−5' }
  ],
  ALGEBRA: [
    { prompt: 'Factoriza diferencia de cuadrados: x² − 9', options: ['(x−3)(x+3)', '(x−9)(x+1)', '(x−3)²', '(x+3)²'], answer: '(x−3)(x+3)' },
    { prompt: 'Desarrolla: (x + 2)²', options: ['x² + 4x + 4', 'x² + 4', 'x² + 2x + 4', 'x² + 4x + 2'], answer: 'x² + 4x + 4' },
    { prompt: 'Factor común de: 6x + 9', options: ['3(2x + 3)', '6(x + 3)', '3(2x + 9)', '9(x + 1)'], answer: '3(2x + 3)' },
    { prompt: 'Factoriza: x² − 16', options: ['(x−4)(x+4)', '(x−8)(x+2)', '(x−4)²', '(x+4)²'], answer: '(x−4)(x+4)' }
  ],
  STATISTICS: [
    { prompt: '¿Cuál es el promedio (media) de 6, 8 y 10?', options: ['8', '7', '9', '12'], answer: '8' },
    { prompt: '¿Cuál es la moda de: 4, 7, 7, 9, 2?', options: ['7', '4', '9', '6'], answer: '7' },
    { prompt: 'Al lanzar un dado normal, ¿probabilidad de sacar un número par?', options: ['3/6 (50%)', '1/6', '2/6', '4/6'], answer: '3/6 (50%)' },
    { prompt: '¿Cuál es la mediana de: 3, 5, 11?', options: ['5', '3', '11', '6'], answer: '5' }
  ],
  FUNCTIONS: [
    { prompt: 'En y = 3x + 2, ¿cuánto vale y cuando x = 4?', options: ['14', '12', '9', '10'], answer: '14' },
    { prompt: 'En y = 5x − 1, ¿cuál es la pendiente (m)?', options: ['5', '−1', '4', '1'], answer: '5' },
    { prompt: '¿Cuánto vale log₂(8)?', options: ['3', '4', '2', '8'], answer: '3' },
    { prompt: '¿Cuánto vale log₁₀(100)?', options: ['2', '10', '1', '100'], answer: '2' }
  ],
  FINANCE: [
    { prompt: 'Ahorras Bs. 15 cada semana. ¿Cuánto juntas en 6 semanas?', options: ['Bs. 90', 'Bs. 75', 'Bs. 60', 'Bs. 105'], answer: 'Bs. 90' },
    { prompt: 'Oferta A: 2 jugos por Bs. 10. Oferta B: 3 jugos por Bs. 12. ¿Cuál sale más barato por unidad?', options: ['Oferta B (Bs. 4 c/u)', 'Oferta A (Bs. 5 c/u)', 'Valen igual', 'Faltan datos'], answer: 'Oferta B (Bs. 4 c/u)' },
    { prompt: 'Tienes Bs. 50 y gastas Bs. 18 en cuadernos. ¿Cuánto te queda?', options: ['Bs. 32', 'Bs. 28', 'Bs. 38', 'Bs. 22'], answer: 'Bs. 32' },
    { prompt: 'Interés simple: 10% anual sobre Bs. 200 en 1 año genera:', options: ['Bs. 20', 'Bs. 10', 'Bs. 200', 'Bs. 40'], answer: 'Bs. 20' }
  ]
};

const METRIC_CHALLENGES: ReadonlyArray<QuickChallenge> = [
  { prompt: 'Convierte 3 km a metros (bajas 3 escalones × 1000)', visualHint: 'km → hm → dam → m', options: ['3000 m', '300 m', '30 m', '0.003 m'], answer: '3000 m' },
  { prompt: 'Convierte 250 cm a metros (subes 2 escalones ÷ 100)', visualHint: 'm ← dm ← cm', options: ['2.5 m', '25 m', '0.25 m', '2500 m'], answer: '2.5 m' },
  { prompt: 'Convierte 4.5 kg a gramos (bajas 3 escalones × 1000)', visualHint: 'kg → hg → dag → g', options: ['4500 g', '450 g', '45 g', '0.45 g'], answer: '4500 g' },
  { prompt: 'Convierte 1200 mL a litros (subes 3 escalones ÷ 1000)', visualHint: 'L ← dL ← cL ← mL', options: ['1.2 L', '12 L', '0.12 L', '120 L'], answer: '1.2 L' }
];

const BALANCE_CHALLENGES: ReadonlyArray<{
  readonly eq: string;
  readonly leftPan: string;
  readonly rightPan: string;
  readonly options: ReadonlyArray<string>;
  readonly answer: string;
}> = [
  { eq: 'x + 5 = 12', leftPan: 'x + 5', rightPan: '12', options: ['x = 7', 'x = 17', 'x = 6', 'x = 5'], answer: 'x = 7' },
  { eq: '2x = 14', leftPan: '2x', rightPan: '14', options: ['x = 7', 'x = 12', 'x = 28', 'x = 6'], answer: 'x = 7' },
  { eq: '3x + 1 = 10', leftPan: '3x + 1', rightPan: '10', options: ['x = 3', 'x = 4', 'x = 9', 'x = 2'], answer: 'x = 3' },
  { eq: '2x − 4 = 8', leftPan: '2x − 4', rightPan: '8', options: ['x = 6', 'x = 2', 'x = 4', 'x = 12'], answer: 'x = 6' }
];

const GEOM_CHALLENGES: ReadonlyArray<QuickChallenge> = [
  { prompt: 'Área de un rectángulo de base 8 cm y altura 5 cm', visualHint: 'A = b × h', options: ['40 cm²', '26 cm²', '13 cm²', '20 cm²'], answer: '40 cm²' },
  { prompt: 'Área de un triángulo de base 10 cm y altura 6 cm', visualHint: 'A = (b × h) / 2', options: ['30 cm²', '60 cm²', '16 cm²', '20 cm²'], answer: '30 cm²' },
  { prompt: 'Volumen de un cubo de arista 3 cm', visualHint: 'V = a × a × a', options: ['27 cm³', '9 cm³', '18 cm³', '12 cm³'], answer: '27 cm³' },
  { prompt: 'Perímetro de un cuadrado de lado 7 cm', visualHint: 'P = 4 × lado', options: ['28 cm', '49 cm', '14 cm', '21 cm'], answer: '28 cm' }
];

const TRIG_TARGETS = [
  { prompt: 'Toca el ángulo θ donde sen(θ) = 1/2', targetDeg: 30, hint: 'sen(30°) = 0.5' },
  { prompt: 'Toca el ángulo θ donde tan(θ) = 1', targetDeg: 45, hint: 'sen(45°) = cos(45°)' },
  { prompt: 'Toca el ángulo θ donde sen(θ) = 1', targetDeg: 90, hint: 'Punto más alto del círculo' },
  { prompt: 'Toca el ángulo θ donde cos(θ) = 1/2', targetDeg: 60, hint: 'cos(60°) = 0.5' }
] as const;

const FRACTION_TARGETS = [
  { num: 3, den: 5, label: '3/5' },
  { num: 3, den: 4, label: '3/4' },
  { num: 5, den: 8, label: '5/8' },
  { num: 2, den: 6, label: '2/6' }
] as const;

const DECIMAL_TARGETS = [
  { tenths: 3, label: '0.3 (3 décimos)' },
  { tenths: 7, label: '0.7 (7 décimos)' },
  { tenths: 5, label: '0.5 (mitad)' },
  { tenths: 8, label: '0.8 (8 décimos)' }
] as const;

export const CampGameLabMissionModal: React.FC<CampGameLabMissionModalProps> = ({
  topic,
  onOpenStudyTool,
  onClose,
  onCompleted
}) => {
  const [wins, setWins] = useState<number>(0);
  const [roundIdx, setRoundIdx] = useState<number>(0);
  const [feedback, setFeedback] = useState<'IDLE' | 'OK' | 'WRONG'>('IDLE');
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [paintedCount, setPaintedCount] = useState<number>(0);
  const [selectedAngle, setSelectedAngle] = useState<number>(0);

  const config = topic?.gameLabConfig;
  const targetWins = config?.targetWins ?? 3;

  const sprintItems = useMemo(() => {
    const key = config?.sprintTheme || 'PERCENTAGES';
    return SPRINT_BANKS[key] || SPRINT_BANKS.PERCENTAGES;
  }, [config?.sprintTheme]);

  if (!topic || !config) return null;

  const advanceAfterHit = async (isCorrect: boolean) => {
    if (isCorrect) {
      const nextWins = wins + 1;
      setWins(nextWins);
      setFeedback('OK');
      if (nextWins >= targetWins) {
        await CampsCurriculumService.recordTopicAttempt(topic.id, 100, {
          isSufficiencyBypass: false,
          unlockThresholdPct: 70
        });
        setTimeout(() => {
          setIsFinished(true);
          onCompleted();
        }, 450);
        return;
      }
      setTimeout(() => {
        setRoundIdx(prev => prev + 1);
        setPaintedCount(0);
        setFeedback('IDLE');
      }, 550);
    } else {
      setFeedback('WRONG');
      setTimeout(() => setFeedback('IDLE'), 700);
    }
  };

  const isVerticalEngine =
    config.engine === 'VERTICAL_SUM' ||
    config.engine === 'VERTICAL_SUB' ||
    config.engine === 'VERTICAL_MUL' ||
    config.engine === 'VERTICAL_DIV';

  const verticalOp: InlineVerticalOp =
    config.engine === 'VERTICAL_SUM'
      ? 'SUM'
      : config.engine === 'VERTICAL_SUB'
        ? 'SUB'
        : config.engine === 'VERTICAL_MUL'
          ? 'MUL'
          : 'DIV';

  const renderQuickChallengeBody = (item: QuickChallenge) => (
    <div className="space-y-3">
      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border-2 border-indigo-200/70 dark:border-indigo-800/60 text-center space-y-1">
        {item.visualHint && (
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-[11px] font-black font-mono">
            {item.visualHint}
          </span>
        )}
        <p className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-snug">
          {item.prompt}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {item.options.map(opt => (
          <button
            key={opt}
            type="button"
            disabled={feedback !== 'IDLE'}
            onClick={() => advanceAfterHit(opt === item.answer)}
            className="min-h-[46px] px-3 py-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-800 hover:border-indigo-500 bg-white dark:bg-slate-950 text-xs sm:text-sm font-black text-slate-900 dark:text-white active:scale-[0.98] transition-all"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );

  const modalContent = (
    <div
      className="fixed inset-0 z-[115] bg-slate-950/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full sm:max-w-xl max-h-[96vh] flex flex-col bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-indigo-300/40 dark:border-indigo-800 shadow-2xl overflow-hidden"
      >
        {/* Header gamificado morado/índigo */}
        <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-indigo-500/15 via-violet-500/10 to-amber-500/10 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-indigo-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-300 block">
                🎮 Paso {topic.order} • Laboratorio Gamificado
              </span>
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                {topic.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center shrink-0"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Barra de meta en vivo */}
        {!isFinished && (
          <div className="px-4 py-2 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 space-y-1.5 shrink-0">
            <div className="flex items-center justify-between text-xs font-black">
              <span className="text-slate-600 dark:text-slate-300 truncate pr-2">
                {config.emoji} {config.goalPrompt}
              </span>
              <span className="text-indigo-600 dark:text-indigo-400 shrink-0 inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-500" />
                {wins} / {targetWins}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-400 transition-all duration-300"
                style={{ width: `${Math.round((wins / targetWins) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Cuerpo interactivo 1-pantalla */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3">
          {isFinished ? (
            <div className="py-4 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-indigo-500 to-emerald-400 text-white flex items-center justify-center shadow-lg">
                <Award className="w-9 h-9" />
              </div>
              <div className="space-y-1">
                <div className="text-3xl tracking-widest">⭐⭐⭐</div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  ¡Laboratorio Dominado! (+100 XP)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Completaste los {targetWins} retos interactivos y desbloqueaste el siguiente paso de tu campamento.
                </p>
              </div>
              {onOpenStudyTool && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenStudyTool(config.toolId);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-indigo-500/15 border border-indigo-400/50 text-indigo-700 dark:text-indigo-300 text-xs font-black inline-flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Seguir jugando en el Simulador Completo</span>
                </button>
              )}
            </div>
          ) : (
            <>
              {/* 1. Cuaderno Vertical */}
              {isVerticalEngine && (
                <InlineVerticalMathExercise
                  key={`${topic.id}-${roundIdx}`}
                  op={verticalOp}
                  levelIndex={roundIdx + 1}
                  seedNonce={roundIdx}
                  onResolved={ok => advanceAfterHit(ok)}
                />
              )}

              {/* 2. Pintador de Fracciones */}
              {config.engine === 'FRACTION_PAINTER' && (() => {
                const target = FRACTION_TARGETS[roundIdx % FRACTION_TARGETS.length];
                return (
                  <div className="space-y-3.5 text-center">
                    <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-300/60 dark:border-indigo-800">
                      <span className="text-[10px] font-black uppercase text-indigo-600 dark:text-indigo-300 block">
                        Toca las casillas para pintar la fracción
                      </span>
                      <p className="text-2xl font-black text-slate-900 dark:text-white">
                        Pinta <span className="text-emerald-600 dark:text-emerald-400">{target.label}</span>
                      </p>
                    </div>
                    <div className="flex gap-1.5 justify-center">
                      {Array.from({ length: target.den }).map((_, i) => {
                        const isPainted = i < paintedCount;
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setPaintedCount(isPainted ? i : i + 1)}
                            className={`flex-1 h-16 rounded-xl border-2 font-black text-sm transition-all ${
                              isPainted
                                ? 'bg-emerald-500 border-emerald-600 text-slate-950 shadow-sm'
                                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-500'
                            }`}
                          >
                            1/{target.den}
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-xs font-black text-slate-600 dark:text-slate-300">
                      Pintado: <span className="text-emerald-600 dark:text-emerald-400">{paintedCount}/{target.den}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => advanceAfterHit(paintedCount === target.num)}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-sm"
                    >
                      Comprobar Fracción
                    </button>
                  </div>
                );
              })()}

              {/* 3. Pintador de Decimales (barra de 10 décimos) */}
              {config.engine === 'DECIMAL_PAINTER' && (() => {
                const target = DECIMAL_TARGETS[roundIdx % DECIMAL_TARGETS.length];
                return (
                  <div className="space-y-3.5 text-center">
                    <div className="p-3 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-300/60 dark:border-sky-800">
                      <span className="text-[10px] font-black uppercase text-sky-600 dark:text-sky-300 block">
                        Toca las columnas (cada una vale 0.1)
                      </span>
                      <p className="text-xl font-black text-slate-900 dark:text-white">
                        Pinta <span className="text-sky-600 dark:text-sky-400">{target.label}</span>
                      </p>
                    </div>
                    <div className="grid grid-cols-10 gap-1">
                      {Array.from({ length: 10 }).map((_, i) => {
                        const isPainted = i < paintedCount;
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setPaintedCount(isPainted ? i : i + 1)}
                            className={`h-16 rounded-lg border-2 transition-all ${
                              isPainted
                                ? 'bg-sky-500 border-sky-600 shadow-sm'
                                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                            }`}
                            aria-label={`Décimo ${i + 1}`}
                          />
                        );
                      })}
                    </div>
                    <p className="text-xs font-black text-slate-600 dark:text-slate-300">
                      Pintado: <span className="text-sky-600 dark:text-sky-400">0.{paintedCount} ({paintedCount * 10}%)</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => advanceAfterHit(paintedCount === target.tenths)}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-emerald-400 text-slate-950 font-black text-sm"
                    >
                      Comprobar Decimal
                    </button>
                  </div>
                );
              })()}

              {/* 4. Escalera Métrica */}
              {config.engine === 'METRIC_STAIRS' &&
                renderQuickChallengeBody(METRIC_CHALLENGES[roundIdx % METRIC_CHALLENGES.length])}

              {/* 5. Balanza de Ecuaciones */}
              {config.engine === 'EQUATION_BALANCE' && (() => {
                const item = BALANCE_CHALLENGES[roundIdx % BALANCE_CHALLENGES.length];
                return (
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 border-2 border-amber-400/50 text-center space-y-2">
                      <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-300 block">
                        ⚖️ Equilibra ambos platillos y despeja x
                      </span>
                      <div className="flex items-center justify-center gap-3">
                        <div className="px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border-2 border-amber-400 font-mono text-lg font-black text-slate-900 dark:text-white">
                          {item.leftPan}
                        </div>
                        <span className="text-xl font-black text-amber-600">=</span>
                        <div className="px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border-2 border-emerald-400 font-mono text-lg font-black text-slate-900 dark:text-white">
                          {item.rightPan}
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {item.options.map(opt => (
                        <button
                          key={opt}
                          type="button"
                          disabled={feedback !== 'IDLE'}
                          onClick={() => advanceAfterHit(opt === item.answer)}
                          className="min-h-[46px] py-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-800 hover:border-amber-500 bg-white dark:bg-slate-950 font-mono text-sm font-black text-slate-900 dark:text-white"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* 6. Geometría Visual */}
              {config.engine === 'GEOMETRY_LAB' &&
                renderQuickChallengeBody(GEOM_CHALLENGES[roundIdx % GEOM_CHALLENGES.length])}

              {/* 7. Círculo Trigonométrico */}
              {config.engine === 'TRIG_CIRCLE' && (() => {
                const item = TRIG_TARGETS[roundIdx % TRIG_TARGETS.length];
                const rad = (selectedAngle * Math.PI) / 180;
                const px = 110 + 70 * Math.cos(rad);
                const py = 90 - 70 * Math.sin(rad);
                return (
                  <div className="space-y-3 text-center">
                    <div className="p-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-300/60 dark:border-indigo-800">
                      <p className="text-sm font-black text-slate-900 dark:text-white">{item.prompt}</p>
                      <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-300">
                        Pista: {item.hint}
                      </span>
                    </div>
                    <svg viewBox="0 0 220 180" className="w-44 h-36 mx-auto">
                      <line x1="20" y1="90" x2="200" y2="90" stroke="#94a3b8" strokeWidth="1" />
                      <line x1="110" y1="10" x2="110" y2="170" stroke="#94a3b8" strokeWidth="1" />
                      <circle cx="110" cy="90" r="70" fill="none" stroke="#6366f1" strokeWidth="2" />
                      <line x1="110" y1="90" x2={px} y2={py} stroke="#f59e0b" strokeWidth="3" />
                      <line x1={px} y1="90" x2={px} y2={py} stroke="#10b981" strokeWidth="3.5" />
                      <circle cx={px} cy={py} r="5.5" fill="#f59e0b" />
                    </svg>
                    <div className="grid grid-cols-5 gap-1.5">
                      {[0, 30, 45, 60, 90].map(deg => (
                        <button
                          key={deg}
                          type="button"
                          onClick={() => setSelectedAngle(deg)}
                          className={`py-2 rounded-xl text-xs font-black border-2 ${
                            selectedAngle === deg
                              ? 'bg-indigo-500 text-white border-indigo-500'
                              : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800'
                          }`}
                        >
                          {deg}°
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => advanceAfterHit(selectedAngle === item.targetDeg)}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-emerald-400 text-white font-black text-sm"
                    >
                      Confirmar {selectedAngle}°
                    </button>
                  </div>
                );
              })()}

              {/* 8. Reto Relámpago Temático */}
              {config.engine === 'BLITZ_SPRINT' &&
                renderQuickChallengeBody(sprintItems[roundIdx % sprintItems.length])}

              {/* Feedback instantáneo */}
              {feedback !== 'IDLE' && (
                <div
                  className={`p-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 animate-fadeIn ${
                    feedback === 'OK'
                      ? 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-200'
                      : 'bg-rose-500/20 text-rose-800 dark:text-rose-200'
                  }`}
                >
                  {feedback === 'OK' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>¡Exacto! Siguiente reto...</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" />
                      <span>¡Casi! Intenta otra vez</span>
                    </>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-2.5 sm:p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 shrink-0">
          {isFinished ? (
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-black text-sm"
            >
              Continuar Mi Camino Secuencial →
            </button>
          ) : (
            onOpenStudyTool && (
              <button
                type="button"
                onClick={() => onOpenStudyTool(config.toolId)}
                className="w-full py-2 rounded-xl text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Abrir simulador libre completo →
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};
