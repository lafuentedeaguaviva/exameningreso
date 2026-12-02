import React, { useState } from 'react';
import { TrendingUp, Sparkles, BarChart3, CheckCircle2 } from 'lucide-react';
import { DesignTokens } from '../../styles/designTokens';

type TrackId = 'ESFM' | 'UMSA' | 'COLMIL';

interface TrackVisualData {
  readonly id: TrackId;
  readonly label: string;
  readonly subtitle: string;
  readonly avgJump: string;
  readonly targetCut: number;
  readonly selahCurve: ReadonlyArray<number>; // 5 puntos: Inicio, Sem 1, Sem 2, Sem 3, Sem 4
  readonly traditionalCurve: ReadonlyArray<number>;
  readonly subjects: ReadonlyArray<{ readonly name: string; readonly pct: number; readonly color: string }>;
}

const TRACKS: ReadonlyArray<TrackVisualData> = [
  {
    id: 'ESFM',
    label: 'ESFM (Normales)',
    subtitle: 'Simulación de avance en 4 semanas practicando 20 min/día',
    avgJump: '+31 pts',
    targetCut: 75,
    selahCurve: [46, 58, 69, 79, 88],
    traditionalCurve: [46, 49, 53, 56, 61],
    subjects: [
      { name: 'Comprensión Lectora', pct: 89, color: 'from-cyan-400 to-teal-400' },
      { name: 'Razonamiento Lógico', pct: 84, color: 'from-violet-400 to-fuchsia-400' },
      { name: 'Conocimientos Generales y Ley 070', pct: 91, color: 'from-emerald-400 to-teal-400' },
      { name: 'Juicio Situacional', pct: 86, color: 'from-amber-400 to-orange-400' }
    ]
  },
  {
    id: 'UMSA',
    label: 'UMSA / Univ. Públicas',
    subtitle: 'Evolución típica en carreras de alta demanda (Medicina, Ingeniería)',
    avgJump: '+28 pts',
    targetCut: 70,
    selahCurve: [42, 54, 65, 74, 83],
    traditionalCurve: [42, 46, 50, 54, 58],
    subjects: [
      { name: 'Matemática y Cálculo', pct: 82, color: 'from-cyan-400 to-blue-500' },
      { name: 'Física Aplicada', pct: 79, color: 'from-violet-400 to-indigo-400' },
      { name: 'Química y Biología', pct: 86, color: 'from-emerald-400 to-cyan-400' },
      { name: 'Lenguaje y Redacción', pct: 88, color: 'from-amber-400 to-yellow-400' }
    ]
  },
  {
    id: 'COLMIL',
    label: 'COLMIL / ANAPOL',
    subtitle: 'Entrenamiento intensivo en velocidad y precisión cronometrada',
    avgJump: '+34 pts',
    targetCut: 72,
    selahCurve: [44, 57, 68, 78, 86],
    traditionalCurve: [44, 48, 52, 55, 60],
    subjects: [
      { name: 'Psicotécnico y Velocidad', pct: 90, color: 'from-cyan-400 to-teal-400' },
      { name: 'Historia y Geografía de Bolivia', pct: 87, color: 'from-amber-400 to-orange-400' },
      { name: 'Lenguaje y Ortografía', pct: 84, color: 'from-emerald-400 to-teal-400' },
      { name: 'Matemática y Física', pct: 81, color: 'from-violet-400 to-fuchsia-400' }
    ]
  }
];

const WEEK_LABELS = ['Inicio', 'Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'] as const;

function buildSvgPoints(values: ReadonlyArray<number>): string {
  const width = 360;
  const height = 150;
  const padX = 20;
  const padY = 16;
  const usableW = width - padX * 2;
  const usableH = height - padY * 2;

  return values
    .map((val, idx) => {
      const x = padX + (idx / (values.length - 1)) * usableW;
      const y = height - padY - ((val - 30) / 70) * usableH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

function buildSvgAreaPath(values: ReadonlyArray<number>): string {
  const pts = buildSvgPoints(values).split(' ');
  const firstX = pts[0].split(',')[0];
  const lastX = pts[pts.length - 1].split(',')[0];
  return `M ${firstX},134 L ${pts.join(' L ')} L ${lastX},134 Z`;
}

export const LandingProgressChartSection: React.FC = () => {
  const [selectedTrackId, setSelectedTrackId] = useState<TrackId>('ESFM');
  const track = TRACKS.find(t => t.id === selectedTrackId) || TRACKS[0];

  const selahPoints = buildSvgPoints(track.selahCurve);
  const tradPoints = buildSvgPoints(track.traditionalCurve);
  const selahArea = buildSvgAreaPath(track.selahCurve);
  const cutY = 150 - 16 - ((track.targetCut - 30) / 70) * (150 - 32);

  return (
    <section id="progreso" className="py-14 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Resultados medibles en gráficos reales</span>
        </span>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Mira cómo sube tu puntaje semana a semana
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Elige tu institución objetivo para ver la curva de avance y el dominio por materia con el método proyectoedu.cloud.
        </p>
      </div>

      {/* Selector de institución táctil para celular */}
      <div className="flex flex-wrap justify-center gap-2 mb-7">
        {TRACKS.map(t => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSelectedTrackId(t.id)}
            className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all active:scale-95 ${
              selectedTrackId === t.id
                ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Gráfico SVG de Curva de Progreso */}
        <div className={`lg:col-span-7 ${DesignTokens.surface.card} rounded-3xl p-5 sm:p-6 flex flex-col justify-between space-y-4`}>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-500" />
                <span>Curva de Puntaje · {track.label}</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{track.subtitle}</p>
            </div>
            <span className="px-3 py-1 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-black">
              {track.avgJump} promedio
            </span>
          </div>

          <div className="w-full rounded-2xl bg-slate-950 p-3 sm:p-4 border border-slate-800">
            <svg viewBox="0 0 360 165" className="w-full h-auto overflow-visible" role="img" aria-label="Gráfico comparativo de puntaje con proyectoedu.cloud versus estudio tradicional">
              <defs>
                <linearGradient id="selahAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Línea punteada de nota mínima de ingreso */}
              <line
                x1="20"
                y1={cutY}
                x2="340"
                y2={cutY}
                stroke="#34d399"
                strokeDasharray="4 4"
                strokeWidth="1.2"
                opacity="0.7"
              />
              <text x="340" y={cutY - 5} textAnchor="end" fill="#34d399" fontSize="9" fontWeight="700">
                Meta de ingreso ({track.targetCut} pts)
              </text>

              {/* Área rellena Selah */}
              <path d={selahArea} fill="url(#selahAreaGrad)" />

              {/* Línea estudio tradicional */}
              <polyline
                fill="none"
                stroke="#64748b"
                strokeWidth="2"
                strokeDasharray="5 4"
                points={tradPoints}
              />

              {/* Línea Selah */}
              <polyline
                fill="none"
                stroke="#22d3ee"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={selahPoints}
              />

              {/* Puntos + Etiquetas de puntaje */}
              {selahPoints.split(' ').map((pt, idx) => {
                const [cx, cy] = pt.split(',');
                return (
                  <g key={WEEK_LABELS[idx]}>
                    <circle cx={cx} cy={cy} r="4.5" fill="#0f172a" stroke="#22d3ee" strokeWidth="2.5" />
                    <text x={cx} y={Number(cy) - 9} textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="800">
                      {track.selahCurve[idx]}
                    </text>
                    <text x={cx} y="156" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="600">
                      {WEEK_LABELS[idx]}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-[11px] font-bold">
              <span className="inline-flex items-center gap-1.5 text-cyan-300">
                <span className="w-3 h-1 rounded-full bg-cyan-400" /> Con proyectoedu.cloud (Tutor IA + Revancha)
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <span className="w-3 h-0.5 border-t-2 border-dashed border-slate-500" /> Solo leyendo PDFs
              </span>
            </div>
          </div>
        </div>

        {/* Gráfico de Barras de Dominio por Materia */}
        <div className={`lg:col-span-5 ${DesignTokens.surface.card} rounded-3xl p-5 sm:p-6 flex flex-col justify-between space-y-4`}>
          <div>
            <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-500" />
              <span>Dominio por Materia</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              proyectoedu.cloud detecta tus materias débiles y te asigna ejercicios precisos hasta superar el 80%.
            </p>
          </div>

          <div className="space-y-4">
            {track.subjects.map(subj => (
              <div key={subj.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-800 dark:text-slate-200 truncate pr-2">{subj.name}</span>
                  <span className="text-slate-900 dark:text-white font-black">{subj.pct}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${subj.color} transition-all duration-500`}
                    style={{ width: `${subj.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-800 dark:text-emerald-300 font-semibold flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
            <span>Tu panel calcula en tiempo real qué tema estudiar hoy para subir más rápido tu puntaje.</span>
          </div>
        </div>
      </div>
    </section>
  );
};
