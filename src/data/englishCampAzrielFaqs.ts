import type { PredefinedTutorQuestion } from '../domain/services/socraticFaqTutorService';
import type { CampAzrielFaqEntry } from './biologyCampAzrielFaqs';

/**
 * 12 dudas frecuentes curadas (3 por cada uno de los 4 campamentos de Inglés)
 * para el Tutor Socrático Azriel ($0 tokens IA).
 */
export const ENGLISH_CAMP_AZRIEL_FAQS: ReadonlyArray<CampAzrielFaqEntry> = [
  {
    campId: 'camp-eng-a1',
    topicIds: ['tema-eng-a1-tobe', 'tema-eng-a1-articles', 'tema-eng-a1-present', 'tema-eng-a1-vocab', 'tema-eng-a1-frequency'],
    topicPrefixes: ['lab-eng-a1-sprint'],
    faqs: [
      {
        id: 'azriel-eng-a1-1',
        label: '¿Por qué en inglés se dice "I am 15" y NO "I have 15"?',
        category: 'ERROR_ELEGIDO',
        keywords: ['age', 'edad', 'to be', 'am', 'is', 'are', 'have'],
        answerMarkdown:
          'Porque en inglés la edad siempre usa el verbo **To Be** (`I am 15 years old`, `She is 12`). **Nunca** uses `have` para la edad.',
        tipText: 'I am · You/We/They are · He/She/It is.'
      },
      {
        id: 'azriel-eng-a1-2',
        label: '¿Cuándo uso "a" y cuándo uso "an"?',
        category: 'TRUCO',
        keywords: ['article', 'a', 'an', 'the', 'vocal', 'hour', 'university'],
        answerMarkdown:
          'Mira el **SONIDO** inicial:\n- **a** + sonido consonante (`a book`, `a university`)\n- **an** + sonido vocal (`an apple`, `an hour`)',
        tipText: 'La "h" de hour es muda, por eso se dice "an hour".'
      },
      {
        id: 'azriel-eng-a1-3',
        label: '¿Por qué después de "Does" el verbo NO lleva -s?',
        category: 'SOLUCION',
        keywords: ['do', 'does', 'present', 'simple', 'tercera', 'persona'],
        answerMarkdown:
          'Porque **Does** ya se llevó la `-s` de tercera persona. Di `Does she play?` (nunca `Does she plays?`).',
        tipText: 'Afirmativo: She plays · Pregunta: Does she play?'
      }
    ]
  },
  {
    campId: 'camp-eng-a1-plus',
    topicIds: ['tema-eng-a1-continuous', 'tema-eng-a1-there-is', 'tema-eng-a1-wh', 'tema-eng-a1-can-time'],
    topicPrefixes: ['lab-eng-a1-plus'],
    faqs: [
      {
        id: 'azriel-eng-a1p-1',
        label: '¿Cuál es la diferencia entre "I study" e "I am studying"?',
        category: 'ANALOGIA',
        keywords: ['continuous', 'ing', 'present', 'now', 'rutina'],
        answerMarkdown:
          '- `I study` = tu rutina (todos los días).\n- `I am studying` = lo que ocurre **ahora mismo** (`right now`, `at the moment`).',
        tipText: 'Nunca olvides el verbo To Be antes del -ing.'
      },
      {
        id: 'azriel-eng-a1p-2',
        label: '¿Cómo digo "hay" en inglés?',
        category: 'SOLUCION',
        keywords: ['there is', 'there are', 'hay', 'much', 'many'],
        answerMarkdown:
          '- **There is** = singular o incontable (`There is a book`, `There is water`).\n- **There are** = plural (`There are 3 books`).',
        tipText: 'How much (incontable) · How many (contable).'
      },
      {
        id: 'azriel-eng-a1p-3',
        label: '¿Cómo no confundir "Where", "When" y "Who"?',
        category: 'TRUCO',
        keywords: ['wh', 'where', 'when', 'who', 'what', 'why'],
        answerMarkdown:
          '- **Who** = ¿Quién? (persona)\n- **Where** = ¿Dónde? (lugar)\n- **When** = ¿Cuándo? (tiempo)\n- **Why** = ¿Por qué? (razón)',
        tipText: 'Wh-word + auxiliar + sujeto + verbo.'
      }
    ]
  },
  {
    campId: 'camp-eng-a2',
    topicIds: ['tema-eng-a2-was-were', 'tema-eng-a2-past', 'tema-eng-a2-prep', 'tema-eng-a2-future'],
    topicPrefixes: ['lab-eng-a2'],
    faqs: [
      {
        id: 'azriel-eng-a2-1',
        label: '¿Por qué es "didn’t know" y NO "didn’t knew"?',
        category: 'ERROR_ELEGIDO',
        keywords: ['past', 'did', 'didnt', 'irregular', 'went', 'ate'],
        answerMarkdown:
          'Porque **didn’t** ya marca el pasado. Cuando usas `did` o `didn’t`, el verbo principal regresa a su **forma base**.',
        tipText: 'Afirmativo: She went · Negativo: She didn’t go.'
      },
      {
        id: 'azriel-eng-a2-2',
        label: '¿Cómo recuerdo la pirámide IN / ON / AT?',
        category: 'TRUCO',
        keywords: ['in', 'on', 'at', 'preposition', 'tiempo', 'hora'],
        answerMarkdown:
          '- **IN** (grande): años, meses (`in 2026`, `in July`)\n- **ON** (mediano): días y fechas (`on Monday`)\n- **AT** (exacto): horas (`at 7:00`)',
        tipText: 'De lo grande (IN) a lo exacto (AT).'
      },
      {
        id: 'azriel-eng-a2-3',
        label: '¿Cuándo uso "going to" y cuándo "will"?',
        category: 'ANALOGIA',
        keywords: ['future', 'will', 'going to', 'plan', 'promesa'],
        answerMarkdown:
          '- **going to**: planes ya decididos (`I am going to study tonight`).\n- **will**: promesas o decisiones espontáneas (`I will help you!`).',
        tipText: 'No olvides am/is/are antes de going to.'
      }
    ]
  },
  {
    campId: 'camp-eng-b1',
    topicIds: ['tema-eng-b1-modals', 'tema-eng-b1-comparatives', 'tema-eng-b1-false-friends', 'tema-eng-b1-present-perfect', 'tema-eng-b1-conditionals'],
    topicPrefixes: ['lab-eng-b1'],
    faqs: [
      {
        id: 'azriel-eng-b1-1',
        label: '¿Por qué NO se escribe "should to go"?',
        category: 'ERROR_ELEGIDO',
        keywords: ['modal', 'should', 'must', 'can', 'to'],
        answerMarkdown:
          'Porque los verbos modales (`can`, `should`, `must`) van seguidos directo del **verbo base sin "to" y sin "-s"**.',
        tipText: 'Correcto: You should study · She can swim.'
      },
      {
        id: 'azriel-eng-b1-2',
        label: '¿Cuándo uso "-er" y cuándo "more" para comparar?',
        category: 'SOLUCION',
        keywords: ['comparative', 'superlative', 'more', 'er', 'better', 'best'],
        answerMarkdown:
          '- Adjetivo **corto** (1 sílaba): agrega **-er than** (`taller than`).\n- Adjetivo **largo**: usa **more ... than** (`more interesting than`).',
        tipText: 'Nunca juntes ambos: "more taller" es incorrecto.'
      },
      {
        id: 'azriel-eng-b1-3',
        label: '¿Qué significan "actually" y "library"?',
        category: 'TRUCO',
        keywords: ['false', 'friends', 'actually', 'library', 'bookstore', 'embarrassed'],
        answerMarkdown:
          '- **actually** = en realidad (actualmente = `currently`)\n- **library** = biblioteca (librería = `bookstore`)\n- **embarrassed** = avergonzado',
        tipText: 'No confíes en la apariencia de los falsos amigos.'
      }
    ]
  },
  {
    campId: 'camp-eng-b1-plus',
    topicIds: ['tema-eng-b1p-passive', 'tema-eng-b1p-phrasal', 'tema-eng-b1p-connectors', 'tema-eng-b1p-relatives'],
    topicPrefixes: ['lab-eng-b1p'],
    faqs: [
      {
        id: 'azriel-eng-b1p-1',
        label: '¿Cómo formo la Voz Pasiva sin olvidar el participio?',
        category: 'SOLUCION',
        keywords: ['passive', 'pasiva', 'by', 'was', 'built', 'spoken'],
        answerMarkdown:
          'Usa **To Be + Participio Pasado**:\n- Presente: `is / are + spoken`\n- Pasado: `was / were + built`\nY el autor siempre va con **by** (`by the Incas`).',
        tipText: 'Nunca pongas el verbo en forma base después de is/was en pasiva.'
      },
      {
        id: 'azriel-eng-b1p-2',
        label: '¿Cuál es la diferencia entre "Although" y "Despite"?',
        category: 'TRUCO',
        keywords: ['although', 'despite', 'because', 'so', 'however', 'connector'],
        answerMarkdown:
          '- **Although** + sujeto + verbo (`Although it rained`)\n- **Despite** + sustantivo o `-ing` (`Despite the rain`). **Jamás** digas `despite of`.',
        tipText: 'In spite of sí lleva "of"; Despite va solo.'
      },
      {
        id: 'azriel-eng-b1p-3',
        label: '¿Cuándo uso "who", "which", "where" y "whose"?',
        category: 'ANALOGIA',
        keywords: ['who', 'which', 'where', 'whose', 'relative'],
        answerMarkdown:
          '- **who**: personas\n- **which**: cosas\n- **where**: lugares\n- **whose**: posesión (`cuyo/cuya`)',
        tipText: 'Nunca uses "what" después de un sustantivo.'
      }
    ]
  },
  {
    campId: 'camp-eng-b2',
    topicIds: ['tema-eng-b2-second-cond', 'tema-eng-b2-used-to', 'tema-eng-b2-reported', 'tema-eng-b2-reading'],
    topicPrefixes: ['lab-eng-b2'],
    faqs: [
      {
        id: 'azriel-eng-b2-1',
        label: '¿Por qué se dice "If I were you" y nunca "If I would..."?',
        category: 'ERROR_ELEGIDO',
        keywords: ['second conditional', 'would', 'were', 'if'],
        answerMarkdown:
          'En Second Conditional la cláusula con **If** lleva **Past Simple** (o `were`), y **would** va solo en el resultado (`If I had..., I would...`).',
        tipText: 'If + Past Simple, ... would + verbo base.'
      },
      {
        id: 'azriel-eng-b2-2',
        label: '¿Por qué es "Carlos told me" y NO "Carlos said me"?',
        category: 'ERROR_ELEGIDO',
        keywords: ['reported', 'said', 'told', 'backshift'],
        answerMarkdown:
          '- **told** exige persona sin `to` (`told me`, `told us`).\n- **said** va sin persona (`said that...`).',
        tipText: 'Y recuerda retroceder el tiempo: am→was, will→would, can→could.'
      },
      {
        id: 'azriel-eng-b2-3',
        label: '¿Cuándo va "-ing" y cuándo va "to + verbo"?',
        category: 'TRUCO',
        keywords: ['used to', 'gerund', 'ing', 'infinitive', 'enjoy', 'decide'],
        answerMarkdown:
          '- **+ -ing**: `enjoy`, `finish`, `avoid` y **toda preposición** (`good at solving`).\n- **+ to**: `decide`, `want`, `hope`, `plan`.',
        tipText: 'En pasado negativo: didn’t use to (sin -d).'
      }
    ]
  }
];

export function getLocalEnglishCampAzrielFaqs(topicOrFamilyId: string): ReadonlyArray<PredefinedTutorQuestion> {
  const id = (topicOrFamilyId || '').toLowerCase();
  if (!id) return [];
  const entry = ENGLISH_CAMP_AZRIEL_FAQS.find(
    item =>
      item.topicIds.includes(id) ||
      item.topicPrefixes.some(prefix => id.startsWith(prefix))
  );
  return entry ? entry.faqs : [];
}
