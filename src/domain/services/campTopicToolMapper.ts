/**
 * Mapeo declarativo que asocia cada tema de Campamento con su Herramienta / Juego Interactivo ideal.
 * Así, justo después de la explicación de cada tema, el estudiante puede abrir su laboratorio visual.
 */
import { StudyToolId } from './studyToolsRegistryService';

export interface TopicInteractiveToolRecommendation {
  readonly toolId: StudyToolId;
  readonly buttonLabel: string;
  readonly subtitle: string;
  readonly emoji: string;
}

export function resolveInteractiveToolForCampTopic(
  topicId: string,
  subjectId: string
): TopicInteractiveToolRecommendation {
  const id = (topicId || '').toLowerCase();
  const subj = (subjectId || '').toLowerCase();

  // 1. Operaciones Básicas (+, -, ×, ÷)
  if (id.includes('mat-bas-')) {
    return {
      toolId: 'VERTICAL_MATH_TRAINER',
      buttonLabel: 'Abrir Cuaderno Vertical (+, −, ×, ÷)',
      subtitle: 'Practica columnas, llevadas y Truco Ninja en vivo',
      emoji: '📓'
    };
  }

  // 2. Fracciones, Decimales y Porcentajes
  if (
    id.includes('frac') ||
    id.includes('dec-') ||
    id.includes('porc-') ||
    subj.includes('decimales') ||
    subj.includes('porcentajes')
  ) {
    return {
      toolId: 'FRACTION_DECIMAL_PAINTER',
      buttonLabel: 'Abrir Pintador de Fracciones y Decimales',
      subtitle: 'Pinta cuadrículas 10×10 y barras visuales + Modo Reto',
      emoji: '🎨'
    };
  }

  // 3. Sistemas de Unidades
  if (id.includes('uni-') || subj.includes('unidades')) {
    return {
      toolId: 'METRIC_STAIRS_INTERACTIVE',
      buttonLabel: 'Abrir Escalera Métrica Interactiva',
      subtitle: 'Toca origen y destino y mira cómo salta la coma decimal',
      emoji: '🪜'
    };
  }

  // 4. Ecuaciones, Sistemas y Álgebra
  if (
    id.includes('ec-') ||
    id.includes('sis-') ||
    id.includes('alg-') ||
    id.includes('fac-') ||
    subj.includes('algebra')
  ) {
    return {
      toolId: 'EQUATION_BALANCE_GAME',
      buttonLabel: 'Jugar Balanza Interactiva de Ecuaciones',
      subtitle: 'Equilibra ambos platillos para despejar x visualmente',
      emoji: '⚖️'
    };
  }

  // 5. Geometría Plana y 3D
  if (id.includes('geo-') || id.includes('geo3d-') || subj.includes('geometria')) {
    return {
      toolId: 'GEOMETRY_VISUAL_CALCULATOR',
      buttonLabel: 'Abrir Calculadora Visual de Geometría 2D/3D',
      subtitle: 'Mueve base, altura y radio para ver áreas y volúmenes en vivo',
      emoji: '📐'
    };
  }

  // 6. Trigonometría 1 y 2
  if (id.includes('trig') || subj.includes('trigonometria')) {
    return {
      toolId: 'TRIG_UNIT_CIRCLE',
      buttonLabel: 'Abrir Círculo Trigonométrico Táctil',
      subtitle: 'Mueve el ángulo (0°–360°) y mira sen, cos y tan al instante',
      emoji: '🎯'
    };
  }

  // 7. Regla de Tres, Aritmética, Estadística, Finanzas
  if (
    id.includes('r3-') ||
    id.includes('ari-') ||
    id.includes('est-') ||
    id.includes('fin-') ||
    subj.includes('aritmetica') ||
    subj.includes('regla_tres')
  ) {
    return {
      toolId: 'MATH_BLITZ_60_GAME',
      buttonLabel: 'Jugar Reto Relámpago 60s (Combos)',
      subtitle: 'Entrena agilidad mental con multiplicador x2/x3/x4',
      emoji: '⚔️'
    };
  }

  // 8. Física
  if (subj.includes('fisica')) {
    return {
      toolId: 'PHYSICS_FORMULAS',
      buttonLabel: 'Abrir Formulario de Física + Conversor',
      subtitle: 'Fórmulas rápidas y conversor km/h ↔ m/s',
      emoji: '⚡'
    };
  }

  // 9. Química
  if (subj.includes('quimica')) {
    return {
      toolId: 'PERIODIC_TABLE',
      buttonLabel: 'Abrir Tabla Periódica Interactiva',
      subtitle: 'Consulta valencias, masa atómica y grupos',
      emoji: '🧪'
    };
  }

  // 10. Biología
  if (subj.includes('biologia')) {
    return {
      toolId: 'ANATOMY_ATLAS',
      buttonLabel: 'Abrir Atlas Anatómico Visual',
      subtitle: 'Explora sistemas, huesos y mnemotecnias',
      emoji: '🦴'
    };
  }

  // Respaldo universal: Pizarra Cuadriculada Táctil
  return {
    toolId: 'SCRATCHPAD_WHITEBOARD',
    buttonLabel: 'Abrir Cuaderno Borrador Táctil',
    subtitle: 'Resuelve tus pasos a mano en hoja cuadriculada',
    emoji: '✏️'
  };
}
