import React, { useEffect, useMemo, useState } from 'react';
import { X, Search, Zap, BookOpen, CheckCircle2, RotateCcw, Bone, Sparkles } from 'lucide-react';
import {
  ANATOMY_BONES_CATALOG,
  AnatomyBoneItem,
  BoneRegionId,
  MEDICAL_MNEMONICS_PACK
} from '../../data/medicalAnatomyAtlasData';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import { DesignTokens } from '../../styles/designTokens';

interface AnatomyAtlasModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

const REGION_FILTERS: ReadonlyArray<{ readonly id: BoneRegionId | 'TODOS'; readonly label: string }> = [
  { id: 'TODOS', label: 'Todos (206 huesos)' },
  { id: 'CRANEO', label: 'Cráneo (8)' },
  { id: 'CARA', label: 'Cara (14)' },
  { id: 'COLUMNA', label: 'Columna (33)' },
  { id: 'TORAX', label: 'Tórax (25)' },
  { id: 'EXTREMIDAD_SUP', label: 'M. Superior' },
  { id: 'EXTREMIDAD_INF', label: 'M. Inferior' }
];

export const AnatomyAtlasModal: React.FC<AnatomyAtlasModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'ATLAS' | 'BLITZ_5S' | 'MNEMOTECNIAS'>('ATLAS');
  const [regionFilter, setRegionFilter] = useState<BoneRegionId | 'TODOS'>('TODOS');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedBone, setSelectedBone] = useState<AnatomyBoneItem>(ANATOMY_BONES_CATALOG[4]); // Esfenoides

  // Estado del Entrenador Relámpago 5s
  const [blitzIndex, setBlitzIndex] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(5);
  const [isRevealed, setIsRevealed] = useState<boolean>(false);
  const [score, setScore] = useState<{ correct: number; total: number }>({ correct: 0, total: 0 });

  const filteredBones = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ANATOMY_BONES_CATALOG.filter(b => {
      const matchRegion = regionFilter === 'TODOS' || b.region === regionFilter;
      const matchQuery =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.regionLabel.toLowerCase().includes(q) ||
        b.keyExamFact.toLowerCase().includes(q);
      return matchRegion && matchQuery;
    });
  }, [regionFilter, searchQuery]);

  const currentBlitzBone = ANATOMY_BONES_CATALOG[blitzIndex % ANATOMY_BONES_CATALOG.length];

  useEffect(() => {
    if (!isOpen || activeTab !== 'BLITZ_5S' || isRevealed) return;
    if (secondsLeft <= 0) {
      setIsRevealed(true);
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft(prev => prev - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [isOpen, activeTab, isRevealed, secondsLeft]);

  if (!isOpen) return null;

  const handleNextBlitz = (knewIt: boolean) => {
    setScore(prev => ({
      correct: prev.correct + (knewIt ? 1 : 0),
      total: prev.total + 1
    }));
    setBlitzIndex(prev => (prev + 1) % ANATOMY_BONES_CATALOG.length);
    setSecondsLeft(5);
    setIsRevealed(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-fadeIn">
      <div className="w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Cabecera */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
              <Bone className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white truncate">
                Atlas Óseo de Bolsillo + Entrenador 5s (Medicina)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Disponible durante el estudio · Oculto automáticamente en el Simulador Oficial
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-2xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Cerrar Atlas Óseo"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-5 pt-3 pb-2 border-b border-slate-200/70 dark:border-slate-800/70 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('ATLAS')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-black whitespace-nowrap transition-colors ${
              activeTab === 'ATLAS'
                ? 'bg-rose-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Atlas Óseo Visual
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('BLITZ_5S');
              setSecondsLeft(5);
              setIsRevealed(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-black whitespace-nowrap transition-colors ${
              activeTab === 'BLITZ_5S'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            Entrenador Relámpago 5s
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('MNEMOTECNIAS')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-black whitespace-nowrap transition-colors ${
              activeTab === 'MNEMOTECNIAS'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Mnemotecnias Médicas ({MEDICAL_MNEMONICS_PACK.length})
          </button>
        </div>

        {/* Contenido */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {activeTab === 'ATLAS' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Buscar hueso o pista (ej. esfenoides, silla turca, 7-12-5, fémur)..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:border-rose-500"
                  />
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {REGION_FILTERS.map(rf => (
                    <button
                      key={rf.id}
                      type="button"
                      onClick={() => setRegionFilter(rf.id)}
                      className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap border transition-colors ${
                        regionFilter === rf.id
                          ? 'bg-rose-500/15 border-rose-500/40 text-rose-700 dark:text-rose-300'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {rf.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-5 space-y-2 max-h-[380px] overflow-y-auto pr-1">
                  {filteredBones.length === 0 ? (
                    <div className="p-6 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500">
                      No hay huesos que coincidan con tu búsqueda.
                    </div>
                  ) : (
                    filteredBones.map(bone => {
                      const active = selectedBone.id === bone.id;
                      return (
                        <button
                          key={bone.id}
                          type="button"
                          onClick={() => setSelectedBone(bone)}
                          className={`w-full text-left p-3 rounded-2xl border transition-all ${
                            active
                              ? 'bg-rose-500/10 border-rose-500/40 shadow-sm'
                              : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-black text-slate-900 dark:text-white">
                              {bone.name}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-slate-200/80 dark:bg-slate-800 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                              {bone.count}
                            </span>
                          </div>
                          <div className="text-[10px] font-bold text-rose-600 dark:text-rose-400 mt-0.5">
                            {bone.regionLabel} · Hueso {bone.boneType}
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>

                <div className={`lg:col-span-7 ${DesignTokens.surface.card} rounded-3xl p-4 space-y-3`}>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-rose-600 dark:text-rose-400">
                        {selectedBone.regionLabel} · {selectedBone.boneType}
                      </span>
                      <h3 className="text-lg font-black text-slate-900 dark:text-white">
                        {selectedBone.name} ({selectedBone.count})
                      </h3>
                    </div>
                  </div>

                  <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 flex justify-center p-2">
                    <QuestionDiagramImage
                      src={selectedBone.svgRecipe}
                      alt={selectedBone.name}
                      className="max-h-52 w-auto object-contain"
                    />
                  </div>

                  <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 text-xs text-slate-800 dark:text-slate-200">
                    <strong className="text-cyan-700 dark:text-cyan-300 block mb-0.5">
                      Dato clave de Examen de Medicina:
                    </strong>
                    {selectedBone.keyExamFact}
                  </div>

                  <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-xs text-slate-800 dark:text-slate-200">
                    <strong className="text-amber-800 dark:text-amber-300 block mb-0.5">
                      Trampa típica de admisión:
                    </strong>
                    {selectedBone.trapNote}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'BLITZ_5S' && (
            <div className="max-w-xl mx-auto space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-600 dark:text-slate-300">
                  Dominadas: {score.correct}/{score.total}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-black ${
                    secondsLeft <= 2
                      ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                      : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                  }`}
                >
                  ⏱️ {isRevealed ? 'Tiempo cumplido' : `${secondsLeft}s`}
                </span>
              </div>

              <div className={`${DesignTokens.surface.card} rounded-3xl p-5 space-y-4 text-center`}>
                <span className="px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300 text-[10px] font-black uppercase">
                  {currentBlitzBone.regionLabel}
                </span>

                <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 flex justify-center p-2">
                  <QuestionDiagramImage
                    src={`${currentBlitzBone.svgRecipe}${isRevealed ? '' : '&blind=1'}`}
                    alt="Identifica el hueso"
                    className="max-h-52 w-auto object-contain"
                  />
                </div>

                <p className="text-sm font-black text-slate-900 dark:text-white">
                  {isRevealed
                    ? `${currentBlitzBone.name} (${currentBlitzBone.count})`
                    : '¿Qué estructura anatómica está señalada en amarillo y cuál es su dato clave?'}
                </p>

                {isRevealed ? (
                  <div className="space-y-3 text-left">
                    <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-slate-800 dark:text-slate-200">
                      <strong>Clave:</strong> {currentBlitzBone.keyExamFact}
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleNextBlitz(false)}
                        className="py-2.5 px-4 rounded-2xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-xs font-black text-slate-800 dark:text-slate-200 inline-flex items-center justify-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Repasar luego
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNextBlitz(true)}
                        className="py-2.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-xs font-black text-white inline-flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        ¡La supe en 5s!
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsRevealed(true)}
                    className={`w-full py-3 rounded-2xl text-xs font-black ${DesignTokens.button.primaryCyan}`}
                  >
                    Mostrar Respuesta Ahora
                  </button>
                )}
              </div>
            </div>
          )}

          {activeTab === 'MNEMOTECNIAS' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {MEDICAL_MNEMONICS_PACK.map(card => (
                <div
                  key={card.id}
                  className={`${DesignTokens.surface.card} rounded-3xl p-4 space-y-2`}
                >
                  <span className="px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-[10px] font-black uppercase">
                    {card.category}
                  </span>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white">{card.title}</h3>
                  <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs font-black text-amber-900 dark:text-amber-200">
                    💡 {card.mnemonic}
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {card.breakdown}
                  </p>
                  <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                    🎯 Tip Examen: {card.examTip}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
