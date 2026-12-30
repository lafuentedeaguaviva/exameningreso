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
  readonly floorBadge?: string;
  readonly prompt: string;
  readonly options: ReadonlyArray<string>;
  readonly correctIndex: number; // -1 for self-assessment (Hebrew)
}

/**
 * Escalera Adaptativa de 5 Pisos en Matemáticas:
 * Piso 1: Decimales -> Piso 2: Unidades/Regla de Tres -> Piso 3: Aritmética/Álgebra
 * -> Piso 4: Geometría -> Piso 5: Trigonometría
 */
const MATH_FLOOR_QUESTIONS: Record<1 | 2 | 3 | 4 | 5, AdaptiveQuestion> = {
  1: {
    id: 'math-floor-1',
    schoolId: 'ESC_MATEMATICAS',
    schoolLabel: '📐 Matemáticas • Piso 1: Decimales',
    floorBadge: '🪜 Escalera Matemática: Piso 1 de 5 (Cimiento)',
    prompt: '¿Cuánto es 12.5 + 3.25 alineando correctamente la coma decimal?',
    options: ['15.75', '15.30', '14.75', '16.00'],
    correctIndex: 0
  },
  2: {
    id: 'math-floor-2',
    schoolId: 'ESC_MATEMATICAS',
    schoolLabel: '📐 Matemáticas • Piso 2: Regla de Tres y Unidades',
    floorBadge: '🪜 Escalera Matemática: Piso 2 de 5 (Puente)',
    prompt: '4 obreros pintan una escuela en 6 días. ¿En cuántos días la pintan 8 obreros?',
    options: ['12 días', '3 días', '4 días', '2 días'],
    correctIndex: 1
  },
  3: {
    id: 'math-floor-3',
    schoolId: 'ESC_MATEMATICAS',
    schoolLabel: '📐 Matemáticas • Piso 3: Álgebra',
    floorBadge: '🪜 Escalera Matemática: Piso 3 de 5 (Secundaria Media)',
    prompt: 'Resuelve la ecuación lineal: 3x - 7 = 14',
    options: ['x = 5', 'x = 7', 'x = 21', 'x = 3'],
    correctIndex: 1
  },
  4: {
    id: 'math-floor-4',
    schoolId: 'ESC_MATEMATICAS',
    schoolLabel: '📐 Matemáticas • Piso 4: Geometría',
    floorBadge: '🪜 Escalera Matemática: Piso 4 de 5 (Geometría)',
    prompt: 'En un triángulo rectángulo con catetos 3 cm y 4 cm, ¿cuánto mide la hipotenusa?',
    options: ['5 cm', '7 cm', '6 cm', '12 cm'],
    correctIndex: 0
  },
  5: {
    id: 'math-floor-5',
    schoolId: 'ESC_MATEMATICAS',
    schoolLabel: '📐 Matemáticas • Piso 5: Trigonometría',
    floorBadge: '🪜 Escalera Matemática: Piso 5 de 5 (Avanzado)',
    prompt: '¿Cuál es el valor exacto de sen(30°)?',
    options: ['1/2', '√3/2', '1', '√2/2'],
    correctIndex: 0
  }
};

function buildOtherSchoolQuestions(
  selectedSchools: ReadonlyArray<CampSchoolId>
): ReadonlyArray<AdaptiveQuestion> {
  const list: AdaptiveQuestion[] = [];

  if (selectedSchools.includes('ESC_LENGUAJE')) {
    list.push(
      {
        id: 'leng-1',
        schoolId: 'ESC_LENGUAJE',
        schoolLabel: '✍️ Lenguaje (Ortografía)',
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
        prompt: 'Completa en inglés: "She ___ my best friend."',
        options: ['am', 'are', 'is', 'be'],
        correctIndex: 2
      },
      {
        id: 'eng-2',
        schoolId: 'ESC_IDIOMAS',
        schoolLabel: '🌎 Inglés (Nivel A2)',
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
        prompt: 'Un bus viaja a velocidad constante de 20 m/s durante 5 segundos. ¿Qué distancia recorre?',
        options: ['4 m', '25 m', '100 m', '200 m'],
        correctIndex: 2
      },
      {
        id: 'fis-2',
        schoolId: 'ESC_FISICA',
        schoolLabel: '⚡ Física (Dinámica)',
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
        prompt: 'El número atómico (Z) de un elemento indica directamente la cantidad de:',
        options: ['Neutrones', 'Protones', 'Moléculas', 'Isótopos'],
        correctIndex: 1
      },
      {
        id: 'qui-2',
        schoolId: 'ESC_QUIMICA',
        schoolLabel: '🧪 Química (Estequiometría)',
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
        prompt: '¿Qué organelo celular produce la mayor parte de la energía (ATP)?',
        options: ['Mitocondria', 'Ribosoma', 'Vacuola', 'Pared celular'],
        correctIndex: 0
      },
      {
        id: 'bio-2',
        schoolId: 'ESC_LECTURA_VIDA',
        schoolLabel: '🧬 Biología (Genética)',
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
  const [step, setStep] = useState<'PROFILE' | 'MATH_STAIRCASE' | 'OTHER_QUIZ' | 'RESULT'>('PROFILE');
  const [gradeBand, setGradeBand] = useState<StudentGradeBand>('1_2_SEC');
  const [selectedSchools, setSelectedSchools] = useState<ReadonlyArray<CampSchoolId>>(() =>
    getDefaultSchoolsForGrade('1_2_SEC')
  );

  // Estado de la Escalera Adaptativa de Matemáticas (máx 3 saltos)
  const [mathFloor, setMathFloor] = useState<1 | 2 | 3 | 4 | 5>(2);
  const [mathHistory, setMathHistory] = useState<ReadonlyArray<{ floor: 1 | 2 | 3 | 4 | 5; passed: boolean }>>([]);

  // Estado del resto de escuelas
  const [otherIdx, setOtherIdx] = useState<number>(0);
  const [otherAnswers, setOtherAnswers] = useState<Record<string, number>>({});

  const otherQuestions = useMemo(
    () => buildOtherSchoolQuestions(selectedSchools),
    [selectedSchools]
  );

  if (!isOpen) return null;

  const hasMath = selectedSchools.includes('ESC_MATEMATICAS');
  const academicSchoolCount = selectedSchools.filter(s => s !== 'ESC_PARASHA').length;

  const handleChangeGrade = (nextGrade: StudentGradeBand) => {
    setGradeBand(nextGrade);
    setSelectedSchools(getDefaultSchoolsForGrade(nextGrade));
  };

  const toggleSchool = (schoolId: CampSchoolId) => {
    setSelectedSchools(prev => {
      if (prev.includes(schoolId)) {
        if (prev.length <= 1) return prev;
        return prev.filter(id => id !== schoolId);
      }
      return [...prev, schoolId];
    });
  };

  const handleStartRadiography = () => {
    setMathHistory([]);
    setOtherIdx(0);
    setOtherAnswers({});
    if (hasMath) {
      const startFloor: 1 | 2 | 3 | 4 | 5 =
        gradeBand === '4_5_PRIM'
          ? 1
          : gradeBand === '6_PRIM' || gradeBand === '1_2_SEC'
            ? 2
            : 3;
      setMathFloor(startFloor);
      setStep('MATH_STAIRCASE');
    } else if (otherQuestions.length > 0) {
      setStep('OTHER_QUIZ');
    } else {
      setStep('RESULT');
    }
  };

  const finishMathPhase = () => {
    if (otherQuestions.length > 0) {
      setStep('OTHER_QUIZ');
    } else {
      setStep('RESULT');
    }
  };

  const handleMathAnswer = (optIdx: number) => {
    const q = MATH_FLOOR_QUESTIONS[mathFloor];
    const isRight = optIdx === q.correctIndex;
    const nextHistory = [...mathHistory, { floor: mathFloor, passed: isRight }];
    setMathHistory(nextHistory);

    const triedFloors = new Set(nextHistory.map(h => h.floor));

    // Regla adaptativa: sube un piso si acierta, baja un piso si falla (máximo 3 preguntas)
    if (nextHistory.length >= 3) {
      finishMathPhase();
      return;
    }

    const candidateFloor = isRight
      ? (Math.min(5, mathFloor + 1) as 1 | 2 | 3 | 4 | 5)
      : (Math.max(1, mathFloor - 1) as 1 | 2 | 3 | 4 | 5);

    if (triedFloors.has(candidateFloor)) {
      finishMathPhase();
      return;
    }

    setMathFloor(candidateFloor);
  };

  const handleOtherAnswer = (optIdx: number) => {
    const q = otherQuestions[otherIdx];
    if (!q) return;
    setOtherAnswers(prev => ({ ...prev, [q.id]: optIdx }));
    if (otherIdx < otherQuestions.length - 1) {
      setOtherIdx(prev => prev + 1);
    } else {
      setStep('RESULT');
    }
  };

  const computeDecisions = (): {
    readonly decisions: ReadonlyArray<SchoolDecision>;
    readonly strengths: ReadonlyArray<string>;
    readonly priorityCampId: string;
  } => {
    const decisions: SchoolDecision[] = [];
    const strengths: string[] = [];

    // 1. Decisión exacta por Escalera Adaptativa de Matemáticas
    if (hasMath) {
      const failedFloors = mathHistory.filter(h => !h.passed).map(h => h.floor);
      const passedFloors = mathHistory.filter(h => h.passed).map(h => h.floor);
      const lowestFailed = failedFloors.length > 0 ? Math.min(...failedFloors) : null;
      const highestPassed = passedFloors.length > 0 ? Math.max(...passedFloors) : 0;

      if (highestPassed >= 4) strengths.push('Excelente dominio en Álgebra y Geometría');
      else if (highestPassed >= 3) strengths.push('Buena base en Álgebra');
      else if (highestPassed >= 2) strengths.push('Buena base en Regla de Tres y Decimales');
      else if (highestPassed === 1) strengths.push('Dominas operaciones con Decimales');

      if (lowestFailed === 1) {
        decisions.push({
          schoolId: 'ESC_MATEMATICAS',
          campId: gradeBand === '4_5_PRIM' ? 'camp-mat-basicas' : 'camp-mat-decimales',
          reason:
            gradeBand === '4_5_PRIM'
              ? 'Escalera Matemática → Base Primaria: consolidamos Suma, Resta y operaciones fundamentales.'
              : 'Escalera Matemática → Piso 1: fortalecemos Decimales sin Errores desde la base.',
          hadGap: true
        });
      } else if (lowestFailed === 2) {
        decisions.push({
          schoolId: 'ESC_MATEMATICAS',
          campId: 'camp-mat-regla-tres',
          reason: 'Escalera Matemática → Piso 2: dominas decimales, ahora vamos a Regla de Tres y Proporcionalidad.',
          hadGap: true
        });
      } else if (lowestFailed === 3) {
        decisions.push({
          schoolId: 'ESC_MATEMATICAS',
          campId: 'camp-mat-ecuaciones',
          reason: 'Escalera Matemática → Piso 3: tu mayor salto será dominar Ecuaciones (1° y 2° Grado).',
          hadGap: true
        });
      } else if (lowestFailed === 4) {
        decisions.push({
          schoolId: 'ESC_MATEMATICAS',
          campId: 'camp-mat-geometria',
          reason: 'Escalera Matemática → Piso 4: ya dominas Ecuaciones; avanzamos a Geometría Plana y Pitágoras.',
          hadGap: true
        });
      } else if (lowestFailed === 5) {
        decisions.push({
          schoolId: 'ESC_MATEMATICAS',
          campId: 'camp-mat-trigonometria',
          reason: 'Escalera Matemática → Piso 5: gran nivel base, listo para Trigonometría 1: Fundamentos.',
          hadGap: true
        });
      } else if (highestPassed >= 5) {
        decisions.push({
          schoolId: 'ESC_MATEMATICAS',
          campId: 'camp-mat-funciones-log',
          reason: 'Escalera Matemática → Nivel Preuniversitario: superaste todos los pisos, listo para Funciones y Logaritmos.',
          hadGap: false
        });
      } else if (highestPassed >= 4) {
        decisions.push({
          schoolId: 'ESC_MATEMATICAS',
          campId: 'camp-mat-trigonometria',
          reason: 'Escalera Matemática → Piso 5: gran nivel base, listo para Trigonometría 1: Fundamentos.',
          hadGap: false
        });
      } else {
        decisions.push({
          schoolId: 'ESC_MATEMATICAS',
          campId: 'camp-mat-unidades',
          reason: 'Escalera Matemática → Buen nivel base; seguimos con Sistemas de Unidades y Conversiones.',
          hadGap: false
        });
      }
    }

    const passedOther = (qId: string): boolean => {
      const q = otherQuestions.find(item => item.id === qId);
      if (!q) return true;
      return otherAnswers[qId] === q.correctIndex;
    };

    if (selectedSchools.includes('ESC_LENGUAJE')) {
      const okOrt = passedOther('leng-1');
      const okCon = passedOther('leng-2');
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
          campId: 'camp-leng-conectores',
          reason: okCon
            ? 'Gran nivel verbal; seguimos potenciando comprensión crítica.'
            : 'Buena ortografía; perfeccionamos conectores y lectura.',
          hadGap: !okCon
        });
      }
    }

    if (selectedSchools.includes('ESC_IDIOMAS')) {
      const okA1 = passedOther('eng-1');
      const okA2 = passedOther('eng-2');
      if (!okA1) {
        decisions.push({
          schoolId: 'ESC_IDIOMAS',
          campId: 'camp-eng-a1',
          reason: 'Arrancamos en Inglés A1 desde cero con pronunciación en audio.',
          hadGap: true
        });
      } else if (!okA2) {
        strengths.push('Base de Inglés A1');
        decisions.push({
          schoolId: 'ESC_IDIOMAS',
          campId: 'camp-eng-a2',
          reason: 'Ya dominas A1; te ubicamos directo en Inglés A2.',
          hadGap: true
        });
      } else {
        strengths.push('Inglés A1 y A2 consolidados');
        decisions.push({
          schoolId: 'ESC_IDIOMAS',
          campId: 'camp-eng-b1',
          reason: 'Excelente inglés; te ubicamos en nivel B1 Modales y Listening.',
          hadGap: false
        });
      }
    }

    if (selectedSchools.includes('ESC_FISICA')) {
      const okCin = passedOther('fis-1');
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
          hadGap: !passedOther('fis-2')
        });
      }
    }

    if (selectedSchools.includes('ESC_QUIMICA')) {
      const okAtom = passedOther('qui-1');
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
          hadGap: !passedOther('qui-2')
        });
      }
    }

    if (selectedSchools.includes('ESC_LECTURA_VIDA')) {
      const okCel = passedOther('bio-1');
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
          hadGap: !passedOther('bio-2')
        });
      }
    }

    if (selectedSchools.includes('ESC_HEBREO')) {
      const choice = otherAnswers['heb-self'] ?? 0;
      const hebCamp =
        choice === 2
          ? 'camp-heb-vocab'
          : choice === 1
            ? 'camp-heb-niqqud'
            : 'camp-heb-alefbet';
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
  const activeMathQuestion = MATH_FLOOR_QUESTIONS[mathFloor];
  const activeOtherQuestion = otherQuestions[otherIdx];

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
                Mapa de Superpoderes (Radiografía Adaptativa)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Sube o baja de nivel según cada respuesta para ubicarte con precisión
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

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-500">
                    2. ¿Qué escuelas quieres llevar?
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
                      Para que sea liviano (15 min/día), recomendamos elegir <strong>3 o 4 escuelas</strong> por temporada. Igual puedes continuar si lo deseas.
                    </span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleStartRadiography}
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Empezar Radiografía Adaptativa (2 min)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 'MATH_STAIRCASE' && (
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
                <span>Paso {mathHistory.length + 1} de 3 (Matemáticas)</span>
              </div>

              {/* Escalera visual de 5 pisos */}
              <div className="grid grid-cols-5 gap-1">
                {([1, 2, 3, 4, 5] as const).map(f => {
                  const past = mathHistory.find(h => h.floor === f);
                  const isCurr = f === mathFloor;
                  return (
                    <div
                      key={f}
                      className={`py-1.5 rounded-xl text-center text-[10px] font-black border ${
                        isCurr
                          ? 'bg-amber-500 text-slate-950 border-amber-600'
                          : past?.passed
                            ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-400'
                            : past
                              ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-400'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-transparent'
                      }`}
                    >
                      Piso {f}
                    </div>
                  );
                })}
              </div>

              <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 text-[10px] font-black">
                {activeMathQuestion.floorBadge}
              </span>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm font-black text-slate-900 dark:text-white">
                {activeMathQuestion.prompt}
              </div>

              <div className="space-y-2">
                {activeMathQuestion.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleMathAnswer(idx)}
                    className="w-full min-h-[46px] px-4 py-3 rounded-2xl bg-white dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 hover:border-amber-500 text-left text-sm font-bold text-slate-800 dark:text-slate-100 transition-all active:scale-[0.99]"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 'OTHER_QUIZ' && activeOtherQuestion && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>Otras escuelas elegidas</span>
                <span>
                  Pregunta {otherIdx + 1} de {otherQuestions.length}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all"
                  style={{ width: `${Math.round(((otherIdx + 1) / otherQuestions.length) * 100)}%` }}
                />
              </div>

              <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-black">
                {activeOtherQuestion.schoolLabel}
              </span>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm font-black text-slate-900 dark:text-white">
                {activeOtherQuestion.prompt}
              </div>

              <div className="space-y-2">
                {activeOtherQuestion.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleOtherAnswer(idx)}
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
                  ¡Tu Horario Escolar Liviano está listo!
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {GRADE_BAND_LABELS[gradeBand]} • 1 sola materia de 15 min al día
                </p>
              </div>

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

              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase text-slate-500 block">
                  🎒 Tu Mochila recomendada (ubicada por escalera adaptativa):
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
                <span>✨ Activar mi Horario Escolar</span>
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
