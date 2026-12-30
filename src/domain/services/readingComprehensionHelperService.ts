import { QuestionCanonical, QuestionOption } from '../../types/questions';

export type ReadingSkillId =
  | 'ESCANEO_LITERAL'
  | 'IDEA_PRINCIPAL'
  | 'INFERENCIA_LOGICA'
  | 'PROPOSITO_TONO'
  | 'CONECTORES_VOCABULARIO';

export interface ReadingSkillTip {
  readonly id: ReadingSkillId;
  readonly name: string;
  readonly universalTip: string;
  readonly steps: ReadonlyArray<string>;
}

export interface GlossaryTermEntry {
  readonly term: string;
  readonly definition: string;
  readonly synonym: string;
  readonly matchPatterns: ReadonlyArray<string>;
}

export interface DetectedTrapWord {
  readonly optionLabel: string;
  readonly matchedPhrase: string;
}

export const READING_SKILL_TIPS: Record<ReadingSkillId, ReadingSkillTip> = {
  ESCANEO_LITERAL: {
    id: 'ESCANEO_LITERAL',
    name: 'Escaneo Literal (Scanning)',
    universalTip:
      'Lee primero la pregunta, identifica la palabra ancla (sigla, cifra, año o nombre propio), escanea el texto hasta ubicar esa oración exacta y compárala palabra por palabra con las opciones.',
    steps: [
      'Detecta la palabra ancla en la pregunta (sigla, dato o concepto clave).',
      'Escanea el texto sin releer todo desde cero hasta ubicar esa palabra.',
      'Verifica la oración completa antes y después para descartar distorsiones.'
    ]
  },
  IDEA_PRINCIPAL: {
    id: 'IDEA_PRINCIPAL',
    name: 'Idea Principal vs. Detalle Secundario',
    universalTip:
      'Descarta opciones demasiado estrechas (solo citan un ejemplo o cifra aislada) y opciones demasiado amplias (afirman cosas que el autor nunca mencionó). La idea central engloba todo el texto.',
    steps: [
      'Lee el primer párrafo (planteamiento) y el último (cierre/conclusión).',
      'Pregúntate: "¿De qué habla TODO el artículo y qué afirma al respecto?"',
      'Elimina detalles aislados y generalizaciones fuera del texto.'
    ]
  },
  INFERENCIA_LOGICA: {
    id: 'INFERENCIA_LOGICA',
    name: 'Inferencia Lógica y Radar de Extremos',
    universalTip:
      'Una inferencia válida se deduce obligatoriamente del texto sin inventar nada externo. Sospecha de inmediato de opciones con absolutos extremos ("siempre", "nunca", "exclusivamente", "garantizan", "por completo").',
    steps: [
      'Tacha primero opciones con palabras absolutas o exageraciones.',
      'Revisa qué premisa del texto respalda cada opción sobreviviente.',
      'Elige la conclusión más prudente y 100% respaldada por la lectura.'
    ]
  },
  PROPOSITO_TONO: {
    id: 'PROPOSITO_TONO',
    name: 'Propósito y Tono del Autor',
    universalTip:
      'Observa los verbos y adjetivos dominantes: datos y cifras buscan informar/analizar; argumentos a favor o en contra buscan persuadir/criticar; recomendaciones buscan proponer soluciones.',
    steps: [
      'Fíjate si el texto presenta datos neutrales o juicios de valor.',
      'Relaciona el verbo de la opción (informar, criticar, proponer) con el cierre del artículo.',
      'Descarta tonos extremos que contradigan el estilo sobrio del texto.'
    ]
  },
  CONECTORES_VOCABULARIO: {
    id: 'CONECTORES_VOCABULARIO',
    name: 'Vocabulario en Contexto y Conectores',
    universalTip:
      'Nunca definas una palabra aislada de memoria: reemplaza el término en la oración original por cada opción y verifica cuál mantiene intacto el sentido del párrafo y sus conectores ("sin embargo", "por tanto").',
    steps: [
      'Relee la oración completa donde aparece la palabra o conector.',
      'Sustituye la palabra por cada alternativa para probar coherencia.',
      'Verifica si el conector indica suma, contraste o consecuencia.'
    ]
  }
};

const EXTREME_TRAP_PATTERNS: ReadonlyArray<string> = [
  'exclusivamente',
  'por completo',
  'garantizan',
  'garantiza',
  'nunca',
  'jamas',
  'jamás',
  'siempre',
  'unicamente',
  'únicamente',
  'sin conexion',
  'sin conexión',
  'sin costo',
  'en todos los casos',
  'ningun',
  'ningún',
  'ninguna',
  'totalmente',
  'absolutamente',
  'imposible'
];

const ACADEMIC_GLOSSARY_BANK: ReadonlyArray<GlossaryTermEntry> = [
  {
    term: 'Brecha digital',
    definition: 'Desigualdad en el acceso, uso o calidad de Internet y dispositivos tecnológicos entre grupos o regiones.',
    synonym: 'Desigualdad tecnológica',
    matchPatterns: ['brecha digital', 'brecha de conectividad', 'brecha']
  },
  {
    term: 'Dial-up',
    definition: 'Conexión a Internet antigua que usaba la línea telefónica convencional con velocidades bajas (~56 kbps).',
    synonym: 'Conexión por marcación telefónica',
    matchPatterns: ['dial up', 'dial-up']
  },
  {
    term: 'Sesgo',
    definition: 'Inclinación o error sistemático que distorsiona un análisis, dato o resultado de una IA.',
    synonym: 'Parcialidad / distorsión',
    matchPatterns: ['sesgo', 'sesgos']
  },
  {
    term: 'Sostenibilidad',
    definition: 'Capacidad de satisfacer necesidades actuales sin agotar los recursos ni dañar a generaciones futuras.',
    synonym: 'Sustentabilidad / equilibrio',
    matchPatterns: ['sostenibilidad', 'sostenible']
  },
  {
    term: 'Economía circular',
    definition: 'Modelo productivo que busca reducir residuos mediante reutilización, reparación y reciclaje continuo.',
    synonym: 'Producción regenerativa',
    matchPatterns: ['economia circular', 'economía circular']
  },
  {
    term: 'Resiliencia',
    definition: 'Capacidad de adaptarse, resistir y recuperarse frente a crisis, cambios bruscos o adversidades.',
    synonym: 'Capacidad de recuperación',
    matchPatterns: ['resiliencia', 'resiliente']
  },
  {
    term: 'Equidad',
    definition: 'Justicia adaptada a cada necesidad: dar más apoyo a quien parte en desventaja para igualar oportunidades.',
    synonym: 'Justicia proporcional',
    matchPatterns: ['equidad', 'equitativo']
  },
  {
    term: 'Infraestructura',
    definition: 'Conjunto de medios técnicos, redes, instalaciones y servicios básicos necesarios para que algo funcione.',
    synonym: 'Base técnica / soporte',
    matchPatterns: ['infraestructura']
  },
  {
    term: 'Alfabetización digital',
    definition: 'Habilidad para buscar, evaluar, crear y comunicar información usando tecnologías digitales de forma segura.',
    synonym: 'Competencia digital',
    matchPatterns: ['alfabetizacion digital', 'alfabetización digital', 'alfabetizacion']
  },
  {
    term: 'Mitigar',
    definition: 'Disminuir, suavizar o reducir la gravedad de un problema o impacto negativo.',
    synonym: 'Atenuar / reducir',
    matchPatterns: ['mitigar', 'mitigacion', 'mitigación']
  },
  {
    term: 'Empírico / Evidencia empírica',
    definition: 'Conocimiento o datos basados en observación directa, experiencia o medición real, no solo en teoría.',
    synonym: 'Comprobado con datos',
    matchPatterns: ['empiric', 'empíric']
  },
  {
    term: 'Modalidad híbrida',
    definition: 'Sistema educativo que combina clases presenciales en aula con actividades virtuales a distancia.',
    synonym: 'Semipresencial / mixta',
    matchPatterns: ['hibrida', 'híbrida', 'hibridas', 'híbridas']
  },
  {
    term: 'Servicios en la nube',
    definition: 'Programas y potencia de cómputo alojados en servidores remotos accesibles por Internet sin hardware propio.',
    synonym: 'Computación remota (Cloud)',
    matchPatterns: ['en la nube', 'la nube']
  },
  {
    term: 'Deforestación',
    definition: 'Pérdida o tala extensiva de bosques y cobertura arbórea por expansión agrícola, incendios o tala.',
    synonym: 'Pérdida forestal',
    matchPatterns: ['deforestacion', 'deforestación', 'forestal']
  },
  {
    term: 'Intrínseco',
    definition: 'Algo propio, esencial e inseparable de la naturaleza de una cosa o fenómeno.',
    synonym: 'Esencial / propio',
    matchPatterns: ['intrinsec', 'intrínsec']
  },
  {
    term: 'Menoscabar',
    definition: 'Deteriorar, debilitar o quitar valor, fuerza o prestigio a algo.',
    synonym: 'Dañar / debilitar',
    matchPatterns: ['menoscab']
  },
  {
    term: 'Paradójico',
    definition: 'Hecho o idea que parece contradictoria a primera vista pero encierra una realidad lógica.',
    synonym: 'Contradictorio / irónico',
    matchPatterns: ['paradoj', 'paradój']
  },
  {
    term: 'Obsolescencia',
    definition: 'Proceso por el cual un equipo o tecnología queda anticuado o deja de ser útil con rapidez.',
    synonym: 'Desactualización / caducidad',
    matchPatterns: ['obsolescen']
  }
];

export const READING_COMPREHENSION_PEDAGOGY_PROMPT_GUIDE = `
REGLAS ESTRICTAS PARA PREGUNTAS DE COMPRENSIÓN LECTORA (OBLIGATORIO CUANDO LA MATERIA ES COMPRENSIÓN LECTORA O TIENE LECTURA BASE):
- NO trates la pregunta como ejercicio de matemática ni uses fórmulas LaTeX innecesarias. Toda explicación debe estar centrada en comprensión de lectura y evidencia textual.
- "solucionPasoAPaso": Estructura en 3 o 4 pasos breves de lectura crítica:
  Paso 1: Ubicar el párrafo o sección exacta de la lectura donde aparece el dato o idea clave.
  Paso 2: Citar o parafrasear con precisión la evidencia textual que respalda la respuesta correcta.
  Paso 3: Explicar brevemente por qué los distractores fallan (invierten datos/fechas, extrapolan fuera del texto, usan extremos o mezclan conceptos).
  (Solo si la pregunta compara cifras del texto, explica la comparación en lenguaje natural claro sin convertir la solución en una clase de álgebra).
- "tipExamen": Atajo lector (< 60s) ÚNICO y ESPECÍFICO para ESTA pregunta concreta (ej. qué relación temporal, causal, conector o cruce de datos revisar en el texto para descartar rápido). PROHIBIDO repetir tips genéricos tipo "Lee primero la pregunta, identifica la palabra ancla...".
- "reglaDeOro": Principio transferible de comprensión lectora en 1 línea aplicable a futuras lecturas. PROHIBIDO limitarse a repetir los datos o la respuesta de esta pregunta.
- "analogiaMashal": Analogía breve y natural relacionada con leer, revisar evidencias, contrastar fechas/fuentes o interpretar mensajes (NO uses analogías de dietas, física ni matemática).
- "analisisTrampa": Explica el error lector concreto (cruce de períodos/cifras, inferencia no sustentada, lectura superficial, palabra extrema o confusión entre detalle e idea central).
- "pistaSalvavidas": Indica qué pista, sección o contraste buscar en el texto para hallar la respuesta sin regalar el inciso correcto.
- "imagenUrl": SIEMPRE cadena vacía "" en Comprensión Lectora.`;

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isExplicitlyNonReadingSubject(normalizedSubject: string): boolean {
  return (
    normalizedSubject.includes('razonamiento logico') ||
    normalizedSubject.includes('logico') ||
    normalizedSubject.includes('logica') ||
    normalizedSubject.includes('matematic') ||
    normalizedSubject.includes('fisic') ||
    normalizedSubject.includes('quimic') ||
    normalizedSubject.includes('biolog') ||
    normalizedSubject.includes('aritmetic') ||
    normalizedSubject.includes('algebr') ||
    normalizedSubject.includes('geometr') ||
    normalizedSubject.includes('calculo') ||
    normalizedSubject.includes('trigonometr') ||
    normalizedSubject.includes('conocimientos generales') ||
    normalizedSubject.includes('socioemocional') ||
    normalizedSubject.includes('juicio situacional')
  );
}

export class ReadingComprehensionHelperService {
  /**
   * Determina estrictamente si una materia admite lecturas base (`public.lecturas_base`).
   * Solo Comprensión Lectora utiliza lecturas base; el resto de materias debe mantener
   * `lectura_id = NULL` y omitir generación/edición de lecturas en el administrador.
   */
  public static supportsReadingPassages(params: {
    readonly subjectId?: string;
    readonly subjectName?: string;
  }): boolean {
    const sub = normalizeText(`${params.subjectId || ''} ${params.subjectName || ''}`);
    if (!sub || isExplicitlyNonReadingSubject(sub)) {
      return false;
    }
    return sub.includes('comprension') || sub.includes('lect');
  }

  public static isReadingSubjectOrContext(params: {
    readonly subjectId?: string;
    readonly subjectName?: string;
    readonly hasReadingContext?: boolean;
  }): boolean {
    const sub = normalizeText(`${params.subjectId || ''} ${params.subjectName || ''}`);
    if (isExplicitlyNonReadingSubject(sub)) {
      return false;
    }
    return (
      Boolean(params.hasReadingContext) ||
      sub.includes('lect') ||
      sub.includes('comprension')
    );
  }

  public static isGenericReadingUniversalTip(tip?: string | null): boolean {
    if (!tip || !tip.trim()) return true;
    const normTip = normalizeText(tip);
    return Object.values(READING_SKILL_TIPS).some(entry => {
      const normUniversal = normalizeText(entry.universalTip);
      return normTip === normUniversal || normTip.includes(normUniversal.slice(0, 60));
    });
  }

  public static resolveReadingFamilyAndTip(params: {
    readonly subjectId: string;
    readonly subjectName?: string;
    readonly questionLatex: string;
    readonly hasReadingContext?: boolean;
    readonly readingContextId?: string;
    readonly readingContextTitle?: string;
  }): { readonly familyId: string; readonly skillTip: ReadingSkillTip } | null {
    if (!this.isReadingSubjectOrContext(params)) {
      return null;
    }

    const q = normalizeText(params.questionLatex);
    let skillId: ReadingSkillId = 'ESCANEO_LITERAL';
    if (/\b(proposito|intencion|tono|finalidad|actitud del autor|objetivo del articulo)\b/.test(q)) {
      skillId = 'PROPOSITO_TONO';
    } else if (/\b(idea principal|tema central|titulo mas adecuado|resumen|en sintesis|idea central)\b/.test(q)) {
      skillId = 'IDEA_PRINCIPAL';
    } else if (/\b(significa|define|definicion|concepto de|sinonimo|antonimo|conector|palabra|termino)\b/.test(q)) {
      skillId = 'CONECTORES_VOCABULARIO';
    } else if (/\b(infiere|deduce|implica|concluye|sugiere|podria afirmarse|ventaja|impacto|consecuencia)\b/.test(q)) {
      skillId = 'INFERENCIA_LOGICA';
    }

    const skillSlug = skillId.toLowerCase().replace(/_/g, '-');
    const rawReadingSeed = (params.readingContextId || params.readingContextTitle || '').trim();
    const readingSlug = rawReadingSeed
      ? normalizeText(rawReadingSeed.replace(/^lectura-/i, ''))
          .replace(/\s+/g, '-')
          .replace(/^-+|-+$/g, '')
          .slice(0, 18)
      : '';

    const familyId = readingSlug
      ? `fam-lec-${readingSlug}-${skillSlug}`
      : `fam-lectura-${skillSlug}`;

    return {
      familyId,
      skillTip: READING_SKILL_TIPS[skillId]
    };
  }

  public static isReadingQuestion(question: QuestionCanonical): boolean {
    const sub = normalizeText(`${question.subjectCode} ${question.subjectName}`);
    if (isExplicitlyNonReadingSubject(sub)) {
      return false;
    }
    if (question.readingContentMarkdown && question.readingContentMarkdown.trim().length > 0) {
      return true;
    }
    return sub.includes('lect') || sub.includes('comprension');
  }

  public static classifyReadingSkill(question: QuestionCanonical): ReadingSkillTip {
    const q = normalizeText(question.questionLatex);

    if (/\b(proposito|intencion|tono|finalidad|actitud del autor|objetivo del articulo)\b/.test(q)) {
      return READING_SKILL_TIPS.PROPOSITO_TONO;
    }
    if (/\b(idea principal|tema central|titulo mas adecuado|resumen|en sintesis|idea central)\b/.test(q)) {
      return READING_SKILL_TIPS.IDEA_PRINCIPAL;
    }
    if (/\b(significa|define|definicion|concepto de|sinonimo|antonimo|conector|palabra|termino)\b/.test(q)) {
      return READING_SKILL_TIPS.CONECTORES_VOCABULARIO;
    }
    if (/\b(infiere|deduce|implica|concluye|sugiere|podria afirmarse|ventaja|impacto|consecuencia)\b/.test(q)) {
      return READING_SKILL_TIPS.INFERENCIA_LOGICA;
    }
    return READING_SKILL_TIPS.ESCANEO_LITERAL;
  }

  public static detectExtremeTrapWordsInOptions(
    options: ReadonlyArray<QuestionOption>
  ): ReadonlyArray<DetectedTrapWord> {
    const found: DetectedTrapWord[] = [];
    for (const opt of options) {
      if (opt.isCorrect) continue;
      const normOpt = normalizeText(opt.textLatex);
      for (const pattern of EXTREME_TRAP_PATTERNS) {
        const normPattern = normalizeText(pattern);
        if (normOpt.includes(normPattern)) {
          found.push({
            optionLabel: opt.label,
            matchedPhrase: pattern
          });
          break;
        }
      }
    }
    return found;
  }

  public static extractGlossaryTermsFromReading(
    readingContent?: string | null
  ): ReadonlyArray<GlossaryTermEntry> {
    if (!readingContent || !readingContent.trim()) return [];
    const normContent = normalizeText(readingContent);
    return ACADEMIC_GLOSSARY_BANK.filter(entry =>
      entry.matchPatterns.some(pat => normContent.includes(normalizeText(pat)))
    ).slice(0, 8);
  }

  public static findEvidenceSentence(
    readingContent: string | undefined,
    questionLatex: string,
    correctOptionText: string
  ): string | null {
    if (!readingContent || !readingContent.trim()) return null;

    const stopwords = new Set([
      'para', 'como', 'cual', 'donde', 'cuando', 'sobre', 'entre', 'desde',
      'hasta', 'este', 'esta', 'estos', 'estas', 'segun', 'articulo', 'texto',
      'lectura', 'autor', 'partir', 'expuesto', 'menciona', 'afirma', 'indica',
      'cuales', 'tiene', 'puede', 'deben', 'hacer', 'todos', 'todas', 'porque'
    ]);

    const keyTokens = Array.from(
      new Set(
        normalizeText(`${questionLatex} ${correctOptionText}`)
          .split(' ')
          .filter(w => w.length >= 4 && !stopwords.has(w))
      )
    );

    if (keyTokens.length === 0) return null;

    const sentences = readingContent
      .replace(/\r\n/g, '\n')
      .split(/(?<=[.!?])\s+|\n+/)
      .map(s => s.replace(/^#+\s*/, '').trim())
      .filter(s => s.length >= 30);

    let bestSentence: string | null = null;
    let bestScore = 0;

    for (const sent of sentences) {
      const normSent = normalizeText(sent);
      let score = 0;
      for (const token of keyTokens) {
        if (normSent.includes(token)) {
          score += token.length >= 7 ? 2 : 1;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestSentence = sent;
      }
    }

    return bestScore >= 2 ? bestSentence : null;
  }
}
