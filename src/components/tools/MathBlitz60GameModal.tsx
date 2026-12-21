import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Flame, Play, RotateCcw, Swords, Timer, Trophy, X } from 'lucide-react';

interface MathBlitz60GameModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onBackToHub?: () => void;
}

type BlitzTopic = 'MIXTO' | 'ARITMETICA' | 'DECIMALES' | 'REGLA_TRES';

interface BlitzItem {
  readonly prompt: string;
  readonly options: ReadonlyArray<string>;
  readonly correctAnswer: string;
}

const BEST_SCORE_KEY = 'selah_math_blitz_best_score_v1';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleStrings(arr: ReadonlyArray<string>): ReadonlyArray<string> {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildBlitzItem(topic: BlitzTopic): BlitzItem {
  const picked =
    topic === 'MIXTO'
      ? (['ARITMETICA', 'DECIMALES', 'REGLA_TRES'] as const)[randInt(0, 2)]
      : topic;

  if (picked === 'DECIMALES') {
    const a = randInt(1, 9) + 0.5;
    const b = [0.25, 0.5, 1.25, 2.5][randInt(0, 3)];
    const ans = Number((a + b).toFixed(2));
    const opts = new Set<string>([
      ans.toFixed(2),
      (ans + 1).toFixed(2),
      Math.max(0.5, ans - 0.5).toFixed(2),
      (ans + 0.25).toFixed(2)
    ]);
    return {
      prompt: `${a.toFixed(1)} + ${b.toFixed(2)} = ?`,
      options: shuffleStrings(Array.from(opts).slice(0, 4)),
      correctAnswer: ans.toFixed(2)
    };
  }

  if (picked === 'REGLA_TRES') {
    const scenarios = [
      { prompt: '20% de 150 = ?', ans: '30', d: ['20', '45', '15'] },
      { prompt: '25% de 80 = ?', ans: '20', d: ['25', '16', '40'] },
      { prompt: '2.5 km en metros = ?', ans: '2500 m', d: ['250 m', '25 m', '25000 m'] },
      { prompt: '4 obreros → 6 días · 8 obreros → ?', ans: '3 días', d: ['12 días', '4 días', '2 días'] },
      { prompt: '3 cuadernos → Bs. 18 · 5 cuadernos → ?', ans: 'Bs. 30', d: ['Bs. 24', 'Bs. 36', 'Bs. 25'] }
    ];
    const s = scenarios[randInt(0, scenarios.length - 1)];
    return {
      prompt: s.prompt,
      options: shuffleStrings([s.ans, ...s.d]),
      correctAnswer: s.ans
    };
  }

  // ARITMETICA
  const x = randInt(3, 12);
  const y = randInt(2, 9);
  const z = randInt(1, 9);
  const ans = x * y + z;
  const opts = new Set<string>([
    String(ans),
    String(x * (y + z)),
    String(ans + y),
    String(Math.max(1, ans - z))
  ]);
  while (opts.size < 4) opts.add(String(ans + randInt(2, 11)));
  return {
    prompt: `${x} × ${y} + ${z} = ?`,
    options: shuffleStrings(Array.from(opts).slice(0, 4)),
    correctAnswer: String(ans)
  };
}

export const MathBlitz60GameModal: React.FC<MathBlitz60GameModalProps> = ({
  isOpen,
  onClose,
  onBackToHub
}) => {
  const [topic, setTopic] = useState<BlitzTopic>('MIXTO');
  const [phase, setPhase] = useState<'READY' | 'PLAYING' | 'OVER'>('READY');
  const [secondsLeft, setSecondsLeft] = useState<number>(60);
  const [score, setScore] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [correctTotal, setCorrectTotal] = useState<number>(0);
  const [flashState, setFlashState] = useState<'NONE' | 'HIT' | 'MISS'>('NONE');
  const [currentItem, setCurrentItem] = useState<BlitzItem>(() => buildBlitzItem('MIXTO'));
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(BEST_SCORE_KEY) || '0') || 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    if (!isOpen || phase !== 'PLAYING') return;
    const timer = window.setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          setPhase('OVER');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isOpen, phase]);

  useEffect(() => {
    if (phase === 'OVER' && score > bestScore) {
      setBestScore(score);
      try {
        localStorage.setItem(BEST_SCORE_KEY, String(score));
      } catch {
        // ignore
      }
    }
  }, [phase, score, bestScore]);

  if (!isOpen) return null;

  const startGame = () => {
    setScore(0);
    setCombo(0);
    setCorrectTotal(0);
    setSecondsLeft(60);
    setFlashState('NONE');
    setCurrentItem(buildBlitzItem(topic));
    setPhase('PLAYING');
  };

  const handleAnswer = (picked: string) => {
    if (phase !== 'PLAYING') return;
    if (picked === currentItem.correctAnswer) {
      const nextCombo = combo + 1;
      const multiplier = Math.min(4, 1 + Math.floor(nextCombo / 3));
      setCombo(nextCombo);
      setCorrectTotal(prev => prev + 1);
      setScore(prev => prev + 10 * multiplier);
      setFlashState('HIT');
    } else {
      setCombo(0);
      setFlashState('MISS');
    }
    setCurrentItem(buildBlitzItem(topic));
    window.setTimeout(() => setFlashState('NONE'), 220);
  };

  const multiplier = Math.min(4, 1 + Math.floor(combo / 3));

  const content = (
    <div
      className="fixed inset-0 z-[110] bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full sm:max-w-lg max-h-[92vh] flex flex-col bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
      >
        <div className="px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            {onBackToHub && (
              <button
                type="button"
                onClick={onBackToHub}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                aria-label="Volver a herramientas"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="w-9 h-9 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
              <Swords className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                Reto Relámpago 60s
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Agilidad mental con combos • Récord: {bestScore} pts
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {phase === 'READY' && (
            <div className="space-y-4 text-center">
              <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-rose-500 to-amber-400 text-white flex items-center justify-center shadow-lg">
                <Swords className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  ¿Cuántos puntos haces en 60 segundos?
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Cada 3 aciertos seguidos activas multiplicador de Combo (x2, x3, x4).
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'MIXTO', label: '🎲 Mixto (Todo)' },
                    { id: 'ARITMETICA', label: '🧮 Aritmética' },
                    { id: 'DECIMALES', label: '🔢 Decimales' },
                    { id: 'REGLA_TRES', label: '⚖️ Regla de 3 / %' }
                  ] as const
                ).map(t => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTopic(t.id)}
                    className={`py-2.5 px-3 rounded-2xl border-2 text-xs font-black transition-all ${
                      topic === t.id
                        ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-800 dark:text-rose-200'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={startGame}
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-400 text-slate-950 font-black text-sm inline-flex items-center justify-center gap-2 shadow-lg"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>¡Empezar 60 segundos!</span>
              </button>
            </div>
          )}

          {phase === 'PLAYING' && (
            <div className="space-y-4">
              {/* HUD: Reloj, Puntaje y Combo */}
              <div className="grid grid-cols-3 gap-2">
                <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center">
                  <span className="text-[10px] font-black uppercase text-slate-500 flex items-center justify-center gap-1">
                    <Timer className="w-3 h-3" /> Tiempo
                  </span>
                  <strong className={`text-xl font-black ${secondsLeft <= 10 ? 'text-rose-500' : 'text-slate-900 dark:text-white'}`}>
                    {secondsLeft}s
                  </strong>
                </div>
                <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center">
                  <span className="text-[10px] font-black uppercase text-slate-500 block">Puntos</span>
                  <strong className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                    {score}
                  </strong>
                </div>
                <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center">
                  <span className="text-[10px] font-black uppercase text-slate-500 flex items-center justify-center gap-1">
                    <Flame className="w-3 h-3 text-amber-500" /> Combo
                  </span>
                  <strong className="text-xl font-black text-amber-600 dark:text-amber-400">
                    x{multiplier}
                  </strong>
                </div>
              </div>

              {/* Pregunta gigante */}
              <div
                className={`p-6 rounded-3xl border-2 text-center transition-colors ${
                  flashState === 'HIT'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500'
                    : flashState === 'MISS'
                      ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-500'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                }`}
              >
                <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                  {currentItem.prompt}
                </span>
              </div>

              {/* 4 botones grandes táctiles */}
              <div className="grid grid-cols-2 gap-2.5">
                {currentItem.options.map((opt, idx) => (
                  <button
                    key={`${opt}-${idx}`}
                    type="button"
                    onClick={() => handleAnswer(opt)}
                    className="min-h-[58px] p-3 rounded-2xl bg-white dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 hover:border-amber-400 active:scale-95 text-base font-black text-slate-900 dark:text-white transition-all"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {phase === 'OVER' && (
            <div className="py-4 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 to-emerald-400 text-slate-950 flex items-center justify-center shadow-lg">
                <Trophy className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  ¡Tiempo! Hiciste {score} puntos 🎉
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Aciertos totales: <strong>{correctTotal}</strong> • Récord personal: <strong>{bestScore} pts</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={startGame}
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-400 text-slate-950 font-black text-sm inline-flex items-center justify-center gap-2 shadow-lg"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Jugar otra ronda de 60s</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
};
