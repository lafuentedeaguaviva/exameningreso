import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Sparkles,
  X
} from 'lucide-react';
import {
  GRADE_BAND_LABELS,
  StudentGradeBand,
  WeeklySchedulePresetId,
  getRecommendedCampsForProfile
} from '../../domain/services/campScheduleService';
import { CampsCurriculumService } from '../../domain/services/campsCurriculumService';

interface CampPlacementQuizModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onApplyRecommendation: (result: {
    readonly gradeBand: StudentGradeBand;
    readonly presetId: WeeklySchedulePresetId;
    readonly recommendedCampId: string;
    readonly selectedCampIds: ReadonlyArray<string>;
  }) => void;
}

interface QuickQuizItem {
  readonly id: string;
  readonly area: 'DECIMALES' | 'UNIDADES' | 'REGLA_TRES' | 'ORTOGRAFIA' | 'INGLES';
  readonly prompt: string;
  readonly options: ReadonlyArray<string>;
  readonly correctIndex: number;
  readonly recommendedCampIfMissed: string;
}

const QUICK_RADIOGRAPHY_ITEMS: ReadonlyArray<QuickQuizItem> = [
  {
    id: 'rad-1',
    area: 'DECIMALES',
    prompt: '¿Cuánto es 12.5 + 3.25 alineando bien la coma decimal?',
    options: ['15.75', '15.30', '16.00', '14.75'],
    correctIndex: 0,
    recommendedCampIfMissed: 'camp-mat-decimales'
  },
  {
    id: 'rad-2',
    area: 'UNIDADES',
    prompt: 'Si conviertes 2.5 kilómetros (km) a metros (m), ¿cuánto obtienes?',
    options: ['250 m', '2500 m', '25 m', '0.0025 m'],
    correctIndex: 1,
    recommendedCampIfMissed: 'camp-mat-unidades'
  },
  {
    id: 'rad-3',
    area: 'REGLA_TRES',
    prompt: '4 obreros pintan una pared en 6 días. ¿En cuántos días la pintan 8 obreros?',
    options: ['12 días', '3 días', '4 días', '2 días'],
    correctIndex: 1,
    recommendedCampIfMissed: 'camp-mat-regla-tres'
  },
  {
    id: 'rad-4',
    area: 'ORTOGRAFIA',
    prompt: '¿Qué frase está escrita SIN errores ortográficos?',
    options: [
      'Ahi hay mucha gente.',
      '¡Ay! Ahí hay tres libros.',
      'Hay ahí un error de ay.',
      '¡Ahí! Ay mucha comida.'
    ],
    correctIndex: 1,
    recommendedCampIfMissed: 'camp-leng-ortografia'
  },
  {
    id: 'rad-5',
    area: 'INGLES',
    prompt: 'Completa correctamente en inglés: "She ___ a student."',
    options: ['am', 'are', 'is', 'be'],
    correctIndex: 2,
    recommendedCampIfMissed: 'camp-eng-a1-fundamentos'
  }
];

export const CampPlacementQuizModal: React.FC<CampPlacementQuizModalProps> = ({
  isOpen,
  onClose,
  onApplyRecommendation
}) => {
  const [step, setStep] = useState<'PROFILE' | 'QUIZ' | 'RESULT'>('PROFILE');
  const [gradeBand, setGradeBand] = useState<StudentGradeBand>('1_2_SEC');
  const [presetId, setPresetId] = useState<WeeklySchedulePresetId>('COMBO_ESCOLAR');
  const [qIdx, setQIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<ReadonlyArray<number>>([]);

  if (!isOpen) return null;

  const currentQuestion = QUICK_RADIOGRAPHY_ITEMS[qIdx];

  const handlePickAnswer = (optIdx: number) => {
    const nextAnswers = [...answers, optIdx];
    setAnswers(nextAnswers);
    if (qIdx < QUICK_RADIOGRAPHY_ITEMS.length - 1) {
      setQIdx(prev => prev + 1);
    } else {
      setStep('RESULT');
    }
  };

  const computeRecommendation = () => {
    const missedCamps: string[] = [];
    let correctCount = 0;
    QUICK_RADIOGRAPHY_ITEMS.forEach((item, idx) => {
      if (answers[idx] === item.correctIndex) {
        correctCount += 1;
      } else {
        missedCamps.push(item.recommendedCampIfMissed);
      }
    });

    const baseRecommended = getRecommendedCampsForProfile(gradeBand, presetId);
    const mergedCamps = Array.from(new Set([...missedCamps, ...baseRecommended])).slice(0, 5);
    const recommendedCampId = missedCamps[0] || baseRecommended[0] || 'camp-mat-decimales';

    return {
      correctCount,
      total: QUICK_RADIOGRAPHY_ITEMS.length,
      recommendedCampId,
      selectedCampIds: mergedCamps
    };
  };

  const recommendation = step === 'RESULT' ? computeRecommendation() : null;
  const recommendedCamp = recommendation
    ? CampsCurriculumService.getCampById(recommendation.recommendedCampId)
    : null;

  const content = (
    <div
      className="fixed inset-0 z-[110] bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full sm:max-w-lg max-h-[92vh] flex flex-col bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
      >
        <div className="px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                Radiografía Rápida (2 min)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Te recomendamos tu campamento inicial y tu horario liviano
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
          {step === 'PROFILE' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-wider text-slate-500 block">
                  1. ¿Qué curso / edad tienes?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(Object.keys(GRADE_BAND_LABELS) as StudentGradeBand[]).map(band => (
                    <button
                      key={band}
                      type="button"
                      onClick={() => setGradeBand(band)}
                      className={`p-3 rounded-2xl border-2 text-left text-xs font-black transition-all ${
                        gradeBand === band
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200'
                          : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {GRADE_BAND_LABELS[band]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-wider text-slate-500 block">
                  2. ¿Qué enfoque prefieres para tu horario semanal?
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {(
                    [
                      { id: 'COMBO_ESCOLAR', title: '🎒 Combo Escolar Balanceado', desc: '1 materia liviana al día: Mate + Lenguaje + Inglés + Ciencias' },
                      { id: 'MATEMATICAS_BASE', title: '📐 Refuerzo Total de Matemáticas', desc: 'Decimales, Unidades, Regla de Tres, Aritmética o Álgebra' },
                      { id: 'CIENCIAS_EXACTAS', title: '🔬 Combo Ciencias Exactas', desc: 'Matemáticas + Física + Química paso a paso' },
                      { id: 'RAICES_IDIOMAS', title: '📜 Combo Hebreo, Parashá e Idiomas', desc: 'Hebreo con audio, Parashá semanal, Inglés y Ortografía' }
                    ] as const
                  ).map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPresetId(opt.id)}
                      className={`p-3 rounded-2xl border-2 text-left transition-all ${
                        presetId === opt.id
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500'
                          : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <strong className="text-xs font-black text-slate-900 dark:text-white block">
                        {opt.title}
                      </strong>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {opt.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setQIdx(0);
                  setAnswers([]);
                  setStep('QUIZ');
                }}
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Hacer 5 preguntas rápidas</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 'QUIZ' && currentQuestion && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>Pregunta {qIdx + 1} de {QUICK_RADIOGRAPHY_ITEMS.length}</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-black">
                  {currentQuestion.area}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all"
                  style={{ width: `${Math.round(((qIdx + 1) / QUICK_RADIOGRAPHY_ITEMS.length) * 100)}%` }}
                />
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm font-black text-slate-900 dark:text-white">
                {currentQuestion.prompt}
              </div>

              <div className="space-y-2">
                {currentQuestion.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handlePickAnswer(idx)}
                    className="w-full min-h-[46px] px-4 py-3 rounded-2xl bg-white dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 hover:border-emerald-500 text-left text-sm font-bold text-slate-800 dark:text-slate-100 transition-all active:scale-[0.99]"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 'RESULT' && recommendation && recommendedCamp && (
            <div className="space-y-4 text-center">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 flex items-center justify-center shadow-lg">
                <Sparkles className="w-7 h-7" />
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Radiografía lista • {recommendation.correctCount}/{recommendation.total} aciertos
                </span>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  Te recomendamos empezar por:
                </h3>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-400 text-left space-y-1.5">
                <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-300">
                  🎯 Campamento Inicial Sugerido ({recommendedCamp.suggestedGrade})
                </span>
                <h4 className="text-base font-black text-slate-900 dark:text-white">
                  {recommendedCamp.name}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {recommendedCamp.description}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-left space-y-1.5">
                <span className="text-[10px] font-black uppercase text-slate-500 block">
                  📅 Horario Liviano Sugerido (1 materia de 15 min al día)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {recommendation.selectedCampIds.map(cid => {
                    const c = CampsCurriculumService.getCampById(cid);
                    return (
                      <span
                        key={cid}
                        className="px-2.5 py-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                        <span>{c.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onApplyRecommendation({
                    gradeBand,
                    presetId,
                    recommendedCampId: recommendation.recommendedCampId,
                    selectedCampIds: recommendation.selectedCampIds
                  });
                  onClose();
                }}
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                <span>✨ Activar Campamento y Horario Liviano</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
};
