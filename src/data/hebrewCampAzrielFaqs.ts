import type { PredefinedTutorQuestion } from '../domain/services/socraticFaqTutorService';
import type { CampAzrielFaqEntry } from './biologyCampAzrielFaqs';

/**
 * 12 dudas frecuentes curadas (3 por cada uno de los 4 campamentos de Hebreo)
 * para el Tutor Socrático Azriel ($0 tokens IA).
 */
export const HEBREW_CAMP_AZRIEL_FAQS: ReadonlyArray<CampAzrielFaqEntry> = [
  {
    campId: 'camp-heb-alefbet',
    topicIds: ['tema-heb-alefbet', 'tema-heb-sofit', 'tema-heb-begadkefat', 'tema-heb-letras-1-7', 'tema-heb-letras-8-14', 'tema-heb-letras-15-22'],
    topicPrefixes: ['lab-heb-alefbet'],
    faqs: [
      {
        id: 'azriel-heb-alf-1',
        label: '¿Cómo diferencio Shin (שׁ) de Sin (שׂ)?',
        category: 'TRUCO',
        keywords: ['shin', 'sin', 'punto', 'derecha', 'izquierda', 'alefbet'],
        answerMarkdown:
          'El hebreo se lee de **derecha a izquierda**:\n- Punto a la **DERECHA** (שׁ) = **SH** (Shalom).\n- Punto a la **IZQUIERDA** (שׂ) = **S** (Sará).',
        tipText: 'Alef (א) y Ayin (ע) son silenciosas y adoptan la vocal.'
      },
      {
        id: 'azriel-heb-alf-2',
        label: '¿Cuáles son las 5 letras Sofit y cómo no confundir ם con ס?',
        category: 'SOLUCION',
        keywords: ['sofit', 'final', 'mem', 'samej', 'camnetz'],
        answerMarkdown:
          'Las 5 finales son **ך ם ן ף ץ** (solo al final izquierdo de la palabra).\n- **ם** (Mem Sofit) es **cuadrada** y suena **M**.\n- **ס** (Samej) es **redonda** y suena **S**.',
        tipText: 'No cambian de sonido, solo de traje al final.'
      },
      {
        id: 'azriel-heb-alf-3',
        label: '¿Qué hace el punto Dagesh en בּ / כּ / פּ?',
        category: 'ANALOGIA',
        keywords: ['dagesh', 'begadkefat', 'bet', 'vet', 'kaf', 'pe'],
        answerMarkdown:
          'El Dagesh **endurece** el sonido:\n- בּ = **B** / ב = **V**\n- כּ = **K** / כ = **J**\n- פּ = **P** / פ = **F**',
        tipText: 'El punto adentro da fuerza; el punto arriba (Jolam) suena "O".'
      }
    ]
  },
  {
    campId: 'camp-heb-niqqud',
    topicIds: ['tema-heb-niqqud', 'tema-heb-sheva', 'tema-heb-lectura', 'tema-heb-kamatz-dagesh'],
    topicPrefixes: ['lab-heb-niqqud'],
    faqs: [
      {
        id: 'azriel-heb-niq-1',
        label: '¿En qué orden leo la consonante y su vocal (Niqqud)?',
        category: 'SOLUCION',
        keywords: ['niqqud', 'vocales', 'orden', 'lectura', 'derecha'],
        answerMarkdown:
          'Siempre en pareja: **primero la consonante**, **luego su vocal** (aunque el puntito esté abajo o arriba), avanzando de derecha a izquierda.',
        tipText: 'Kamatz/Pataj = A · Segol/Tzere = E · Jirik = I · Jolam = O.'
      },
      {
        id: 'azriel-heb-niq-2',
        label: '¿Cómo sé cuándo el Shevá (אְ) suena "e" y cuándo es mudo?',
        category: 'TRUCO',
        keywords: ['sheva', 'silaba', 'dos', 'puntos', 'bereshit'],
        answerMarkdown:
          '- Al **inicio de palabra** suena como una "e" muy cortita (**בְּרֵאשִׁית** = Be-reshit).\n- Al **cerrar sílaba** es mudo (pausa rápida).',
        tipText: 'Dos puntos verticales = Shevá; dos horizontales = Tzere (E).'
      },
      {
        id: 'azriel-heb-niq-3',
        label: '¿Qué significan Shalom, Selah y Emet?',
        category: 'ANALOGIA',
        keywords: ['shalom', 'selah', 'emet', 'paz', 'verdad'],
        answerMarkdown:
          '- **שָׁלוֹם (Shalom)** = Paz / Plenitud / Hola\n- **סֶלָה (Selah)** = Pausa y reflexiona\n- **אֱמֶת (Emet)** = Verdad',
        tipText: 'Practica leyéndolas en voz alta con el botón de audio.'
      }
    ]
  },
  {
    campId: 'camp-heb-vocab',
    topicIds: ['tema-heb-vocab', 'tema-heb-prefijos', 'tema-heb-plurales'],
    topicPrefixes: ['lab-heb-vocab'],
    faqs: [
      {
        id: 'azriel-heb-voc-1',
        label: '¿Cómo recuerdo los 4 prefijos inseparables?',
        category: 'TRUCO',
        keywords: ['prefijos', 'ha', 've', 'be', 'le', 'inseparables'],
        answerMarkdown:
          '- **הַ־ (Ha-)** = el / la\n- **וְ־ (Ve-)** = y\n- **בְּ־ (Be-)** = en\n- **לְ־ (Le-)** = a / para',
        tipText: 'Se pegan directo al lado derecho de la palabra.'
      },
      {
        id: 'azriel-heb-voc-2',
        label: '¿Cómo paso una palabra hebrea al plural?',
        category: 'SOLUCION',
        keywords: ['plural', 'im', 'ot', 'genero', 'masculino', 'femenino'],
        answerMarkdown:
          '- Masculino plural suele terminar en **-im (־ִים)** (ej. `sefarim` = libros).\n- Femenino plural suele terminar en **-ot (־וֹת)** (ej. `torot`).',
        tipText: 'Hay excepciones famosas como אָבוֹת (avot = padres).'
      },
      {
        id: 'azriel-heb-voc-3',
        label: '¿Por qué "Boker Tov" se dice "Mañana buena"?',
        category: 'ANALOGIA',
        keywords: ['boker', 'tov', 'toda', 'adjetivo', 'orden'],
        answerMarkdown:
          'Porque en hebreo el **adjetivo va DESPUÉS del sustantivo**: `Boker` (mañana) + `Tov` (bueno) = Buenos días.',
        tipText: 'Todá Rabá = Muchas gracias.'
      }
    ]
  },
  {
    campId: 'camp-heb-raices',
    topicIds: ['tema-heb-shoresh', 'tema-heb-numeros', 'tema-heb-bendiciones'],
    topicPrefixes: ['lab-heb-raices'],
    faqs: [
      {
        id: 'azriel-heb-rai-1',
        label: '¿Qué es una raíz (Shoresh) de 3 letras?',
        category: 'ANALOGIA',
        keywords: ['shoresh', 'raiz', 'tres', 'letras', 'familia'],
        answerMarkdown:
          'Es la **semilla** de 3 consonantes que conecta familias enteras de palabras.\n\nPor ejemplo, **ש-ל-ם** aparece en `Shalom` (paz), `Shalem` (completo) y `Yerushalayim`.',
        tipText: 'Quita los prefijos y vocales para descubrir el Shoresh.'
      },
      {
        id: 'azriel-heb-rai-2',
        label: '¿Qué significa "Ejad" en el Shemá?',
        category: 'SOLUCION',
        keywords: ['ejad', 'numeros', 'shema', 'uno', 'shalosh'],
        answerMarkdown:
          '**אֶחָד (Ejad)** significa **Uno** (unidad). Los primeros 5 números son: 1 Ejad · 2 Shnayim · 3 Shalosh · 4 Arba · 5 Jamesh.',
        tipText: '¡El número 1 más famoso de toda la Biblia!'
      },
      {
        id: 'azriel-heb-rai-3',
        label: '¿Qué significan "Jazak Ve’ematz" y "Baruj HaShem"?',
        category: 'TRUCO',
        keywords: ['jazak', 'veematz', 'baruj', 'hashem', 'beraja', 'shabat'],
        answerMarkdown:
          '- **חֲזַק וֶאֱמָץ (Jazak Ve’ematz)** = ¡Esfuérzate y sé valiente! (Josué 1:9).\n- **בָּרוּךְ הַשֵּׁם (Baruj HaShem)** = ¡Bendito sea el Nombre!',
        tipText: '¡Shabat Shalom para toda tu familia!'
      }
    ]
  },
  {
    campId: 'camp-heb-biblico-tiempos',
    topicIds: ['tema-heb-bib-vav-hipuj', 'tema-heb-bib-sufijos', 'tema-heb-bib-smijut', 'tema-heb-bib-perfecto-imperfecto'],
    topicPrefixes: ['lab-heb-biblico'],
    faqs: [
      {
        id: 'azriel-heb-bib-1',
        label: '¿Por qué וַיֹּאמֶר se traduce "Y dijo" y no "Y dirá"?',
        category: 'SOLUCION',
        keywords: ['vav', 'hipuj', 'vayomer', 'conversivo', 'pasado'],
        answerMarkdown:
          'Por el **Vav HaHipuj (וַ + Dagesh)**, que invierte el imperfecto a **pasado narrativo** (`וַיֹּאמֶר` = Y dijo, `וַיְהִי` = Y fue). Al revés, `וְ + Perfecto` (`וְאָהַבְתָּ`) pasa a futuro/mandato.',
        tipText: 'וַיֹּאמֶר = Y dijo · וְהָיָה = Y sucederá.'
      },
      {
        id: 'azriel-heb-bib-2',
        label: '¿Cómo funciona el Estado Constructo (Smijut) como "בֵּית לֶחֶם"?',
        category: 'ANALOGIA',
        keywords: ['smijut', 'constructo', 'bet', 'lejem', 'torat'],
        answerMarkdown:
          'Une dos sustantivos como **"A de B"** sin palabra intermedia: el primero se acorta (`בַּיִת → בֵּית`, `תּוֹרָה → תּוֹרַת`) y el artículo `הַ` va **solo en el segundo** (`בֶּן־הַמֶּלֶךְ`).',
        tipText: 'Nunca pongas הַ en la primera palabra del Smijut.'
      },
      {
        id: 'azriel-heb-bib-3',
        label: '¿Cómo distingo Qatal (pasado) de Yiqtol (futuro)?',
        category: 'TRUCO',
        keywords: ['qatal', 'yiqtol', 'eitan', 'prefijo', 'sufijo'],
        answerMarkdown:
          '- **Qatal** lleva marcas **atrás** (`שָׁמַרְתִּי` = yo guardé).\n- **Yiqtol** lleva prefijos **איתן (א י ת נ)** adelante (`אֶקְרָא` = yo clamaré, `יִשְׁמֹר` = él guardará).',
        tipText: 'א = Yo · י = Él · ת = Tú/Ella · נ = Nosotros.'
      }
    ]
  },
  {
    campId: 'camp-heb-binyanim',
    topicIds: ['tema-heb-binyan-qal-nifal', 'tema-heb-binyan-piel-hifil', 'tema-heb-binyan-hitpael'],
    topicPrefixes: ['lab-heb-binyanim'],
    faqs: [
      {
        id: 'azriel-heb-bin-1',
        label: '¿Cómo reconozco rápido los Binyanim principales en la Torá?',
        category: 'TRUCO',
        keywords: ['binyan', 'qal', 'nifal', 'piel', 'hifil', 'hitpael'],
        answerMarkdown:
          '- **Pa’al (Qal)**: activo simple (`בָּרָא` creó)\n- **Nif’al (`נִ-`)**: pasivo simple (`נִכְתַּב` fue escrito)\n- **Pi’el (`i-e` + Dagesh)**: intensivo (`לִמֵּד` enseñó)\n- **Hif’il (`הִ--ִי-`)**: causativo (`הִבְדִּיל` separó)\n- **Hitpa’el (`הִתְ-`)**: reflexivo (`הִתְפַּלֵּל` oró)',
        tipText: 'La raíz de 3 letras se mantiene dentro de cada edificio.'
      }
    ]
  },
  {
    campId: 'camp-heb-daat-mikra',
    topicIds: ['tema-heb-dm-teamim', 'tema-heb-dm-paralelismo', 'tema-heb-dm-semantica', 'tema-heb-dm-lectura-tanaj'],
    topicPrefixes: ['lab-heb-daat-mikra'],
    faqs: [
      {
        id: 'azriel-heb-dm-1',
        label: '¿Para qué sirven los Teamim como Etnajtá (֑) y Sof Pasuk (׃) en Daat Mikrá?',
        category: 'SOLUCION',
        keywords: ['teamim', 'etnajta', 'sof pasuk', 'daat mikra', 'sintaxis'],
        answerMarkdown:
          'Los **Teamim** marcan 3 cosas a la vez: **1) sílaba tónica**, **2) sintaxis/puntuación** (`Etnajtá ֑` divide el versículo en dos mitades; `Sof Pasuk ׃` lo cierra) y **3) melodía**.',
        tipText: 'En Génesis 1:1, Etnajtá bajo אֱלֹהִ֑ים separa sujeto+verbo del objeto.'
      },
      {
        id: 'azriel-heb-dm-2',
        label: '¿Por qué no se traduce la palabra אֵת (Et) en Génesis 1:1?',
        category: 'ERROR_ELEGIDO',
        keywords: ['et', 'objeto directo', 'bereshit', 'shema', 'tehilim'],
        answerMarkdown:
          'Porque **אֵת** ante un sustantivo definido es la marca gramatical del **Objeto Directo** (*los cielos* y *la tierra*); no tiene traducción literal al español.',
        tipText: 'Aparece justo antes de הַשָּׁמַיִם y הָאָרֶץ.'
      }
    ]
  }
];

export function getLocalHebrewCampAzrielFaqs(topicOrFamilyId: string): ReadonlyArray<PredefinedTutorQuestion> {
  const id = (topicOrFamilyId || '').toLowerCase();
  if (!id) return [];
  const entry = HEBREW_CAMP_AZRIEL_FAQS.find(
    item =>
      item.topicIds.includes(id) ||
      item.topicPrefixes.some(prefix => id.startsWith(prefix))
  );
  return entry ? entry.faqs : [];
}
