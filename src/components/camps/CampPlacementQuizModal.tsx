import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Sparkles,
  Star,
  X
} from 'lucide-react';
import {
  GRADE_BAND_LABELS,
  StudentGradeBand,
  getDefaultSchoolsForGrade
} from '../../domain/services/campScheduleService';
import { CampsCurriculumService } from '../../domain/services/campsCurriculumService';
import { CampSchoolId } from '../../types/camps';

interface CampPlacementQuizModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onApplyRecommendation: (result: {
    readonly gradeBand: StudentGradeBand;
    readonly selectedSchoolIds: ReadonlyArray<CampSchoolId>;
    readonly recommendedCampId: string;
    readonly selectedCampIds: ReadonlyArray<string>;
    readonly priorityCampId: string;
  }) => void;
}

interface AdaptiveQuestion {
  readonly id: string;
  readonly schoolId: CampSchoolId;
  readonly schoolLabel: string;
  readonly level: 'BASIC' | 'INTERMEDIATE' | 'SELF_CHECK';
  readonly prompt: string;
  readonly options: ReadonlyArray<string>;
  readonly correctIndex: number; // -1 for self-assessment (Hebrew)
}

function buildAdaptiveQuestionsForSelection(
  gradeBand: StudentGradeBand,
  selectedSchools: ReadonlyArray<CampSchoolId>
): ReadonlyArray<AdaptiveQuestion> {
  const list: AdaptiveQuestion[] = [];
  const isJunior = gradeBand === '6_PRIM' || gradeBand === '1_2_SEC';

  if (selectedSchools.includes('ESC_MATEMATICAS')) {
    if (isJunior) {
      list.push(
        {
          id: 'mat-j-1',
          schoolId: 'ESC_MATEMATICAS',
          schoolLabel: '📐 Matemáticas (Decimales)',
          level: 'BASIC',
          prompt: '¿Cuánto es 12.5 + 3.25 alineando correctamente la coma decimal?',
          options: ['15.75', '15.30', '14.75', '16.00'],
          correctIndex: 0
        },
        {
          id: 'mat-j-2',
          schoolId: 'ESC_MATEMATICAS',
          schoolLabel: '📐 Matemáticas (Regla de Tres)',
          level: 'INTERMEDIATE',
          prompt: '4 obreros pintan una pared en 6 días. ¿En cuántos días la pintan 8 obreros?',
          options: ['12 días', '3 días', '4 días', '2 días'],
          correctIndex: 1
        }
      );
    } else {
      list.push(
        {
          id: 'mat-s-1',
          schoolId: 'ESC_MATEMATICAS',
          schoolLabel: '📐 Matemáticas (Álgebra)',
          level: 'BASIC',
          prompt: 'Resuelve la ecuación lineal: 3x - 7 = 14',
          options: ['x = 5', 'x = 7', 'x = 21', 'x = 3'],
          correctIndex: 1
        },
        {
          id: 'mat-s-2',
          schoolId: 'ESC_MATEMATICAS',
          schoolLabel: '📐 Matemáticas (Geometría/Trig.)',
          level: 'INTERMEDIATE',
          prompt: 'En un triángulo rectángulo con catetos 3 cm y 4 cm, ¿cuánto mide la hipotenusa?',
          options: ['5 cm', '7 cm', '6 cm', '12 cm'],
          correctIndex: 0
        }
      );
    }
  }

  if (selectedSchools.includes('ESC_LENGUAJE')) {
    list.push(
      {
        id: 'leng-1',
        schoolId: 'ESC_LENGUAJE',
        schoolLabel: '✍️ Lenguaje (Ortografía)',
        level: 'BASIC',
        prompt: '¿Qué oración está escrita SIN errores de ortografía?',
        options: [
          'Ahi hay mucha gente.',
          '¡Ay! Ahí hay tres libros.',
          'Hay ahí un error de ay.',
          '¡Ahí! Ay mucha comida.'
        ],
        correctIndex: 1
      },
      {
        id: 'leng-2',
        schoolId: 'ESC_LENGUAJE',
        schoolLabel: '✍️ Lenguaje (Conectores)',
        level: 'INTERMEDIATE',
        prompt: 'Completa con el conector correcto: "Estudió toda la semana; ___, obtuvo el primer lugar."',
        options: ['sin embargo', 'por consiguiente', 'aunque', 'a pesar de que'],
        correctIndex: 1
      }
    );
  }

  if (selectedSchools.includes('ESC_IDIOMAS')) {
    list.push(
      {
        id: 'eng-1',
        schoolId: 'ESC_IDIOMAS',
        schoolLabel: '🌎 Inglés (Nivel A1)',
        level: 'BASIC',
        prompt: 'Completa en inglés: "She ___ my best friend."',
        options: ['am', 'are', 'is', 'be'],
        correctIndex: 2
      },
      {
        id: 'eng-2',
        schoolId: 'ESC_IDIOMAS',
        schoolLabel: '🌎 Inglés (Nivel A2)',
        level: 'INTERMEDIATE',
        prompt: 'Elige la forma correcta en pasado: "Yesterday we ___ to the park."',
        options: ['go', 'went', 'going', 'goes'],
        correctIndex: 1
      }
    );
  }

  if (selectedSchools.includes('ESC_FISICA')) {
    list.push(
      {
        id: 'fis-1',
        schoolId: 'ESC_FISICA',
        schoolLabel: '⚡ Física (Cinemática)',
        level: 'BASIC',
        prompt: 'Un bus viaja a velocidad constante de 20 m/s durante 5 segundos. ¿Qué distancia recorre?',
        options: ['4 m', '25 m', '100 m', '200 m'],
        correctIndex: 2
      },
      {
        id: 'fis-2',
        schoolId: 'ESC_FISICA',
        schoolLabel: '⚡ Física (Dinámica)',
        level: 'INTERMEDIATE',
        prompt: 'Si aplicas una fuerza neta de 20 N a un bloque de 4 kg, ¿cuál es su aceleración (F = m·a)?',
        options: ['5 m/s²', '80 m/s²', '16 m/s²', '0.2 m/s²'],
        correctIndex: 0
      }
    );
  }

  if (selectedSchools.includes('ESC_QUIMICA')) {
    list.push(
      {
        id: 'qui-1',
        schoolId: 'ESC_QUIMICA',
        schoolLabel: '🧪 Química (Átomo)',
        level: 'BASIC',
        prompt: 'El número atómico (Z) de un elemento indica directamente la cantidad de:',
        options: ['Neutrones', 'Protones', 'Moléculas', 'Isótopos'],
        correctIndex: 1
      },
      {
        id: 'qui-2',
        schoolId: 'ESC_QUIMICA',
        schoolLabel: '🧪 Química (Estequiometría)',
        level: 'INTERMEDIATE',
        prompt: 'Si H = 1 g/mol y O = 16 g/mol, ¿cuál es la masa molar del agua (H₂O)?',
        options: ['17 g/mol', '18 g/mol', '34 g/mol', '16 g/mol'],
        correctIndex: 1
      }
    );
  }

  if (selectedSchools.includes('ESC_LECTURA_VIDA')) {
    list.push(
      {
        id: 'bio-1',
        schoolId: 'ESC_LECTURA_VIDA',
        schoolLabel: '🧬 Biología (Célula)',
        level: 'BASIC',
        prompt: '¿Qué organelo celular produce la mayor parte de la energía (ATP)?',
        options: ['Mitocondria', 'Ribosoma', 'Vacuola', 'Pared celular'],
        correctIndex: 0
      },
      {
        id: 'bio-2',
        schoolId: 'ESC_LECTURA_VIDA',
        schoolLabel: '🧬 Biología (Genética)',
        level: 'INTERMEDIATE',
        prompt: 'En un cruce Aa × Aa, ¿qué porcentaje de la descendencia será homocigota recesiva (aa)?',
        options: ['50%', '25%', '75%', '0%'],
        correctIndex: 1
      }
    );
  }

  if (selectedSchools.includes('ESC_HEBREO')) {
    list.push({
      id: 'heb-self',
      schoolId: 'ESC_HEBREO',
      schoolLabel: '✍️ Hebreo (Autoevaluación)',
      level: 'SELF_CHECK',
      prompt: '¿Cuál es tu nivel actual leyendo letras del Alef-Bet hebreo?',
      options: [
        'Empiezo desde cero (no conozco las letras todavía)',
        'Reconozco varias letras pero quiero practicar vocales (Niqqud) y lectura',
        'Ya leo hebreo básico y quiero vocabulario bíblico/moderno y prefijos'
      ],
      correctIndex: -1
    });
  }

  return list;
}

interface SchoolDecision {
  readonly schoolId: CampSchoolId;
  readonly campId: string;
  readonly reason: string;
  readonly hadGap: boolean;
}

export const CampPlacementQuizModal: React.FC<CampPlacementQuizModalProps> = ({
  isOpen,
  onClose,
  onApplyRecommendation
}) => {
  const allSchools = CampsCurriculumService.getSchools();
  const [step, setStep] = useState<'PROFILE' | 'QUIZ' | 'RESULT'>('PROFILE');
  const [gradeBand, setGradeBand] = useState<StudentGradeBand>('1_2_SEC');
  const [selectedSchools, setSelectedSchools] = useState<ReadonlyArray<CampSchoolId>>(() =>
    getDefaultSchoolsForGrade('1_2_SEC')
  );
  const [qIdx, setQIdx] = useState<number>(0);
  const [answersMap, setAnswersMap] = useState<Record<string, number>>({});

  const adaptiveQuestions = useMemo(
    () => buildAdaptiveQuestionsForSelection(gradeBand, selectedSchools),
    [gradeBand, selectedSchools]
  );

  if (!isOpen) return null;

  const academicSchoolCount = selectedSchools.filter(s => s !== 'ESC_PARASHA').length;

  const handleChangeGrade = (nextGrade: StudentGradeBand) => {
    setGradeBand(nextGrade);
    setSelectedSchools(getDefaultSchoolsForGrade(nextGrade));
  };

  const toggleSchool = (schoolId: CampSchoolId) => {
    setSelectedSchools(prev => {
      if (prev.includes(schoolId)) {
        if (prev.length <= 1) return prev; // mantener al menos 1 escuela
        return prev.filter(id => id !== schoolId);
      }
      return [...prev, schoolId];
    });
  };

  const handleStartRadiography = () => {
    setQIdx(0);
    setAnswersMap({});
    if (adaptiveQuestions.length === 0) {
      setStep('RESULT');
    } else {
      setStep('QUIZ');
    }
  };

  const currentQuestion = adaptiveQuestions[qIdx];

  const handlePickAnswer = (optIdx: number) => {
    if (!currentQuestion) return;
    const nextMap = { ...answersMap, [currentQuestion.id]: optIdx };
    setAnswersMap(nextMap);
    if (qIdx < adaptiveQuestions.length - 1) {
      setQIdx(prev => prev + 1);
    } else {
      setStep('RESULT');
    }
  };

  const computeDecisions = (): {
    readonly decisions: ReadonlyArray<SchoolDecision>;
    readonly strengths: ReadonlyArray<string>;
    readonly priorityCampId: string;
  } => {
    const isJunior = gradeBand === '6_PRIM' || gradeBand === '1_2_SEC';
    const decisions: SchoolDecision[] = [];
    const strengths: string[] = [];

    const passed = (qId: string): boolean => {
      const q = adaptiveQuestions.find(item => item.id === qId);
      if (!q) return true;
      return answersMap[qId] === q.correctIndex;
    };

    if (selectedSchools.includes('ESC_MATEMATICAS')) {
      if (isJunior) {
        const okDec = passed('mat-j-1');
        const okR3 = passed('mat-j-2');
        if (!okDec) {
          decisions.push({
            schoolId: 'ESC_MATEMATICAS',
            campId: 'camp-mat-decimales',
            reason: 'Detectamos una gran oportunidad en decimales y valor posicional.',
            hadGap: true
          });
        } else if (!okR3) {
          strengths.push('Buena base en Decimales');
          decisions.push({
            schoolId: 'ESC_MATEMATICAS',
            campId: 'camp-mat-regla-tres',
            reason: 'Dominas decimales; ahora fortaleceremos Regla de Tres inversa y directa.',
            hadGap: true
          });
        } else {
          strengths.push('Excelente cálculo en Decimales y Regla de Tres');
          decisions.push({
            schoolId: 'ESC_MATEMATICAS',
            campId: 'camp-mat-unidades',
            reason: 'Buen nivel base; avanzamos a Sistemas de Unidades y Conversiones.',
            hadGap: false
          });
        }
      } else {
        const okAlg = passed('mat-s-1');
        const okGeo = passed('mat-s-2');
        if (!okAlg) {
          decisions.push({
            schoolId: 'ESC_MATEMATICAS',
            campId: 'camp-mat-algebra',
            reason: 'Empezamos fortaleciendo Álgebra y Ecuaciones desde la base.',
            hadGap: true
          });
        } else if (!okGeo) {
          strengths.push('Buena base en Álgebra lineal');
          decisions.push({
            schoolId: 'ESC_MATEMATICAS',
            campId: 'camp-mat-geometria',
            reason: 'Dominas ecuaciones; avanzamos a Geometría Plana y Pitágoras.',
            hadGap: true
          });
        } else {
          strengths.push('Sólida base en Álgebra y Geometría');
          decisions.push({
            schoolId: 'ESC_MATEMATICAS',
            campId: 'camp-mat-trigonometria',
            reason: 'Listo para dominar Trigonometría paso a paso.',
            hadGap: false
          });
        }
      }
    }

    if (selectedSchools.includes('ESC_LENGUAJE')) {
      const okOrt = passed('leng-1');
      const okCon = passed('leng-2');
      if (!okOrt) {
        decisions.push({
          schoolId: 'ESC_LENGUAJE',
          campId: 'camp-leng-ortografia',
          reason: 'Reforzaremos tildación y homófonos trampa (hay/ahí/ay).',
          hadGap: true
        });
      } else {
        strengths.push('Buena ortografía base');
        decisions.push({
          schoolId: 'ESC_LENGUAJE',
          campId: 'camp-leng-razonamiento',
          reason: okCon
            ? 'Gran nivel verbal; seguimos potenciando comprensión crítica.'
            : 'Buena ortografía; ahora perfeccionamos conectores y lectura.',
          hadGap: !okCon
        });
      }
    }

    if (selectedSchools.includes('ESC_IDIOMAS')) {
      const okA1 = passed('eng-1');
      const okA2 = passed('eng-2');
      if (!okA1) {
        decisions.push({
          schoolId: 'ESC_IDIOMAS',
          campId: 'camp-eng-a1-fundamentos',
          reason: 'Arrancamos en Inglés A1 desde cero con pronunciación en audio.',
          hadGap: true
        });
      } else if (!okA2) {
        strengths.push('Base de Inglés A1');
        decisions.push({
          schoolId: 'ESC_IDIOMAS',
          campId: 'camp-eng-a2-comunicacion',
          reason: 'Ya dominas A1; te ubicamos directo en Inglés A2 (pasado y diálogos).',
          hadGap: true
        });
      } else {
        strengths.push('Inglés A1 y A2 consolidados');
        decisions.push({
          schoolId: 'ESC_IDIOMAS',
          campId: 'camp-eng-b1-fluidez',
          reason: 'Excelente inglés; te ubicamos en nivel B1 Fluidez.',
          hadGap: false
        });
      }
    }

    if (selectedSchools.includes('ESC_FISICA')) {
      const okCin = passed('fis-1');
      if (!okCin) {
        decisions.push({
          schoolId: 'ESC_FISICA',
          campId: 'camp-fis-cinematica',
          reason: 'Arrancamos con Vectores, Unidades y Cinemática (MRU/MRUV).',
          hadGap: true
        });
      } else {
        strengths.push('Buena base en Cinemática');
        decisions.push({
          schoolId: 'ESC_FISICA',
          campId: 'camp-fis-dinamica',
          reason: 'Dominas MRU; avanzamos a Dinámica, Leyes de Newton y Energía.',
          hadGap: !passed('fis-2')
        });
      }
    }

    if (selectedSchools.includes('ESC_QUIMICA')) {
      const okAtom = passed('qui-1');
      if (!okAtom) {
        decisions.push({
          schoolId: 'ESC_QUIMICA',
          campId: 'camp-qui-inorganica',
          reason: 'Empezamos por Átomo, Nomenclatura y Balanceo.',
          hadGap: true
        });
      } else {
        strengths.push('Conceptos de Átomo claros');
        decisions.push({
          schoolId: 'ESC_QUIMICA',
          campId: 'camp-qui-estequiometria',
          reason: 'Avanzamos a Masa Molar, Moles y Estequiometría.',
          hadGap: !passed('qui-2')
        });
      }
    }

    if (selectedSchools.includes('ESC_LECTURA_VIDA')) {
      const okCel = passed('bio-1');
      if (!okCel) {
        decisions.push({
          schoolId: 'ESC_LECTURA_VIDA',
          campId: 'camp-bio-escolar',
          reason: 'Empezamos por Biología Celular y Ecología.',
          hadGap: true
        });
      } else {
        strengths.push('Buena base en Biología Celular');
        decisions.push({
          schoolId: 'ESC_LECTURA_VIDA',
          campId: 'camp-bio-genetica-anat',
          reason: 'Avanzamos a Genética (Punnett/ADN) y Anatomía Humana.',
          hadGap: !passed('bio-2')
        });
      }
    }

    if (selectedSchools.includes('ESC_HEBREO')) {
      const choice = answersMap['heb-self'] ?? 0;
      const hebCamp =
        choice === 2
          ? 'camp-hebreo-biblico-moderno'
          : choice === 1
            ? 'camp-hebreo-niqqud'
            : 'camp-hebreo-alefbet';
      decisions.push({
        schoolId: 'ESC_HEBREO',
        campId: hebCamp,
        reason: 'Ubicado según tu nivel actual de lectura del Alef-Bet.',
        hadGap: false
      });
    }

    if (selectedSchools.includes('ESC_PARASHA')) {
      decisions.push({
        schoolId: 'ESC_PARASHA',
        campId: 'camp-parasha-bereshit',
        reason: 'Asignada automáticamente a tu Sábado (Shabat) con 7 Aliyot, Haftará y Brit Hadashá.',
        hadGap: false
      });
    }

    const firstGap = decisions.find(d => d.hadGap && d.schoolId !== 'ESC_PARASHA');
    const firstNonParasha = decisions.find(d => d.schoolId !== 'ESC_PARASHA');
    const priorityCampId =
      firstGap?.campId || firstNonParasha?.campId || decisions[0]?.campId || 'camp-mat-decimales';

    return { decisions, strengths, priorityCampId };
  };

  const resultSummary = step === 'RESULT' ? computeDecisions() : null;

  const content = (
    <div
      className="fixed inset-0 z-[110] bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full sm:max-w-xl max-h-[92vh] flex flex-col bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
      >
        <div className="px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                Mapa de Superpoderes (Radiografía 2 min)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Elige tus escuelas y te ubicamos en el campamento exacto + horario liviano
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
              {/* 1. Curso / Edad */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-wider text-slate-500 block">
                  1. ¿Qué curso / edad tienes?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(Object.keys(GRADE_BAND_LABELS) as StudentGradeBand[]).map(band => (
                    <button
                      key={band}
                      type="button"
                      onClick={() => handleChangeGrade(band)}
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

              {/* 2. Escuelas deseadas */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-500">
                    2. ¿Qué escuelas quieres en tu Mochila?
                  </label>
                  <span className="text-[11px] font-black text-emerald-600 dark:text-emerald-400">
                    {selectedSchools.length} elegidas
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {allSchools.map(school => {
                    const active = selectedSchools.includes(school.id);
                    return (
                      <button
                        key={school.id}
                        type="button"
                        onClick={() => toggleSchool(school.id)}
                        className={`p-3 rounded-2xl border-2 text-left transition-all flex items-start gap-2 ${
                          active
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500'
                            : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 opacity-75'
                        }`}
                      >
                        <span className="text-lg shrink-0">{school.emoji}</span>
                        <div className="min-w-0">
                          <strong className="text-xs font-black text-slate-900 dark:text-white block leading-tight">
                            {school.name.replace('Escuela de ', '')}
                          </strong>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
                            {school.id === 'ESC_PARASHA' ? 'Sábados (Shabat)' : active ? 'Incluida ✓' : 'Tocar para sumar'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {academicSchoolCount > 4 && (
                  <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 text-[11px] font-bold text-amber-900 dark:text-amber-200 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>
                      Para que sea liviano (15 min/día sin saturarte), recomendamos elegir <strong>3 o 4 escuelas</strong> por temporada. Igual puedes continuar si lo deseas.
                    </span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleStartRadiography}
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                <span>
                  {adaptiveQuestions.length > 0
                    ? `Empezar Mapa de Superpoderes (${adaptiveQuestions.length} preg.)`
                    : 'Ver mi Mochila y Horario'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 'QUIZ' && currentQuestion && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <button
                  type="button"
                  onClick={() => setStep('PROFILE')}
                  className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Cambiar escuelas</span>
                </button>
                <span>
                  Pregunta {qIdx + 1} de {adaptiveQuestions.length}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all"
                  style={{ width: `${Math.round(((qIdx + 1) / adaptiveQuestions.length) * 100)}%` }}
                />
              </div>

              <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-black">
                {currentQuestion.schoolLabel}
              </span>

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

          {step === 'RESULT' && resultSummary && (
            <div className="space-y-4">
              <div className="text-center space-y-1">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 flex items-center justify-center shadow-lg">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  ¡Tu Mochila y Horario Liviano están listos!
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {GRADE_BAND_LABELS[gradeBand]} • 1 sola materia de 15 min al día
                </p>
              </div>

              {/* Celebración de fortalezas */}
              {resultSummary.strengths.length > 0 && (
                <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-300 dark:border-emerald-800 space-y-1.5">
                  <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5" />
                    <span>Lo que ya dominas (¡bien hecho!)</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {resultSummary.strengths.map(s => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-xl bg-white dark:bg-slate-900 text-[11px] font-bold text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800"
                      >
                        ✓ {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Lista de campamentos recomendados */}
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase text-slate-500 block">
                  🎒 Tu Mochila de Temporada (ubicado en tu nivel exacto):
                </span>
                {resultSummary.decisions.map(dec => {
                  const camp = CampsCurriculumService.getCampById(dec.campId);
                  const isPriority = dec.campId === resultSummary.priorityCampId;
                  return (
                    <div
                      key={dec.campId}
                      className={`p-3 rounded-2xl border-2 space-y-0.5 ${
                        isPriority
                          ? 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-400'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
                          {camp.name}
                        </strong>
                        {isPriority ? (
                          <span className="px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black shrink-0">
                            ⭐ Prioridad (Lun y Mié)
                          </span>
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300">
                        {dec.reason}
                      </p>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  onApplyRecommendation({
                    gradeBand,
                    selectedSchoolIds: selectedSchools,
                    recommendedCampId: resultSummary.priorityCampId,
                    selectedCampIds: resultSummary.decisions.map(d => d.campId),
                    priorityCampId: resultSummary.priorityCampId
                  });
                  onClose();
                }}
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                <span>✨ Activar mi Mochila y Horario Liviano</span>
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
