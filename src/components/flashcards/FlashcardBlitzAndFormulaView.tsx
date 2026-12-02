import React, { useEffect, useMemo, useState } from 'react';
import {
  Zap,
  RotateCcw,
  CheckCircle2,
  Printer,
  ChevronRight,
  BookOpen,
  Flame
} from 'lucide-react';
import { MathRenderer } from '../socratic/MathRenderer';
import { SpeakTextButton } from '../common/SpeakTextButton';

interface FlashcardItem {
  readonly id: string;
  readonly category: 'MATEMATICA_FISICA' | 'QUIMICA_BIOLOGIA' | 'HISTORIA_CIVICA' | 'NORMATIVA_LECTURA';
  readonly categoryLabel: string;
  readonly frontQuestion: string;
  readonly backAnswerLatex: string;
  readonly pocketRule: string;
  readonly sourceRef: string;
}

const OFFICIAL_FLASHCARDS_DECK: ReadonlyArray<FlashcardItem> = [
  {
    id: 'fc-01',
    category: 'MATEMATICA_FISICA',
    categoryLabel: 'Física • Cinemática',
    frontQuestion: '¿Cuál es la altura máxima en lanzamiento vertical hacia arriba?',
    backAnswerLatex: '$h_{\\max} = \\frac{v_0^2}{2g}$',
    pocketRule: 'En el punto más alto la velocidad final vertical siempre vale cero ($v_f = 0$).',
    sourceRef: 'Texto Guía Física Prefacultativo • Cinemática'
  },
  {
    id: 'fc-02',
    category: 'MATEMATICA_FISICA',
    categoryLabel: 'Matemática • Álgebra',
    frontQuestion: '¿Cuándo una ecuación cuadrática $ax^2 + bx + c = 0$ tiene raíces reales iguales?',
    backAnswerLatex: 'Cuando el discriminante vale cero: $\\Delta = b^2 - 4ac = 0$',
    pocketRule: 'Si $\\Delta > 0$ hay 2 raíces reales distintas; si $\\Delta < 0$ no tiene raíces reales.',
    sourceRef: 'Álgebra de Baldor • Ecuaciones de 2do Grado'
  },
  {
    id: 'fc-03',
    category: 'MATEMATICA_FISICA',
    categoryLabel: 'Física • Conversión Rápida',
    frontQuestion: '¿Cómo conviertes en 2 segundos de $\\text{km/h}$ a $\\text{m/s}$ sin calculadora?',
    backAnswerLatex: 'Divides entre $3.6$ (o multiplicas por $\\frac{5}{18}$). Ej: $72\\text{ km/h} = 20\\text{ m/s}$',
    pocketRule: 'Memoriza la escala base: $36\\text{ km/h} = 10\\text{ m/s}$, $72 = 20$, $108 = 30$.',
    sourceRef: 'Física Mecánica • Sistema Internacional'
  },
  {
    id: 'fc-04',
    category: 'QUIMICA_BIOLOGIA',
    categoryLabel: 'Química • Gases Ideales',
    frontQuestion: '¿Cuál es la Ecuación de Estado de los Gases Ideales y el volumen molar en CN?',
    backAnswerLatex: '$P \\cdot V = n \\cdot R \\cdot T$ • En C.N. ($0^\\circ\\text{C}, 1\\text{ atm}$): $1\\text{ mol} = 22.4\\text{ L}$',
    pocketRule: 'Jamás reemplaces temperatura en Celsius; suma siempre $+273$ para pasar a Kelvin ($K$).',
    sourceRef: 'Química General • Estado Gaseoso'
  },
  {
    id: 'fc-05',
    category: 'QUIMICA_BIOLOGIA',
    categoryLabel: 'Biología • Citología',
    frontQuestion: '¿Qué organelo produce ATP mediante respiración celular aeróbica?',
    backAnswerLatex: 'La Mitocondria (ciclo de Krebs en matriz + cadena respiratoria en crestas)',
    pocketRule: 'Mitocondria = energía ATP; Ribosoma = síntesis de proteínas; Lisosoma = digestión celular.',
    sourceRef: 'Biología Celular FMENT / USFX'
  },
  {
    id: 'fc-06',
    category: 'HISTORIA_CIVICA',
    categoryLabel: 'Historia de Bolivia',
    frontQuestion: '¿En qué fecha se firmó el Acta de Independencia de Bolivia y en honor a qué batalla?',
    backAnswerLatex: '6 de agosto de 1825 en Chuquisaca, en honor a la Batalla de Junín (6 de agosto de 1824)',
    pocketRule: 'Junín = 6 de agosto de 1824 (Bolívar); Ayacucho = 9 de diciembre de 1824 (Sucre).',
    sourceRef: 'Banco Oficial Historia de Bolivia • COLMIL / CEUB'
  },
  {
    id: 'fc-07',
    category: 'HISTORIA_CIVICA',
    categoryLabel: 'Constitución Política del Estado',
    frontQuestion: 'Según el Art. 1 de la CPE, ¿cómo se constituye Bolivia?',
    backAnswerLatex: 'Estado Unitario Social de Derecho Plurinacional Comunitario, libre, independiente, soberano, democrático e intercultural',
    pocketRule: 'Se funda en la pluralidad y el pluralismo político, económico, jurídico, cultural y lingüístico.',
    sourceRef: 'CPE Bolivia • Art. 1'
  },
  {
    id: 'fc-08',
    category: 'NORMATIVA_LECTURA',
    categoryLabel: 'Ley 070 • ESFM',
    frontQuestion: '¿Cuáles son las 4 dimensiones de evaluación del Modelo Educativo Sociocomunitario Productivo?',
    backAnswerLatex: 'Ser (valores), Saber (teoría/conocimientos), Hacer (práctica/producción) y Decidir (impacto comunitario)',
    pocketRule: 'Si el caso habla de liderazgo o transformación de la comunidad, la respuesta siempre es DECIDIR.',
    sourceRef: 'Ley N° 070 Avelino Siñani - Elizardo Pérez'
  },
  {
    id: 'fc-09',
    category: 'NORMATIVA_LECTURA',
    categoryLabel: 'Comprensión Lectora • Regla de Oro',
    frontQuestion: '¿Qué palabras delatan casi siempre un inciso trampa en Comprensión Lectora?',
    backAnswerLatex: 'Adverbios y cuantificadores absolutos: "SIEMPRE", "NUNCA", "TODOS", "EXCLUSIVAMENTE", "ÚNICAMENTE"',
    pocketRule: 'En textos científicos casi nunca hay afirmaciones absolutas; verifica solo lo escrito en el texto.',
    sourceRef: 'Repositorio Académico ESFM • Lectura Crítica'
  }
];

export const FlashcardBlitzAndFormulaView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [blitzMode, setBlitzMode] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(5);
  const [masteredIds, setMasteredIds] = useState<ReadonlyArray<string>>([]);

  const filteredDeck = useMemo(
    () =>
      selectedCategory === 'ALL'
        ? OFFICIAL_FLASHCARDS_DECK
        : OFFICIAL_FLASHCARDS_DECK.filter(c => c.category === selectedCategory),
    [selectedCategory]
  );

  const activeCard = filteredDeck[currentIndex % filteredDeck.length] || OFFICIAL_FLASHCARDS_DECK[0];

  useEffect(() => {
    setIsFlipped(false);
    setSecondsLeft(5);
  }, [currentIndex, selectedCategory]);

  useEffect(() => {
    if (!blitzMode || isFlipped) return;
    const timer = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          setIsFlipped(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [blitzMode, isFlipped, currentIndex]);

  const handlePrintPocketFormulaSheet = () => {
    const rowsHtml = OFFICIAL_FLASHCARDS_DECK.map(
      (item, idx) => `
      <div class="card">
        <div class="cat">${idx + 1}. ${item.categoryLabel} — <em>${item.sourceRef}</em></div>
        <div class="q">${item.frontQuestion}</div>
        <div class="ans">${item.backAnswerLatex.replace(/\$/g, '')}</div>
        <div class="rule">⚡ Regla de Bolsillo: ${item.pocketRule.replace(/\$/g, '')}</div>
      </div>`
    ).join('');

    const win = window.open('', '_blank', 'width=900,height=760');
    if (!win) return;
    win.document.open();
    win.document.write(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Formulario Oficial de Bolsillo — proyectoedu.cloud</title>
  <style>
    @page { size: letter; margin: 10mm; }
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; font-size: 11px; margin: 0; padding: 14px; }
    .top { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0f172a; padding-bottom: 8px; margin-bottom: 12px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .card { border: 1px solid #94a3b8; border-radius: 6px; padding: 8px; break-inside: avoid; }
    .cat { font-size: 9px; font-weight: 800; text-transform: uppercase; color: #0369a1; margin-bottom: 3px; }
    .q { font-weight: 700; margin-bottom: 4px; }
    .ans { background: #f1f5f9; padding: 4px 6px; border-radius: 4px; font-weight: 800; margin-bottom: 4px; }
    .rule { font-size: 10px; color: #334155; }
    @media print { button { display: none; } }
  </style>
</head>
<body>
  <div class="top">
    <div>
      <h1 style="margin:0;font-size:16px;">📋 Formulario Oficial de Bolsillo & Reglas de Oro — proyectoedu.cloud</h1>
      <span>Repaso rápido pre-examen (Fórmulas, Leyes, Historia y Descarte de Trampas)</span>
    </div>
    <button onclick="window.print()" style="padding:8px 14px;background:#06b6d4;border:none;border-radius:6px;font-weight:800;cursor:pointer;">🖨️ Imprimir / Guardar PDF</button>
  </div>
  <div class="grid">${rowsHtml}</div>
</body>
</html>`);
    win.document.close();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fadeIn">
      <header className="relative overflow-hidden p-4 sm:p-7 rounded-3xl selah-card space-y-3">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 via-orange-400 to-cyan-500" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-800 dark:text-amber-300 text-[11px] font-black uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span>Entrenamiento de Reflejos Rápidos y Memoria Activa</span>
            </div>
            <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Flashcards Relámpago & Formulario de Bolsillo
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Repasa fórmulas clave de memoria muscular y descarga el formulario imprimible para tu examen.
            </p>
          </div>

          <button
            type="button"
            onClick={handlePrintPocketFormulaSheet}
            className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-cyan-400 text-slate-800 dark:text-cyan-300 text-xs font-black flex items-center gap-2 self-start sm:self-auto shrink-0 shadow-2xs transition-all"
          >
            <Printer className="w-4 h-4 text-cyan-500" />
            <span>Formulario Bolsillo (PDF)</span>
          </button>
        </div>
      </header>

      {/* Controles superiores */}
      <div className="flex flex-wrap items-center justify-between gap-3 selah-card rounded-2xl p-3.5 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'ALL', label: 'Todas' },
            { id: 'MATEMATICA_FISICA', label: 'Matemática & Física' },
            { id: 'QUIMICA_BIOLOGIA', label: 'Química & Biología' },
            { id: 'HISTORIA_CIVICA', label: 'Historia & CPE' },
            { id: 'NORMATIVA_LECTURA', label: 'Ley 070 & Lectura' }
          ].map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.id);
                setCurrentIndex(0);
              }}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setBlitzMode(prev => !prev);
            setSecondsLeft(5);
          }}
          className={`px-3.5 py-2 rounded-xl font-black flex items-center gap-1.5 border transition-all ${
            blitzMode
              ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
          }`}
        >
          <Flame className="w-3.5 h-3.5" />
          <span>{blitzMode ? `Modo 5s Activo (${secondsLeft}s)` : 'Activar Reto 5 Segundos'}</span>
        </button>
      </div>

      {/* Tarjeta Flashcard Interactiva */}
      <div className="selah-card rounded-3xl p-5 sm:p-8 space-y-6">
        <div className="flex items-center justify-between gap-2 text-xs flex-wrap">
          <span className="px-2.5 py-1 rounded-xl bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 font-black uppercase text-[10px]">
            {activeCard.categoryLabel}
          </span>
          <div className="flex items-center gap-2">
            <SpeakTextButton
              speechKey={`flashcard-${activeCard.id}`}
              text={`${activeCard.frontQuestion}. Respuesta: ${activeCard.backAnswerLatex}. Regla de bolsillo: ${activeCard.pocketRule}`}
              labelIdle="Escuchar tarjeta"
            />
            <span className="font-mono text-slate-500 dark:text-slate-400">
              {(currentIndex % filteredDeck.length) + 1} / {filteredDeck.length} • Dominadas:{' '}
              <strong className="text-emerald-500">{masteredIds.length}</strong>
            </span>
          </div>
        </div>

        <div className="min-h-[150px] flex flex-col justify-center space-y-4 py-2">
          <div className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
            <MathRenderer text={activeCard.frontQuestion} />
          </div>

          {isFlipped ? (
            <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800 animate-fadeIn">
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-600/50 text-sm sm:text-base font-bold text-emerald-900 dark:text-emerald-200">
                <MathRenderer text={activeCard.backAnswerLatex} />
              </div>
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-700/40 text-xs text-amber-900 dark:text-amber-200">
                <strong>⚡ Regla de Bolsillo:</strong>{' '}
                <MathRenderer text={activeCard.pocketRule} />
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-cyan-500" />
                <span>Fuente: {activeCard.sourceRef}</span>
              </span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsFlipped(true)}
              className="w-full py-6 rounded-2xl border-2 border-dashed border-cyan-400/50 hover:border-cyan-400 bg-cyan-500/5 text-cyan-700 dark:text-cyan-300 font-black text-sm transition-all"
            >
              👆 Toca aquí para revelar la Fórmula / Respuesta Oficial
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setIsFlipped(prev => !prev)}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isFlipped ? 'Ocultar Respuesta' : 'Mostrar Respuesta'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (!masteredIds.includes(activeCard.id)) {
                  setMasteredIds([...masteredIds, activeCard.id]);
                }
                setCurrentIndex(prev => prev + 1);
              }}
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>¡Ya la domino!</span>
            </button>

            <button
              type="button"
              onClick={() => setCurrentIndex(prev => prev + 1)}
              className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs flex items-center gap-1.5"
            >
              <span>Siguiente</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
