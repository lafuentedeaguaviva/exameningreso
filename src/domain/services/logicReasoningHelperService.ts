import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';

export type LogicSkillId =
  | 'DOS_CONDICIONES_ECUACIONES'
  | 'RELACION_LINEAL_TABLAS'
  | 'SERIES_NUMERICAS'
  | 'SERIES_ALFANUMERICAS'
  | 'ANALOGIAS_DISTRIBUCIONES'
  | 'PSICOTECNICO_VISUAL'
  | 'SILOGISMOS_LOGICA'
  | 'EDADES_TIEMPOS'
  | 'PROPORCIONES_PORCENTAJES'
  | 'RAZONAMIENTO_GENERAL';

export interface LogicSkillTip {
  readonly id: LogicSkillId;
  readonly name: string;
  readonly examTip: string;
}

export const LOGIC_SKILL_TIPS: Record<LogicSkillId, LogicSkillTip> = {
  DOS_CONDICIONES_ECUACIONES: {
    id: 'DOS_CONDICIONES_ECUACIONES',
    name: 'Sistemas de Dos Condiciones (Suma/Producto/Ecuaciones)',
    examTip:
      'En lugar de resolver toda la ecuación cuadrática o el sistema, evalúa mentalmente las opciones verificando AMBAS condiciones (suma y producto, o las dos ecuaciones) y descarta al instante las que fallan una.'
  },
  RELACION_LINEAL_TABLAS: {
    id: 'RELACION_LINEAL_TABLAS',
    name: 'Tablas de Pares, Pendiente y Saltos Constantes',
    examTip:
      'Halla primero el salto constante de la primera variable (ΔA) y el de la segunda (ΔB): cuenta cuántos saltos de A separan el último dato del valor pedido y aplica exactamente esa misma cantidad de saltos a B.'
  },
  SERIES_NUMERICAS: {
    id: 'SERIES_NUMERICAS',
    name: 'Series y Sucesiones Numéricas',
    examTip:
      'Calcula primero las diferencias entre términos vecinos; si no son constantes, revisa diferencias de 2do orden, razones multiplicativas o dos subseries alternadas (posiciones impares vs. pares).'
  },
  SERIES_ALFANUMERICAS: {
    id: 'SERIES_ALFANUMERICAS',
    name: 'Series Alfanuméricas y Saltos de Letras',
    examTip:
      'Convierte cada letra a su posición numérica (A=1, B=2, C=3...) y separa la serie de letras de la serie de números: casi siempre siguen dos reglas independientes y muy rápidas de contar.'
  },
  ANALOGIAS_DISTRIBUCIONES: {
    id: 'ANALOGIAS_DISTRIBUCIONES',
    name: 'Analogías y Distribuciones Numéricas',
    examTip:
      'Prueba operaciones simples entre los extremos de la fila 1 (suma, resta, producto o promedio), valida exactamente la misma regla en la fila 2 y recién aplícala a la fila de la incógnita.'
  },
  PSICOTECNICO_VISUAL: {
    id: 'PSICOTECNICO_VISUAL',
    name: 'Psicotécnico Visual (Dominó y Rotaciones)',
    examTip:
      'Descompón la figura en variables independientes: analiza primero la mitad superior (o el ángulo de giro horario/antihorario en múltiplos de 45°/90°) y luego la mitad inferior o el elemento secundario.'
  },
  SILOGISMOS_LOGICA: {
    id: 'SILOGISMOS_LOGICA',
    name: 'Silogismos y Lógica Proposicional',
    examTip:
      'Dibuja 3 círculos mentales (diagramas de Venn) con las premisas y descarta cualquier opción que use "todos" o "ninguno" sin respaldo universal, o que invierta la dirección de una implicación (A→B no implica B→A).'
  },
  EDADES_TIEMPOS: {
    id: 'EDADES_TIEMPOS',
    name: 'Problemas de Edades y Líneas de Tiempo',
    examTip:
      'Recuerda el invariante clave: la diferencia de edades entre dos personas NUNCA cambia con los años. Si dudas, prueba la opción central hacia atrás y verifica pasado y futuro.'
  },
  PROPORCIONES_PORCENTAJES: {
    id: 'PROPORCIONES_PORCENTAJES',
    name: 'Proporciones, Regla de Tres y Porcentajes',
    examTip:
      'Identifica primero si la relación es directa (más→más) o inversa (más obreros→menos días). En porcentajes sucesivos, prueba con base 100 o aplica la fórmula de variación única para evitar sumar porcentajes en bruto.'
  },
  RAZONAMIENTO_GENERAL: {
    id: 'RAZONAMIENTO_GENERAL',
    name: 'Razonamiento Lógico Matemático General',
    examTip:
      'Traduce el enunciado a una relación corta o tabla de datos, descarta por orden de magnitud o paridad y verifica tu respuesta final sustituyéndola en todas las condiciones del problema.'
  }
};

const LEAKED_READING_TIP_FRAGMENTS: ReadonlyArray<string> = [
  'identifica la palabra ancla',
  'escanea el texto hasta ubicar esa oracion exacta',
  'descarta opciones demasiado estrechas',
  'una inferencia valida se deduce obligatoriamente del texto',
  'observa los verbos y adjetivos dominantes',
  'nunca definas una palabra aislada de memoria'
];

function normalizeText(value: string): string {
  return (value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s+\-*/=^]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const LogicReasoningHelperService = {
  isLogicSubject(subjectId?: string | null, subjectName?: string | null): boolean {
    const sub = normalizeText(`${subjectId || ''} ${subjectName || ''}`);
    return (
      sub.includes('razonamiento logico') ||
      sub.includes('logico') ||
      sub.includes('logica') ||
      sub.includes('rl-esfm') ||
      sub.includes('psicotecnico')
    );
  },

  isLeakedReadingTip(tip?: string | null): boolean {
    if (!tip || !tip.trim()) return false;
    const norm = normalizeText(tip);
    return LEAKED_READING_TIP_FRAGMENTS.some(frag => norm.includes(frag));
  },

  classifyLogicSkill(questionLatex: string, topicName?: string): LogicSkillTip {
    const q = normalizeText(`${topicName || ''} ${questionLatex || ''}`);

    if (/(domino|rotacion|sentido horario|antihorario|figura gira|ficha)/.test(q)) {
      return LOGIC_SKILL_TIPS.PSICOTECNICO_VISUAL;
    }
    if (/(silogismo|premisa|todos los|ningun|algunos|por lo tanto|se concluye|implica|proposicion)/.test(q)) {
      return LOGIC_SKILL_TIPS.SILOGISMOS_LOGICA;
    }
    if (/(alfanumeric|letra|abecedario|a b c|salto de letras)/.test(q)) {
      return LOGIC_SKILL_TIPS.SERIES_ALFANUMERICAS;
    }
    if (/(analogia|distribucion numerica|numero central|fila|parentesis)/.test(q)) {
      return LOGIC_SKILL_TIPS.ANALOGIAS_DISTRIBUCIONES;
    }
    if (/(tabla|aumenta de|salto|pendiente|cuando a=|valor de b|pares ordenados|funcion lineal)/.test(q)) {
      return LOGIC_SKILL_TIPS.RELACION_LINEAL_TABLAS;
    }
    if (/(serie|sucesion|termino siguiente|que numero sigue|patron numerico)/.test(q)) {
      return LOGIC_SKILL_TIPS.SERIES_NUMERICAS;
    }
    if (/(edad|anos tenia|anos tendra|doble de la edad|triple de la edad|hace \d+ anos|dentro de \d+ anos)/.test(q)) {
      return LOGIC_SKILL_TIPS.EDADES_TIEMPOS;
    }
    if (/(porcentaje|%|descuento|aumento sucesivo|obrero|regla de tres|proporcional|grifo|tanque)/.test(q)) {
      return LOGIC_SKILL_TIPS.PROPORCIONES_PORCENTAJES;
    }
    if (/(suma|producto|xy|x\+y|cuadratic|ecuacion|dos numeros|sistema|incognita|condicion)/.test(q)) {
      return LOGIC_SKILL_TIPS.DOS_CONDICIONES_ECUACIONES;
    }

    return LOGIC_SKILL_TIPS.RAZONAMIENTO_GENERAL;
  },

  resolveSafeExamTip(params: {
    readonly subjectId?: string | null;
    readonly subjectName?: string | null;
    readonly topicName?: string | null;
    readonly questionLatex: string;
    readonly currentTip?: string | null;
  }): string {
    const rawTip = (params.currentTip || '').trim();
    const isLogic = this.isLogicSubject(params.subjectId, params.subjectName);

    if (!isLogic) {
      return rawTip;
    }

    if (!rawTip || this.isLeakedReadingTip(rawTip)) {
      return this.classifyLogicSkill(params.questionLatex, params.topicName || undefined).examTip;
    }

    return rawTip;
  },

  /**
   * Audita y repara en Supabase preguntas de Razonamiento Lógico que hayan quedado
   * con un tip de Comprensión Lectora filtrado por versiones anteriores.
   * Además devuelve el script SQL exacto para ejecutarlo en Supabase SQL Editor si RLS bloquea el UPDATE.
   */
  async repairLeakedLogicTipsInSupabase(): Promise<{
    readonly ok: boolean;
    readonly scanned: number;
    readonly found: number;
    readonly repaired: number;
    readonly repairSql: string;
    readonly message: string;
  }> {
    const client = supabaseWrapper.getClient();
    if (!client) {
      return {
        ok: false,
        scanned: 0,
        found: 0,
        repaired: 0,
        repairSql: '',
        message: 'Supabase no está conectado.'
      };
    }

    const [{ data: materiasData }, { data, error }] = await Promise.all([
      client.from('materias').select('id, nombre').limit(500),
      client
        .from('preguntas_banco_canonico')
        .select('id, materia_id, lectura_id, pregunta_latex, tip_examen')
        .limit(2500)
    ]);

    if (error || !data) {
      return {
        ok: false,
        scanned: 0,
        found: 0,
        repaired: 0,
        repairSql: '',
        message: `No se pudo leer preguntas_banco_canonico: ${error?.message || 'Error desconocido'}`
      };
    }

    const materiaNameMap = new Map<string, string>();
    (materiasData || []).forEach((m: any) => {
      if (m?.id) materiaNameMap.set(String(m.id), String(m.nombre || ''));
    });

    const candidates = data.filter((row: any) => {
      const mId = String(row.materia_id || '');
      const mName = materiaNameMap.get(mId) || '';
      const tip = String(row.tip_examen || '');
      const isLogic = this.isLogicSubject(mId, mName);
      const hasLeakedTip = this.isLeakedReadingTip(tip);
      const isReadingSubject =
        normalizeText(`${mId} ${mName}`).includes('lect') ||
        normalizeText(`${mId} ${mName}`).includes('comprension');

      if (isLogic) {
        return !tip.trim() || hasLeakedTip;
      }
      // Si no es Comprensión Lectora y no tiene lectura_id, tampoco debería tener tip de lectura filtrado
      return !isReadingSubject && !row.lectura_id && hasLeakedTip;
    });

    if (candidates.length === 0) {
      return {
        ok: true,
        scanned: data.length,
        found: 0,
        repaired: 0,
        repairSql: '',
        message: `Auditoría completada (${data.length} preguntas revisadas): no se encontraron tips de lectura filtrados en Razonamiento Lógico.`
      };
    }

    const escapeSql = (text: string) => text.replace(/'/g, "''");
    const sqlLines: string[] = [
      '-- ============================================================================',
      `-- REPARACIÓN DE TIPS DE RAZONAMIENTO LÓGICO (${candidates.length} preguntas detectadas)`,
      '-- Ejecutar en Supabase -> SQL Editor',
      '-- ============================================================================',
      'BEGIN;'
    ];

    let repaired = 0;
    for (const row of candidates) {
      const skill = this.classifyLogicSkill(String(row.pregunta_latex || ''));
      sqlLines.push(
        `UPDATE public.preguntas_banco_canonico SET tip_examen = '${escapeSql(skill.examTip)}' WHERE id = '${escapeSql(String(row.id))}';`
      );
      const { data: updatedRows, error: updErr } = await client
        .from('preguntas_banco_canonico')
        .update({ tip_examen: skill.examTip })
        .eq('id', row.id)
        .select('id');
      if (!updErr && Array.isArray(updatedRows) && updatedRows.length > 0) {
        repaired += 1;
      }
    }

    sqlLines.push('COMMIT;');
    const repairSql = sqlLines.join('\n');

    if (repaired === candidates.length) {
      return {
        ok: true,
        scanned: data.length,
        found: candidates.length,
        repaired,
        repairSql,
        message: `Se detectaron y repararon ${repaired} preguntas en Supabase. También tienes el SQL de respaldo abajo.`
      };
    }

    return {
      ok: true,
      scanned: data.length,
      found: candidates.length,
      repaired,
      repairSql,
      message: `Se detectaron ${candidates.length} preguntas con tip de lectura filtrado (reparadas directo: ${repaired}). Copia y ejecuta el SQL generado abajo en Supabase SQL Editor para aplicarlas todas.`
    };
  }
};
