import type { PredefinedTutorQuestion } from '../domain/services/socraticFaqTutorService';
import type { CampAzrielFaqEntry } from './biologyCampAzrielFaqs';

/**
 * 15 dudas frecuentes curadas (3 por cada uno de los 5 libros de la Torá)
 * para el Tutor Socrático Azriel ($0 tokens IA) en la Escuela de Parashá.
 */
export const PARASHA_CAMP_AZRIEL_FAQS: ReadonlyArray<CampAzrielFaqEntry> = [
  {
    campId: 'camp-parasha-bereshit',
    topicIds: [],
    topicPrefixes: [
      'parasha-01', 'parasha-02', 'parasha-03', 'parasha-04', 'parasha-05', 'parasha-06',
      'parasha-07', 'parasha-08', 'parasha-09', 'parasha-10', 'parasha-11', 'parasha-12',
      'lab-parasha-bereshit'
    ],
    faqs: [
      {
        id: 'azriel-par-ber-1',
        label: '¿Qué es una Parashá y cómo se lee durante la semana?',
        category: 'ANALOGIA',
        keywords: ['parasha', 'aliyot', 'haftara', 'shabat', 'semanal'],
        answerMarkdown:
          'Una **Parashá** es la porción semanal de la Torá dividida en **7 Aliyot** (lecturas diarias de domingo a Shabat), acompañada por la **Haftará** (Profetas) y el **Brit Hadashá** (Pacto Renovado).',
        tipText: 'En total hay 54 Parashot que cubren toda la Torá en un año.'
      },
      {
        id: 'azriel-par-ber-2',
        label: '¿Cómo se conecta Bereshit (Génesis) con Yeshúa?',
        category: 'SOLUCION',
        keywords: ['bereshit', 'yeshua', 'davar', 'creacion', 'moriah'],
        answerMarkdown:
          'Juan 1:1 explica que **Yeshúa** es la Palabra (*Davar*) desde el principio, el Arca que nos salva (Noaj), el Cordero que Dios provee (Moriah) y la Escalera entre el cielo y la tierra (Vayetzei).',
        tipText: 'Toda la Escritura apunta a Yeshúa HaMashíaj.'
      },
      {
        id: 'azriel-par-ber-3',
        label: '¿Qué enseñanza práctica nos dejan los patriarcas (Abraham, Isaac, Jacob y José)?',
        category: 'TRUCO',
        keywords: ['abraham', 'isaac', 'jacob', 'jose', 'perdon', 'fe'],
        answerMarkdown:
          'Que el Eterno cumple sus promesas incluso cuando el camino se ve difícil: Abraham confió, Jacob fue transformado en Israel y José **perdonó** a sus hermanos con alegría.',
        tipText: '¡Jazak Ve’ematz! Confía aunque hoy no veas el final de la historia.'
      }
    ]
  },
  {
    campId: 'camp-parasha-shemot',
    topicIds: [],
    topicPrefixes: [
      'parasha-13', 'parasha-14', 'parasha-15', 'parasha-16', 'parasha-17', 'parasha-18',
      'parasha-19', 'parasha-20', 'parasha-21', 'parasha-22', 'parasha-23',
      'lab-parasha-shemot'
    ],
    faqs: [
      {
        id: 'azriel-par-she-1',
        label: '¿Qué significa la Pascua (Pésaj) y cómo apunta a Yeshúa?',
        category: 'SOLUCION',
        keywords: ['shemot', 'pesaj', 'cordero', 'exodo', 'yeshua'],
        answerMarkdown:
          'En **Pésaj** la sangre del cordero libró a las familias en Egipto. Yeshúa es el **Cordero de Dios** que nos rescata de la esclavitud del pecado.',
        tipText: 'La libertad verdadera es para servir con gozo al Eterno.'
      },
      {
        id: 'azriel-par-she-2',
        label: '¿Por qué la Torá se entregó en el monte Sinaí después de ser libres?',
        category: 'ANALOGIA',
        keywords: ['sinai', 'tora', 'mandamientos', 'libertad', 'pacto'],
        answerMarkdown:
          'Porque la Torá no es un peso para ganarse la libertad: es el **mapa de amor** que Dios les dio a quienes **ya** había rescatado.',
        tipText: 'Yeshúa nos ayuda a vivirla en el corazón.'
      },
      {
        id: 'azriel-par-she-3',
        label: '¿Qué era el Tabernáculo (Mishkán)?',
        category: 'SOLUCION',
        keywords: ['mishkan', 'tabernaculo', 'presencia', 'dios'],
        answerMarkdown:
          'Fue la carpa especial donde Dios quiso **habitar** en medio de su pueblo. Juan 1:14 dice que Yeshúa "habitó (puso su tabernáculo) entre nosotros".',
        tipText: 'Dios siempre desea estar cerca de ti.'
      }
    ]
  },
  {
    campId: 'camp-parasha-vayikra',
    topicIds: [],
    topicPrefixes: [
      'parasha-24', 'parasha-25', 'parasha-26', 'parasha-27', 'parasha-28',
      'parasha-29', 'parasha-30', 'parasha-31', 'parasha-32', 'parasha-33',
      'lab-parasha-vayikra'
    ],
    faqs: [
      {
        id: 'azriel-par-vay-1',
        label: '¿Vayikrá (Levítico) es aburrido por hablar de sacrificios y fiestas?',
        category: 'ANALOGIA',
        keywords: ['vayikra', 'levitico', 'fiestas', 'moadim', 'santo'],
        answerMarkdown:
          '¡Para nada! En hebreo muestra el calendario de **citas de fiesta de Dios** (*Moadim*: Pésaj, Shavuot, Sucot) y cómo cuidar a nuestro prójimo con amor.',
        tipText: 'En Levítico 19:18 está "Amarás a tu prójimo como a ti mismo".'
      },
      {
        id: 'azriel-par-vay-2',
        label: '¿Por qué ya no hacemos sacrificios de animales hoy?',
        category: 'SOLUCION',
        keywords: ['sacrificio', 'yeshua', 'sumo sacerdote', 'perdon'],
        answerMarkdown:
          'Porque aquellos sacrificios eran una **sombra profética** que anunciaba el sacrificio perfecto y eterno de **Yeshúa HaMashíaj** (Hebreos 10).',
        tipText: 'Hoy ofrecemos gratitud, obediencia y amor.'
      },
      {
        id: 'azriel-par-vay-3',
        label: '¿Qué significa "ser santos" (Kadosh)?',
        category: 'TRUCO',
        keywords: ['kadosh', 'santo', 'apartado', 'proposito'],
        answerMarkdown:
          '**Kadosh** significa **apartado para un propósito especial de bien**: ser diferente en tu colegio por tu honestidad, bondad y respeto.',
        tipText: 'No es ser perfecto ni aburrido: es brillar con la luz de Yeshúa.'
      }
    ]
  },
  {
    campId: 'camp-parasha-bamidbar',
    topicIds: [],
    topicPrefixes: [
      'parasha-34', 'parasha-35', 'parasha-36', 'parasha-37', 'parasha-38',
      'parasha-39', 'parasha-40', 'parasha-41', 'parasha-42', 'parasha-43',
      'lab-parasha-bamidbar'
    ],
    faqs: [
      {
        id: 'azriel-par-bam-1',
        label: '¿Por qué el desierto (Bamidbar) también es un lugar de aprendizaje?',
        category: 'ANALOGIA',
        keywords: ['bamidbar', 'desierto', 'mana', 'nube', 'quejarse'],
        answerMarkdown:
          'En el desierto el pueblo aprendió a depender de Dios **un día a la vez** (el maná fresco). Las dificultades nos entrenan para confiar sin quejarnos.',
        tipText: 'Cambia la queja por gratitud.'
      },
      {
        id: 'azriel-par-bam-2',
        label: '¿Qué nos enseñan Caleb y Josué ante los gigantes?',
        category: 'TRUCO',
        keywords: ['espias', 'gigantes', 'caleb', 'josue', 'valentia'],
        answerMarkdown:
          'Que no importa qué tan grande parezca el problema: **más grande es el Eterno**. Con fe y valentía dijeron: *"Sí podemos"* (Números 13:30).',
        tipText: '¡Jazak Ve’ematz!'
      },
      {
        id: 'azriel-par-bam-3',
        label: '¿Qué es la bendición sacerdotal de Números 6:24–26?',
        category: 'SOLUCION',
        keywords: ['bendicion', 'aarón', 'shalom', 'rostro'],
        answerMarkdown:
          '*"El Eterno te bendiga y te guarde, haga resplandecer Su rostro sobre ti y te dé Shalom."* Es el abrazo de paz del Padre para sus hijos.',
        tipText: 'Puedes orarla cada viernes al iniciar Shabat.'
      }
    ]
  },
  {
    campId: 'camp-parasha-devarim',
    topicIds: [],
    topicPrefixes: [
      'parasha-44', 'parasha-45', 'parasha-46', 'parasha-47', 'parasha-48', 'parasha-49',
      'parasha-50', 'parasha-51', 'parasha-52', 'parasha-53', 'parasha-54',
      'lab-parasha-devarim'
    ],
    faqs: [
      {
        id: 'azriel-par-dev-1',
        label: '¿Qué es el Shemá Israel (Deuteronomio 6:4–5)?',
        category: 'SOLUCION',
        keywords: ['shema', 'israel', 'ejad', 'amar', 'dios'],
        answerMarkdown:
          '*"Escucha, Israel: el Eterno nuestro Dios, el Eterno Uno es. Y amarás al Eterno con todo tu corazón..."* Yeshúa lo citó como el **primer y mayor mandamiento**.',
        tipText: 'Recuerda: ¡amar al Eterno es el centro de todo!'
      },
      {
        id: 'azriel-par-dev-2',
        label: '¿Por qué Moisés repite las enseñanzas en Devarim?',
        category: 'ANALOGIA',
        keywords: ['devarim', 'moises', 'palabras', 'recordar'],
        answerMarkdown:
          'Porque **una nueva generación** estaba por entrar a la Tierra Prometida y necesitaba recordar quién es Dios y no olvidar Su amor.',
        tipText: 'Repasar lo bueno nos prepara para nuevos retos.'
      },
      {
        id: 'azriel-par-dev-3',
        label: '¿Qué significa "¡Jazak Ve’ematz!" al terminar un libro de la Torá?',
        category: 'TRUCO',
        keywords: ['jazak', 'veematz', 'fuerte', 'valiente', 'final'],
        answerMarkdown:
          'Significa **"¡Sé fuerte y esfuérzate!"**. Es el grito de ánimo comunitario para pasar del estudio a vivir la Palabra con alegría.',
        tipText: 'Al terminar la Parashá 54, ¡volvemos a empezar con Bereshit!'
      }
    ]
  }
];

export function getLocalParashaCampAzrielFaqs(topicOrFamilyId: string): ReadonlyArray<PredefinedTutorQuestion> {
  const id = (topicOrFamilyId || '').toLowerCase();
  if (!id) return [];
  const entry = PARASHA_CAMP_AZRIEL_FAQS.find(
    item =>
      item.topicIds.includes(id) ||
      item.topicPrefixes.some(prefix => id.startsWith(prefix))
  );
  return entry ? entry.faqs : [];
}
