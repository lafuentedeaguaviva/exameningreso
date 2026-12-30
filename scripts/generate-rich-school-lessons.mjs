#!/usr/bin/env node
/**
 * Generador reutilizable de Lecciones Ricas Socráticas (DeepSeek API)
 * Uso:
 *   node scripts/generate-rich-school-lessons.mjs --mode=math-delta
 *   node scripts/generate-rich-school-lessons.mjs --mode=chem-delta
 *   node scripts/generate-rich-school-lessons.mjs --mode=bio
 *   node scripts/generate-rich-school-lessons.mjs --mode=leng
 *   node scripts/generate-rich-school-lessons.mjs --mode=eng
 *   node scripts/generate-rich-school-lessons.mjs --mode=heb
 *   node scripts/generate-rich-school-lessons.mjs --mode=parasha
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const CURRICULUM_PATH = path.join(ROOT_DIR, 'src', 'domain', 'services', 'campsCurriculumService.ts');
const PARASHA_DATA_PATH = path.join(ROOT_DIR, 'src', 'data', 'parashaCycleData.ts');

const MODE = (process.argv.find(a => a.startsWith('--mode=')) || '--mode=bio').split('=')[1];

function loadEnvKey() {
  if (process.env.DEEPSEEK_API_KEY) return process.env.DEEPSEEK_API_KEY.trim();
  if (process.env.VITE_DEEPSEEK_API_KEY) return process.env.VITE_DEEPSEEK_API_KEY.trim();
  for (const envName of ['.env.local', '.env']) {
    const envPath = path.join(ROOT_DIR, envName);
    if (!fs.existsSync(envPath)) continue;
    const raw = fs.readFileSync(envPath, 'utf8');
    const match = raw.match(/^(?:VITE_)?DEEPSEEK_API_KEY\s*=\s*(.+)$/m);
    if (match) return match[1].trim().replace(/^['"]|['"]$/g, '');
  }
  return '';
}

function makeVisualCard(options) {
  const sp = new URLSearchParams();
  sp.set('theme', options.theme);
  sp.set('badge', options.badge);
  sp.set('title', options.title);
  if (options.left) sp.set('left', options.left);
  if (options.arrow) sp.set('arrow', options.arrow);
  if (options.right) sp.set('right', options.right);
  if (options.footer) sp.set('footer', options.footer);
  if (options.rtl) sp.set('rtl', '1');
  return `svg://visual-card?${sp.toString()}`;
}

const TOPIC_DIAGRAMS = {
  // Math delta (9)
  'tema-mat-fac-agrupacion': {
    url: makeVisualCard({ theme: 'math', badge: 'FACTORIZACIÓN · CASO II', title: 'ax + ay + bx + by', left: 'a(x+y) + b(x+y)', right: '(x + y)(a + b)', footer: 'Agrupa en parejas y saca el paréntesis repetido' }),
    caption: 'Factor común por agrupación: ax + ay + bx + by = a(x+y) + b(x+y) = (x+y)(a+b).'
  },
  'tema-mat-fac-tcp': {
    url: makeVisualCard({ theme: 'math', badge: 'TRINOMIO CUADRADO PERFECTO', title: 'x² + 6x + 9', left: '2 · x · 3 = 6x', right: '(x + 3)²', footer: 'Verifica que el medio sea el doble producto de las raíces' }),
    caption: 'Trinomio cuadrado perfecto: x² + 6x + 9 tiene raíces x y 3, 2·x·3 = 6x → (x + 3)².'
  },
  'tema-mat-fac-cubos': {
    url: makeVisualCard({ theme: 'math', badge: 'SUMA Y DIFERENCIA DE CUBOS', title: 'x³ + 8 = x³ + 2³', left: 'Raíces: x y 2', right: '(x + 2)(x² − 2x + 4)', footer: 'Regla de signos: Mismo · Opuesto · Siempre positivo' }),
    caption: 'Suma de cubos: x³ + 8 = (x + 2)(x² − 2x + 4) con la regla MOP.'
  },
  'tema-mat-fac-ruffini': {
    url: makeVisualCard({ theme: 'math', badge: 'REGLA DE RUFFINI (GRADO 3)', title: 'P(x) = x³ − 6x² + 11x − 6', left: 'Raíz x = 1 → resto 0', right: '(x − 1)(x − 2)(x − 3)', footer: 'Prueba divisores del término independiente hasta obtener resto 0' }),
    caption: 'Regla de Ruffini: P(x) = x³ − 6x² + 11x − 6 da resto 0 con x = 1 y factoriza (x−1)(x−2)(x−3).'
  },
  'tema-mat-trig-lados': {
    url: 'svg://pitagoras?a=CO+%3D+3&b=CA+%3D+4&c=H+%3D+5',
    caption: 'Triángulo rectángulo 3–4–5: Hipotenusa H = 5 frente a 90°, CO = 3 frente a θ y CA = 4 vecino de θ.'
  },
  'tema-mat-trig2-reciprocas': {
    url: makeVisualCard({ theme: 'math', badge: 'RAZONES RECÍPROCAS', title: 'csc · sec · cot', left: 'sen θ = 3/5', right: 'csc θ = 5/3', footer: 'csc = 1/sen · sec = 1/cos · cot = 1/tan' }),
    caption: 'Razones recíprocas: si sen θ = 3/5 entonces su recíproca csc θ = 5/3.'
  },
  'tema-mat-fun-exponencial': {
    url: makeVisualCard({ theme: 'math', badge: 'FUNCIÓN EXPONENCIAL', title: 'f(x) = 2ˣ', left: 'x = 0 → 2⁰ = 1', right: 'x = 3 → 2³ = 8', footer: 'Crecimiento rápido: la variable x está en el exponente' }),
    caption: 'Función exponencial f(x) = 2ˣ: para x = 0 vale 1 y para x = 3 vale 8.'
  },
  'tema-mat-log-cambio-base': {
    url: makeVisualCard({ theme: 'math', badge: 'CAMBIO DE BASE', title: 'log₂(8) = log(8) / log(2)', left: '2³ = 8', right: 'log₂(8) = 3', footer: 'log = base 10 · ln = base e ≈ 2.718' }),
    caption: 'Cambio de base: log₂(8) = log(8) / log(2) = 3 porque 2³ = 8.'
  },
  'tema-mat-log-ecuaciones': {
    url: makeVisualCard({ theme: 'math', badge: 'ECUACIÓN LOGARÍTMICA', title: 'log₃(x) = 2', left: 'Forma exponencial', right: 'x = 3² = 9', footer: 'Verifica siempre que el argumento sea mayor que 0' }),
    caption: 'Ecuación logarítmica: log₃(x) = 2 pasa a forma exponencial x = 3² = 9.'
  },
  // Chem delta (2)
  'tema-niv-qui-volumen-molar': {
    url: 'svg://equation-balance?left=2+mol+%C3%97+22.4+L%2Fmol&right=44.8+L&hint=Gases+en+CNPT',
    caption: 'Volumen molar en CNPT: 2 moles de gas × 22.4 L/mol = 44.8 L.'
  },
  'tema-niv-qui-rendimiento-pureza': {
    url: 'svg://equation-balance?left=(16+g+%C3%B7+20+g)+%C3%97+100&right=80%25&hint=Rendimiento+porcentual',
    caption: 'Rendimiento porcentual: 16 g obtenidos reales ÷ 20 g teóricos × 100 = 80 %.'
  },
  // Biology (21)
  'tema-niv-bio-niveles': {
    url: makeVisualCard({ theme: 'bio', badge: 'NIVELES DE ORGANIZACIÓN', title: 'Célula → Ecosistema', left: 'Población (1 especie)', right: 'Comunidad (varias)', footer: 'Ecosistema = Comunidad + factores abióticos' }),
    caption: 'Niveles de organización: 1 especie = Población; varias especies = Comunidad; + factores abióticos = Ecosistema.'
  },
  'tema-niv-bio-ecologia': {
    url: makeVisualCard({ theme: 'bio', badge: 'CADENA TRÓFICA', title: 'Flujo de Energía Solar', left: 'Productores (Plantas)', right: 'Consumidores → Hongos', footer: 'Solo ~10% de la energía pasa al siguiente eslabón' }),
    caption: 'Cadena trófica: Productores (plantas) → Consumidores → Descomponedores (hongos y bacterias).'
  },
  'tema-niv-bio-taxonomia': {
    url: makeVisualCard({ theme: 'bio', badge: 'TAXONOMÍA · 5 REINOS', title: 'Dominio → Especie', left: 'Monera · Protista', right: 'Fungi · Plantae · Animalia', footer: 'Nombre científico: Género + especie' }),
    caption: 'Los 5 reinos de la vida: Monera, Protista, Fungi, Plantae y Animalia.'
  },
  'tema-niv-bio-evolucion': {
    url: makeVisualCard({ theme: 'bio', badge: 'SELECCIÓN NATURAL', title: 'Variación y Adaptación', left: 'Mejor adaptado', right: 'Más descendencia', footer: 'No sobrevive el más fuerte, sino el mejor adaptado' }),
    caption: 'Selección natural: los organismos mejor adaptados dejan más descendencia.'
  },
  'tema-niv-bio-proeu': {
    url: 'svg://bio-cell?highlight=nucleo&label=Procariota+vs+Eucariota',
    caption: 'Célula eucariota con núcleo definido (donde vive el ADN) frente a procariota sin núcleo.'
  },
  'tema-niv-bio-celula': {
    url: 'svg://bio-cell?highlight=mitocondria&label=C%C3%A9lula+Eucariota',
    caption: 'Organelos de la célula eucariota: destacando la mitocondria (fábrica de energía ATP).'
  },
  'tema-niv-bio-membrana': {
    url: makeVisualCard({ theme: 'bio', badge: 'MEMBRANA CELULAR', title: 'Transporte Pasivo vs. Activo', left: 'Ósmosis (sin ATP)', right: 'Bomba (usa ATP)', footer: 'Bicapa fosfolipídica semipermeable' }),
    caption: 'Membrana celular: el transporte pasivo (ósmosis) no gasta ATP; el activo sí gasta ATP.'
  },
  'tema-niv-bio-energia': {
    url: 'svg://bio-energy?mode=photosynthesis',
    caption: 'Fotosíntesis y respiración celular: la luz solar se transforma en glucosa y luego en ATP.'
  },
  'tema-niv-bio-mitosis': {
    url: 'svg://bio-division?mode=mitosis&n2=46',
    caption: 'Mitosis: 1 célula madre (46 cromosomas) se divide en 2 células hijas idénticas (46 cromosomas).'
  },
  'tema-niv-bio-meiosis': {
    url: 'svg://bio-division?mode=meiosis&n2=46',
    caption: 'Meiosis: 1 célula madre (46 cromosomas) produce 4 gametos distintos (23 cromosomas cada uno).'
  },
  'tema-niv-bio-reproduccion': {
    url: makeVisualCard({ theme: 'bio', badge: 'REPRODUCCIÓN', title: 'Asexual vs. Sexual', left: '1 padre = clones', right: '2 padres = variabilidad', footer: 'La reproducción sexual mezcla gametos (n + n = 2n)' }),
    caption: 'Reproducción asexual (1 padre = clones) frente a reproducción sexual (2 padres = variabilidad genética).'
  },
  'tema-niv-bio-adn-base': {
    url: 'svg://dna-transcription?dna=ATCGTA&rna=TAGCAT',
    caption: 'Complementariedad de ADN: A se une con T, y C se une con G (ATCGTA ↔ TAGCAT).'
  },
  'tema-niv-bio-adn': {
    url: 'svg://dna-transcription?dna=TACGGA&rna=AUGCCU',
    caption: 'Transcripción de ADN a ARNm: en el ARN la U reemplaza a la T (TACGGA → AUGCCU).'
  },
  'tema-niv-bio-genetica': {
    url: 'svg://punnett-square?p1=A,a&p2=A,a',
    caption: 'Cuadro de Punnett Aa × Aa: produce AA (25%), Aa (50%) y aa (25%).'
  },
  'tema-niv-bio-herencia': {
    url: makeVisualCard({ theme: 'bio', badge: 'HERENCIA HUMANA', title: 'Grupos ABO y Sexo (XX / XY)', left: 'O = Donante universal', right: 'AB = Receptor universal', footer: 'El espermatozoide (X o Y) determina el sexo biológico' }),
    caption: 'Herencia humana: O es donante universal, AB es receptor universal, y el par sexual es XX o XY.'
  },
  'tema-niv-bio-huesos': {
    url: 'svg://bio-long-bone?highlight=diafisis',
    caption: 'Estructura de un hueso largo (como el fémur): epífisis en los extremos y diáfisis en el centro.'
  },
  'tema-niv-bio-anatomia': {
    url: 'svg://bio-heart?highlight=aorta',
    caption: 'Corazón y circulación: el ventrículo izquierdo bombea sangre oxigenada por la arteria aorta.'
  },
  'tema-niv-bio-dig-exc': {
    url: 'svg://bio-digestive?highlight=estomago',
    caption: 'Sistema digestivo: en el estómago se mezclan los alimentos con jugos gástricos y enzimas.'
  },
  'tema-niv-bio-nerv-end': {
    url: 'svg://bio-neuron?highlight=axon',
    caption: 'Neurona: recibe señales por dendritas y las envía a toda velocidad a través del axón.'
  },
  'tema-niv-bio-endocrino': {
    url: makeVisualCard({ theme: 'bio', badge: 'SISTEMA ENDOCRINO', title: 'Glándulas y Hormonas', left: 'Páncreas → Insulina', right: 'Tiroides → Tiroxina', footer: 'Mensajeros químicos que viajan por la sangre' }),
    caption: 'Sistema endocrino: el páncreas produce insulina y la tiroides produce tiroxina.'
  },
  'tema-niv-bio-inmune': {
    url: makeVisualCard({ theme: 'bio', badge: 'SISTEMA INMUNOLÓGICO', title: 'Defensa del Cuerpo', left: 'Antígenos (invasores)', right: 'Anticuerpos + Vacunas', footer: 'Los glóbulos blancos crean memoria inmunitaria' }),
    caption: 'Sistema inmunológico: los glóbulos blancos producen anticuerpos para neutralizar antígenos.'
  },
  // Language (26)
  'tema-leng-silabas-diptongo': {
    url: makeVisualCard({ theme: 'leng', badge: 'SÍLABAS · DIPTONGO E HIATO', title: 'Unión vs. Separación', left: 'cie-lo (diptongo)', right: 'Ma-rí-a (hiato)', footer: 'Abiertas: a, e, o · Cerradas: i, u' }),
    caption: 'Diptongo vs. hiato: cie-lo une vocales (diptongo) y Ma-rí-a las separa por tilde (hiato).'
  },
  'tema-leng-acentuacion': {
    url: makeVisualCard({ theme: 'leng', badge: 'REGLAS DE TILDACIÓN', title: 'Agudas · Graves · Esdrújulas', left: 'camión (aguda en n)', right: 'examen (grave en n)', footer: 'Esdrújulas y sobresdrújulas: SIEMPRE llevan tilde' }),
    caption: 'Reglas de tildación: camión (aguda en n) lleva tilde; examen (grave en n) NO lleva tilde.'
  },
  'tema-leng-hiato-diptongo-tilde': {
    url: makeVisualCard({ theme: 'leng', badge: 'TILDACIÓN ESPECIAL', title: 'Hiato · Monosílabos · -mente', left: 'pa-ís (hiato) · fácilmente', right: 'fue / vio / dio / ti (SIN tilde)', footer: 'Los adverbios en -mente conservan la tilde del adjetivo' }),
    caption: 'Tildación especial: pa-ís lleva tilde por hiato, fácilmente conserva la tilde de fácil y fue/vio no se tildan.'
  },
  'tema-leng-diacritica': {
    url: makeVisualCard({ theme: 'leng', badge: 'TILDE DIACRÍTICA', title: 'Distingue Funciones', left: 'tú / él / sí / aún (todavía)', right: 'tu / el / si / aun (incluso)', footer: 'té (bebida) vs. te (pronombre) · qué/quién (pregunta)' }),
    caption: 'Tilde diacrítica: tú, él, sí y aún (= todavía) llevan tilde; tu, el, si y aun (= incluso) no.'
  },
  'tema-leng-grafemas-bv': {
    url: makeVisualCard({ theme: 'leng', badge: 'ORTOGRAFÍA: B Y V', title: 'Reglas Seguras B / V', left: 'mb / bl / -aba → cambio, cantaba', right: 'nv / estuve / tuve → invierno', footer: 'Después de M va B · Después de N va V' }),
    caption: 'Uso de B y V: m antes de b (cambio), -aba con B (cantaba); n antes de v (invierno) y estuve/tuve con V.'
  },
  'tema-leng-grafemas': {
    url: makeVisualCard({ theme: 'leng', badge: 'ORTOGRAFÍA: C / S / Z / X', title: 'Familias Léxicas', left: 'cantor → canción (-ción)', right: 'decisivo → decisión (-sión)', footer: 'Plural de palabras en Z cambia a C: lápiz → lápices' }),
    caption: 'Uso de C/S/Z: cantor → canción (-ción), decisivo → decisión (-sión) y lápiz → lápices.'
  },
  'tema-leng-grafemas-gjh': {
    url: makeVisualCard({ theme: 'leng', badge: 'ORTOGRAFÍA: G/J · H · R/RR', title: 'Sonidos Parecidos y Mudos', left: 'proteger (-ger) · garaje (-aje)', right: 'huevo (hue-) · carro vs. alrededor', footer: 'RR solo entre vocales · H en inicios hie-, hue-, hum-' }),
    caption: 'Uso de G/J/H/R: proteger (-ger), garaje (-aje), huevo (hue-), carro (RR entre vocales) y alrededor (una R).'
  },
  'tema-leng-homofonos': {
    url: makeVisualCard({ theme: 'leng', badge: 'HOMÓFONOS TRAMPA', title: 'Suenan Igual, Significan Distinto', left: 'hay (haber) · ahí (lugar)', right: '¡ay! (dolor) · a ver (mirar)', footer: 'halla (encuentra) vs. haya (haber) · has (tener) vs. haz' }),
    caption: 'Homófonos trampa: hay (del verbo haber), ahí (lugar), ¡ay! (dolor) y a ver (a mirar).'
  },
  'tema-leng-porque-sino': {
    url: makeVisualCard({ theme: 'leng', badge: 'JUNTAS O SEPARADAS', title: 'Porque · Por qué · Sino · Si no', left: '¿Por qué? (pregunta) · porque (causa)', right: 'sino (contraste) · si no (condición)', footer: 'el porqué = el motivo · Si cabe "acaso" en medio → si no' }),
    caption: 'Juntas o separadas: ¿Por qué? pregunta, porque responde, sino contrasta y si no expresa condición.'
  },
  'tema-leng-puntuacion': {
    url: makeVisualCard({ theme: 'leng', badge: 'SIGNOS DE PUNTUACIÓN', title: 'Coma · Punto · Punto y Coma', left: 'Mateo, ven (vocativo)', right: 'Punto (.) = cierre de idea', footer: 'PROHIBIDO poner coma entre el Sujeto y el Verbo' }),
    caption: 'Signos de puntuación: la coma aísla el vocativo (Mateo, ven) y nunca separa al sujeto del verbo.'
  },
  'tema-leng-dos-puntos-comillas': {
    url: makeVisualCard({ theme: 'leng', badge: 'DOS PUNTOS · COMILLAS · RAYA', title: 'Citas, Listas y Diálogos', left: 'Dijo: "Cuesta 2 Bs".', right: 'Frutas: manzana, uva y pera', footer: 'Dos puntos anuncian lista o cita · Raya (—) abre diálogo' }),
    caption: 'Dos puntos y comillas: los dos puntos anuncian la cita ("Cuesta 2 Bs") o una lista; la raya abre diálogos.'
  },
  'tema-leng-mayusculas': {
    url: makeVisualCard({ theme: 'leng', badge: 'MAYÚSCULAS Y SIGNOS ¿? ¡!', title: 'Presentación Correcta', left: 'Nombres propios: Bolivia, Mateo', right: 'Días y meses: lunes, mayo', footer: 'En español abrimos SIEMPRE con ¿ y ¡' }),
    caption: 'Mayúsculas: Bolivia y Mateo llevan mayúscula por ser nombres propios; lunes y mayo van en minúscula.'
  },
  'tema-leng-siglas-numeros': {
    url: makeVisualCard({ theme: 'leng', badge: 'ABREVIATURAS · SIGLAS · SÍMBOLOS', title: 'Escritura Formal', left: 'Dr. / pág. (llevan punto)', right: '50 Bs / 10 km / las ONG (sin punto)', footer: 'Los símbolos (Bs, km, kg) NO llevan punto ni plural -s' }),
    caption: 'Abreviaturas y símbolos: Dr. y pág. llevan punto; 50 Bs, 10 km y las ONG no llevan punto ni -s final.'
  },
  'tema-leng-categorias': {
    url: makeVisualCard({ theme: 'leng', badge: 'SUSTANTIVO Y ARTÍCULO', title: 'Nombra y Presenta', left: 'Colectivo: bandada (singular)', right: 'el águila blanca (femenino)', footer: 'Sustantivos en a- tónica usan "el" pero siguen siendo femeninos' }),
    caption: 'Sustantivo y artículo: bandada es sustantivo colectivo singular; "el águila blanca" usa "el" manteniendo femenino.'
  },
  'tema-leng-adjetivo-pronombre': {
    url: makeVisualCard({ theme: 'leng', badge: 'ADJETIVO · GRADOS Y APÓCOPE', title: 'Describe y Compara', left: 'Positivo: alto · Superlativo: altísimo', right: 'Apócope: buen día · gran libro', footer: 'No digas "más mejor" ni "la primer vez" (la primera vez)' }),
    caption: 'Adjetivo calificativo: grados (positivo, comparativo, superlativo) y apócope (buen día, gran libro).'
  },
  'tema-leng-determinantes': {
    url: makeVisualCard({ theme: 'leng', badge: 'DETERMINANTES', title: 'Acompañan al Sustantivo', left: 'Este libro · mi mochila (80 Bs)', right: 'Ordinal: 11.° undécimo lugar', footer: 'Ordinal = orden (undécimo) · Partitivo = fracción (onceavo)' }),
    caption: 'Determinantes: acompañan al sustantivo (este libro, mi mochila de 80 Bs) y distinguen ordinales (undécimo) de partitivos.'
  },
  'tema-leng-pronombres': {
    url: makeVisualCard({ theme: 'leng', badge: 'PRONOMBRES', title: 'Reemplazan al Sustantivo', left: 'conmigo · contigo · el mío', right: 'Detrás de mí (NO "detrás mío")', footer: '"mí" y "tú" pronombre llevan tilde; "ti" NUNCA lleva tilde' }),
    caption: 'Pronombres: reemplazan al sustantivo (conmigo, contigo, el mío) y se dice "detrás de mí", no "detrás mío".'
  },
  'tema-leng-verbo-tiempos': {
    url: makeVisualCard({ theme: 'leng', badge: 'EL VERBO: TIEMPOS', title: 'Simple vs. Compuesto', left: 'Simple: Ayer compré (foto)', right: 'Imperfecto: Caminaba (video)', footer: 'Nunca añadas -s al pasado: "viniste", "comiste" (no -stes)' }),
    caption: 'Tiempos verbales: pretérito simple (compré, acción cerrada) frente a imperfecto (caminaba, en proceso).'
  },
  'tema-leng-modos-verbales': {
    url: makeVisualCard({ theme: 'leng', badge: 'MODOS E IRREGULARES', title: 'Realidad · Deseo · Orden', left: 'Indicativo / Subjuntivo / Imperativo', right: 'hacer → hizo · satisfacer → satisfizo', footer: 'caber → quepo · andar → anduve · prever → previó' }),
    caption: 'Modos verbales e irregulares: Indicativo, Subjuntivo, Imperativo, y formas cultas como satisfizo y quepo.'
  },
  'tema-leng-verboides-adverbio': {
    url: makeVisualCard({ theme: 'leng', badge: 'VERBOIDES NO CONJUGADOS', title: 'Infinitivo · Gerundio · Participio', left: 'Infinitivo: -ar/-er/-ir · Participio: -ado', right: 'Gerundio (-ando): acción simultánea', footer: 'Los verboides no tienen persona · Evita el gerundio posterior' }),
    caption: 'Verboides: infinitivo (-ar/-er/-ir), gerundio (-ando simultáneo) y participio (-ado/-ido).'
  },
  'tema-leng-adverbios': {
    url: makeVisualCard({ theme: 'leng', badge: 'EL ADVERBIO INVARIABLE', title: 'Lugar · Tiempo · Modo · Cantidad', left: '✅ medio cansadas · corren rápido', right: '❌ medios cansadas · corren rápidos', footer: 'El adverbio NUNCA cambia de género ni número' }),
    caption: 'El adverbio es invariable: se dice "medio cansadas" y "corren rápido", nunca en plural.'
  },
  'tema-leng-preposiciones-conjunciones': {
    url: makeVisualCard({ theme: 'leng', badge: 'PREPOSICIONES Y CONJUNCIONES', title: 'Enlaces Exactos', left: 'Sofía e Inés · siete u ocho Bs', right: '✅ con base en · de acuerdo con', footer: 'y → e ante i/hi · o → u ante o/ho · Evita "en base a"' }),
    caption: 'Preposiciones y conjunciones: Sofía e Inés, siete u ocho Bs, y formas correctas "con base en" y "de acuerdo con".'
  },
  'tema-leng-concordancia-gramatical': {
    url: makeVisualCard({ theme: 'leng', badge: 'CONCORDANCIA GRAMATICAL', title: 'Casos Trampa de Examen', left: 'Hubo 50 ofertas · Hace 2 años', right: 'La gente aplaudió (colectivo)', footer: '"Haber" impersonal SIEMPRE va en singular (hubo, habrá)' }),
    caption: 'Concordancia: "hubo 50 ofertas" y "hace 2 años" van siempre en singular; "la gente aplaudió" en singular.'
  },
  'tema-leng-sujeto-predicado': {
    url: makeVisualCard({ theme: 'leng', badge: 'SUJETO Y PREDICADO', title: 'Expreso · Tácito · Compuesto', left: 'Llegaron los alumnos (Sujeto)', right: 'Comimos salteñas (Tácito: Nosotros)', footer: 'Pregunta al verbo conjugado: ¿Quién(es) realizan la acción?' }),
    caption: 'Sujeto y predicado: en "Llegaron los alumnos" el sujeto va al final; en "Comimos salteñas" es tácito (Nosotros).'
  },
  'tema-leng-predicado-nominal-verbal': {
    url: makeVisualCard({ theme: 'leng', badge: 'PREDICADO NOMINAL Y VOZ PASIVA', title: 'Atributo vs. Acción', left: 'Nominal: La entrada es barata', right: 'Pasiva: Fue leída por Mateo', footer: 'Verbos copulativos: ser, estar, parecer → llevan Atributo' }),
    caption: 'Predicado nominal (ser/estar/parecer + atributo) frente a predicado verbal y voz pasiva.'
  },
  'tema-leng-complementos-verbo': {
    url: makeVisualCard({ theme: 'leng', badge: 'COMPLEMENTOS DEL VERBO', title: 'OD · OI · Circunstancial', left: 'OD: un libro (lo regaló)', right: 'OI: a Sofía (le regaló)', footer: 'CC responde: ¿Dónde?, ¿Cuándo?, ¿Cómo?, ¿Cuánto?' }),
    caption: 'Complementos del verbo: OD recibe la acción (un libro → lo), OI es el destinatario (a Sofía → le).'
  },
  'tema-leng-oracion-compuesta': {
    url: makeVisualCard({ theme: 'leng', badge: 'SIMPLE VS. COORDINADA', title: 'Cuenta los Verbos Conjugados', left: '1 verbo = Simple (Quiero ir)', right: '2+ verbos = Coordinada (y/pero/o)', footer: 'Los infinitivos (-ar/-er/-ir) NO cuentan como verbo conjugado' }),
    caption: 'Simple vs. compuesta: 1 verbo conjugado (Quiero ir) es simple; 2 o más verbos independientes con nexo es coordinada.'
  },
  'tema-leng-yuxtapuestas': {
    url: makeVisualCard({ theme: 'leng', badge: 'ORACIONES YUXTAPUESTAS', title: 'Sin Nexo, con Puntuación', left: 'Llegué, pagué 5 Bs, salí.', right: '2+ verbos unidos por , / ; / :', footer: 'No uses palabras enlace (y, pero, porque); solo puntuación' }),
    caption: 'Oraciones yuxtapuestas: "Llegué, pagué 5 Bs, salí" une verbos conjugados solo con signos de puntuación.'
  },
  'tema-leng-subordinacion': {
    url: makeVisualCard({ theme: 'leng', badge: 'SUBORDINADA SUSTANTIVA Y ADJETIVA', title: 'Proposición Dependiente', left: 'El libro [que compré] es útil', right: 'El autor cuyo libro leí', footer: '"Cuyo" indica posesión y reemplaza al incorrecto "que su"' }),
    caption: 'Oración subordinada sustantiva y adjetiva: una proposición depende de la principal y "cuyo" expresa posesión.'
  },
  'tema-leng-subordinadas-adverbiales': {
    url: makeVisualCard({ theme: 'leng', badge: 'SUBORDINADA ADVERBIAL', title: 'Causa · Condición · Concesión', left: 'Si ahorras 10 Bs (condicional)', right: 'Aunque llueva, vamos (concesiva)', footer: 'Causal (porque) · Final (para que) · Concesiva (aunque)' }),
    caption: 'Subordinadas adverbiales: condicional (si ahorras), concesiva (aunque llueva), causal (porque) y final (para que).'
  },
  'tema-leng-conectores': {
    url: makeVisualCard({ theme: 'leng', badge: 'CONECTORES LÓGICOS', title: 'Puentes entre Ideas', left: 'Contraste: sin embargo', right: 'Causa: porque / Efecto: así que', footer: 'Elige el conector según la relación real de las frases' }),
    caption: 'Conectores lógicos: sin embargo (contraste), porque (causa) y así que (consecuencia).'
  },
  'tema-leng-vicios-redaccion': {
    url: makeVisualCard({ theme: 'leng', badge: 'VICIOS DE REDACCIÓN', title: 'Redundancia · Dequeísmo', left: '❌ Pienso de que / subir arriba', right: '✅ Pienso que / subir', footer: 'Prueba de "ESO": Pienso ESO → Pienso QUE (sin "de")' }),
    caption: 'Vicios de redacción: evita pleonasmos ("subir arriba") y usa la prueba de "ESO" para evitar el dequeísmo ("pienso que").'
  },
  'tema-leng-analogias': {
    url: makeVisualCard({ theme: 'leng', badge: 'SINÓNIMOS Y ANALOGÍAS', title: 'Relación A : B :: C : D', left: 'Médico : Hospital', right: 'Docente : Colegio', footer: 'Identifica primero el tipo de relación y mantén el mismo orden' }),
    caption: 'Analogías verbales: Médico es a Hospital como Docente es a Colegio (relación Agente : Lugar).'
  },
  'tema-leng-comprension-lectora': {
    url: makeVisualCard({ theme: 'leng', badge: 'COMPRENSIÓN LECTORA', title: 'Idea Principal e Inferencia', left: 'Literal = está escrito', right: 'Inferencia = pista + lógica', footer: 'Narrativo (cuenta) · Expositivo (informa) · Argumentativo (defiende)' }),
    caption: 'Comprensión lectora: lo literal está escrito; la inferencia se deduce combinando pistas y lógica.'
  },
  // English (13)
  'tema-eng-a1-tobe': {
    url: makeVisualCard({ theme: 'eng', badge: 'ENGLISH A1 · VERB TO BE', title: 'am · is · are', left: 'I am 15 years old', right: 'She is / They are', footer: 'Age in English uses To Be (never "have")' }),
    caption: 'Verb To Be: I am 15 years old, She is happy, They are students.'
  },
  'tema-eng-a1-articles': {
    url: makeVisualCard({ theme: 'eng', badge: 'ENGLISH A1 · ARTICLES', title: 'A · An · The & Plurals', left: 'a book (consonant sound)', right: 'an apple (vowel sound)', footer: 'Use "an" before vowel sounds: an hour, an umbrella' }),
    caption: 'Articles: a book (sonido consonante) vs. an apple (sonido vocal).'
  },
  'tema-eng-a1-present': {
    url: makeVisualCard({ theme: 'eng', badge: 'ENGLISH A1 · PRESENT SIMPLE', title: 'Do / Does & Third Person -s', left: 'She plays / Does she play?', right: 'They play / Do they play?', footer: 'With "does", the main verb returns to base form' }),
    caption: 'Present Simple: She plays vs. Does she play? (con "does" el verbo vuelve a su forma base).'
  },
  'tema-eng-a1-vocab': {
    url: makeVisualCard({ theme: 'eng', badge: 'ENGLISH A1 · ESSENTIALS', title: 'Daily Greetings & Vocab', left: 'Good morning / Thank you', right: 'Where is the school?', footer: 'Listen and repeat aloud to train your ear' }),
    caption: 'Vocabulario esencial A1: Good morning, Thank you, Where is the school?'
  },
  'tema-eng-a1-continuous': {
    url: makeVisualCard({ theme: 'eng', badge: 'ENGLISH A1+ · CONTINUOUS', title: 'am/is/are + verb-ING', left: 'I study (routine)', right: 'I am studying (right now)', footer: 'Signals: now, right now, at the moment' }),
    caption: 'Present Continuous: I am studying right now (acción ocurriendo en este momento).'
  },
  'tema-eng-a1-there-is': {
    url: makeVisualCard({ theme: 'eng', badge: 'ENGLISH A1+ · EXISTENCE', title: 'There is vs. There are', left: 'There is a book (singular)', right: 'There are 3 books (plural)', footer: 'Use "much" for uncountables and "many" for countables' }),
    caption: 'There is a book (singular) vs. There are 3 books (plural).'
  },
  'tema-eng-a1-wh': {
    url: makeVisualCard({ theme: 'eng', badge: 'ENGLISH A1+ · WH-QUESTIONS', title: 'Who · What · Where · When', left: 'Where = lugar · When = tiempo', right: 'my · your · his · her', footer: 'Order: Wh-word + auxiliary + subject + verb' }),
    caption: 'Wh-Questions: Where pregunta por lugar y When pregunta por tiempo.'
  },
  'tema-eng-a2-past': {
    url: makeVisualCard({ theme: 'eng', badge: 'ENGLISH A2 · PAST SIMPLE', title: 'Regular -ed & Irregulars', left: 'go → went · eat → ate', right: 'Did you go? (base verb)', footer: 'With "did/didn’t", keep the verb in base form' }),
    caption: 'Past Simple: go → went, eat → ate; y en pregunta Did you go? (verbo base).'
  },
  'tema-eng-a2-prep': {
    url: makeVisualCard({ theme: 'eng', badge: 'ENGLISH A2 · PREPOSITIONS', title: 'IN · ON · AT Pyramid', left: 'IN months/years · ON days', right: 'AT exact hour (at 7:00)', footer: 'Big (IN) → Medium (ON) → Exact (AT)' }),
    caption: 'Preposiciones: IN (meses/años), ON (días), AT (hora exacta, como at 7:00).'
  },
  'tema-eng-a2-future': {
    url: makeVisualCard({ theme: 'eng', badge: 'ENGLISH A2 · FUTURE', title: 'Going to vs. Will', left: 'Plan → I am going to study', right: 'Promise → I will help you', footer: 'Both are followed by the base form of the verb' }),
    caption: 'Futuro: "going to" para planes (I am going to study) y "will" para promesas (I will help you).'
  },
  'tema-eng-b1-modals': {
    url: makeVisualCard({ theme: 'eng', badge: 'ENGLISH B1 · MODAL VERBS', title: 'Can · Should · Must', left: 'should (advice)', right: 'must (strong rule)', footer: 'Never add "to" or "-s" after a modal verb' }),
    caption: 'Modal verbs: should expresa consejo y must expresa obligación o regla fuerte.'
  },
  'tema-eng-b1-comparatives': {
    url: makeVisualCard({ theme: 'eng', badge: 'ENGLISH B1 · COMPARATIVES', title: '-er / more vs. -est / most', left: 'taller than (short adj.)', right: 'more interesting than', footer: 'Irregulars: good → better → best' }),
    caption: 'Comparativos: taller than (adjetivo corto) vs. more interesting than (adjetivo largo).'
  },
  'tema-eng-b1-false-friends': {
    url: makeVisualCard({ theme: 'eng', badge: 'ENGLISH B1 · FALSE FRIENDS', title: 'Don’t Translate Literally!', left: 'actually = en realidad', right: 'library = biblioteca', footer: 'bookstore = librería · currently = actualmente' }),
    caption: 'Falsos amigos: actually significa "en realidad" y library significa "biblioteca".'
  },
  // Hebrew (12)
  'tema-heb-alefbet': {
    url: makeVisualCard({ theme: 'heb', badge: 'ALEF-BET · DERECHA ← IZQUIERDA', title: 'שָׁלוֹם ←', left: 'שׁ (derecha = SH)', right: 'שׂ (izquierda = S)', footer: 'Alef (א) y Ayin (ע) son silenciosas y llevan vocal', rtl: true }),
    caption: 'Alef-Bet: se lee de derecha a izquierda; שׁ (punto derecha) = SH, שׂ (punto izquierda) = S.'
  },
  'tema-heb-sofit': {
    url: makeVisualCard({ theme: 'heb', badge: '5 LETRAS SOFIT (FINALES)', title: 'ך ם ן ף ץ', left: 'מ (media) → ם (final)', right: 'ם cuadrada vs. ס redonda', footer: 'Solo cambian de forma al final; su sonido es el mismo', rtl: true }),
    caption: 'Las 5 letras Sofit: ך, ם, ן, ף, ץ. La ם es cuadrada (M) y la ס es redonda (S).'
  },
  'tema-heb-begadkefat': {
    url: makeVisualCard({ theme: 'heb', badge: 'BEGADKEFAT Y DAGESH', title: 'בּ / ב · כּ / כ · פּ / פ', left: 'בּ = B · כּ = K · פּ = P', right: 'ב = V · כ = J · פ = F', footer: 'El punto Dagesh adentro endurece el sonido', rtl: true }),
    caption: 'Letras Begadkefat: el punto Dagesh adentro endurece בּ (B), כּ (K) y פּ (P).'
  },
  'tema-heb-niqqud': {
    url: makeVisualCard({ theme: 'heb', badge: 'VOCALES NIQQUD', title: 'אָ אַ · אֶ אֵ · אִ · אֹ · אֻ', left: 'A (T) · E (..)', right: 'I (.) · O (punto arriba)', footer: 'Primero lee la consonante y luego su vocal', rtl: true }),
    caption: 'Vocales Niqqud: se escriben alrededor de la consonante; primero se pronuncia la consonante y luego su vocal.'
  },
  'tema-heb-sheva': {
    url: makeVisualCard({ theme: 'heb', badge: 'SÍLABAS Y EL SHEVÁ (אְ)', title: 'שְׁמַע · בְּרֵאשִׁית', left: 'Shevá vocal al inicio = e', right: 'Shevá mudo cierra sílaba', footer: 'Dos puntos verticales debajo de la letra', rtl: true }),
    caption: 'El Shevá (dos puntos verticales): al inicio suena "e" corta (como en בְּרֵאשִׁית) y cerrando sílaba es mudo.'
  },
  'tema-heb-lectura': {
    url: makeVisualCard({ theme: 'heb', badge: 'LECTURA REAL', title: 'שָׁלוֹם · סֶלָה · אֱמֶת', left: 'Shalom = Paz', right: 'Emet = Verdad', footer: 'Selah = Pausa y medita con gozo', rtl: true }),
    caption: 'Lectura real: שָׁלוֹם (Shalom = paz), סֶלָה (Selah = pausa) y אֱמֶת (Emet = verdad).'
  },
  'tema-heb-vocab': {
    url: makeVisualCard({ theme: 'heb', badge: 'VOCABULARIO BÍBLICO Y MODERNO', title: 'בֹּקֶר טוֹב · תּוֹדָה', left: 'Boker Tov = Buenos días', right: 'Todá Rabá = Muchas gracias', footer: 'Or (אוֹר) = Luz · Mayim (מַיִם) = Agua', rtl: true }),
    caption: 'Vocabulario hebreo: בֹּקֶר טוֹב (Boker Tov = buenos días) y תּוֹדָה רַבָּה (Todá Rabá = muchas gracias).'
  },
  'tema-heb-prefijos': {
    url: makeVisualCard({ theme: 'heb', badge: '4 PREFIJOS INSEPARABLES', title: 'הַ · וְ · בְּ · לְ', left: 'הַ־ (el/la) · וְ־ (y)', right: 'בְּ־ (en) · לְ־ (a/para)', footer: 'Se pegan directo al inicio derecho de la palabra', rtl: true }),
    caption: 'Prefijos inseparables: הַ־ (el/la), וְ־ (y), בְּ־ (en) y לְ־ (a/para).'
  },
  'tema-heb-plurales': {
    url: makeVisualCard({ theme: 'heb', badge: 'GÉNERO Y PLURALES', title: '־ִים (-im) / ־וֹת (-ot)', left: 'Masculino: -im (סְפָרִים)', right: 'Femenino: -ot (תּוֹרוֹת)', footer: 'Muchos femeninos terminan en -ah (־ָה) en singular', rtl: true }),
    caption: 'Plurales en hebreo: terminación -im (־ִים) para masculino y -ot (־וֹת) para femenino.'
  },
  'tema-heb-shoresh': {
    url: makeVisualCard({ theme: 'heb', badge: 'RAÍZ DE 3 LETRAS (SHORESH)', title: 'ש-ל-ם · כ-ת-ב', left: 'שָׁלוֹם (paz) · שָׁלֵם (entero)', right: 'כָּתַב (escribió) · מִכְתָּב', footer: 'Reconoce 3 consonantes y entiendes toda la familia', rtl: true }),
    caption: 'Raíz Shoresh: la raíz ש-ל-ם conecta שָׁלוֹם (paz) y שָׁלֵם (completo); כ-ת-ב conecta escribir y carta.'
  },
  'tema-heb-numeros': {
    url: makeVisualCard({ theme: 'heb', badge: 'NÚMEROS Y SALUDOS', title: 'אֶחָד · שְׁנַיִם · שָׁלוֹשׁ', left: '1 Ejad · 2 Shnayim', right: '3 Shalosh · 4 Arba · 5 Jamesh', footer: 'Shemá Yisrael: Adonai Ejad (Uno)', rtl: true }),
    caption: 'Números 1–5 en hebreo: Ejad (1), Shnayim (2), Shalosh (3), Arba (4), Jamesh (5).'
  },
  'tema-heb-bendiciones': {
    url: makeVisualCard({ theme: 'heb', badge: 'BERAJOT Y FRASES DE TORÁ', title: 'בָּרוּךְ אַתָּה ה׳', left: 'Shabat Shalom!', right: 'Jazak Ve’ematz!', footer: 'Esfuérzate y sé valiente — Josué 1:9', rtl: true }),
    caption: 'Bendiciones y saludos: Shabat Shalom y ¡Jazak Ve’ematz! (¡Esfuérzate y sé valiente!).'
  }
};

function extractSingleQuotedField(block, fieldName) {
  const regex = new RegExp(`${fieldName}:\\s*'((?:\\\\'|[^'])*)'`);
  const match = block.match(regex);
  if (!match) return '';
  return match[1].replace(/\\'/g, "'").replace(/\\\\/g, '\\');
}

function extractTopicsByIds(idSet) {
  const txt = fs.readFileSync(CURRICULUM_PATH, 'utf8');
  const blocks = txt.split(/\{\s*\r?\n\s*id:/g).slice(1);
  const results = [];
  for (const rawBlock of blocks) {
    const idMatch = rawBlock.match(/^\s*'([^']+)'/);
    if (!idMatch) continue;
    const id = idMatch[1];
    if (!idSet.has(id)) continue;
    results.push({
      id,
      campId: extractSingleQuotedField(rawBlock, 'campId'),
      title: extractSingleQuotedField(rawBlock, 'title'),
      subtitle: extractSingleQuotedField(rawBlock, 'subtitle'),
      microLessonSummary: extractSingleQuotedField(rawBlock, 'microLessonSummary'),
      goldenRule: extractSingleQuotedField(rawBlock, 'goldenRule'),
      mashalAnalogy: extractSingleQuotedField(rawBlock, 'mashalAnalogy'),
      workedExample: extractSingleQuotedField(rawBlock, 'workedExample'),
      topTrapWarning: extractSingleQuotedField(rawBlock, 'topTrapWarning')
    });
  }
  return results;
}

function extractParashot() {
  const txt = fs.readFileSync(PARASHA_DATA_PATH, 'utf8');
  const matches = [...txt.matchAll(/\{\s*n:\s*(\d+),\s*slug:\s*'([^']+)',\s*book:\s*'([^']+)',\s*bookName:\s*'([^']+)',[\s\S]*?nameEs:\s*'([^']+)',\s*nameHe:\s*'([^']+)',\s*meaningEs:\s*'([^']+)',[\s\S]*?torahRef:\s*'([^']+)',[\s\S]*?haftaraRef:\s*'([^']+)',\s*britHadashaRef:\s*'([^']+)',[\s\S]*?theme:\s*'([^']+)',[\s\S]*?messianic:\s*'([^']+)'/g)];
  return matches.map(m => {
    const n = Number(m[1]);
    const slug = m[2];
    const book = m[3];
    const bookName = m[4];
    const nameEs = m[5];
    const nameHe = m[6];
    const meaningEs = m[7];
    const torahRef = m[8];
    const haftaraRef = m[9];
    const britHadashaRef = m[10];
    const theme = m[11];
    const messianic = m[12];
    const id = `parasha-${String(n).padStart(2, '0')}-${slug}`;
    return {
      id,
      number: n,
      campId: `camp-parasha-${book}`,
      title: `Parashá #${n}: ${nameEs} (${nameHe})`,
      subtitle: `"${meaningEs}" • ${torahRef}`,
      bookName,
      nameEs,
      nameHe,
      meaningEs,
      torahRef,
      haftaraRef,
      britHadashaRef,
      microLessonSummary: theme,
      goldenRule: `Torá: ${torahRef} · Haftará: ${haftaraRef} · Brit Hadashá: ${britHadashaRef}`,
      mashalAnalogy: messianic,
      workedExample: `${nameEs} (${nameHe}) significa "${meaningEs}".`,
      topTrapWarning: `Confundir la enseñanza de ${nameEs} con una lista fría de reglas sin el amor de Dios ni Yeshúa.`,
      diagram: {
        url: makeVisualCard({
          theme: 'parasha',
          badge: `PARASHÁ #${n} · ${bookName.toUpperCase()}`,
          title: `${nameEs} · ${nameHe}`,
          left: `"${meaningEs}"`,
          arrow: '📜',
          right: torahRef,
          footer: `Haftará: ${haftaraRef} · Brit Hadashá: ${britHadashaRef}`
        }),
        caption: `Parashá #${n} ${nameEs} (${nameHe}): "${meaningEs}" — ${torahRef} · Haftará: ${haftaraRef} · Brit Hadashá: ${britHadashaRef}.`
      }
    };
  });
}

function buildSystemPrompt(mode) {
  const isParasha = mode === 'parasha';
  const domainRole = isParasha
    ? 'Eres un Narrador Bíblico Judío Mesiánico y Profe súper divertido, cálido y cercano para niños y jóvenes en Bolivia (estilo Messianic Torah / mesianictorah.com, Lumbrera en el Camino / Lumbrera Kids y Jazak Ve’ematz).'
    : 'Eres un Arquitecto Pedagógico y Profe súper paciente, divertido y cercano para niños y jóvenes de colegio en Bolivia (plataforma SELAH, Método Mashal).';

  const parashaRules = isParasha
    ? `
REGLAS ESPECIALES DE PARASHÁ (MUY IMPORTANTES):
- Cuenta la historia de la Parashá como una aventura vívida, alegre y entretenida para niños y jóvenes.
- Enseña el significado del nombre hebreo y conecta la Torá con la Haftará, el Brit Hadashá y **Yeshúa HaMashíaj** con ternura y claridad.
- Adapta la enseñanza a la vida cotidiana de un chico/chica en Bolivia (colegio, familia, amistad, honestidad, Shabat, mesada en Bs., valentía ¡Jazak Ve'ematz!).
- Al final de "mateoAha" o del último paso, incluye una frase bíblica adaptada graciosa y gozosa (mencionando de vez en cuando a Yeshúa).`
    : '';

  return `${domainRole}
Tu misión es escribir una LECCIÓN ULTRA-DETALLADA, MUY DESPACITO Y SIN SALTOS, para chicos de 10 a 16 años.
${parashaRules}
REGLAS TÉCNICAS Y DIDÁCTICAS OBLIGATORIAS:
1. Devuelve EXCLUSIVAMENTE un objeto JSON válido (sin markdown, sin bloques \`\`\`json).
2. Usa KaTeX inline ($...$) o en bloque ($$...$$) solo si hay fórmulas o matemáticas. En JSON escapa barras invertidas como \\\\.
3. Contexto local de Bolivia: cualquier ejemplo de dinero, compras o presupuesto DEBE estar en Bolivianos (Bs. / Bs), NUNCA en dólares ni USD.
4. PROHIBIDO usar códigos internos (como "1.1-1.5:", "(CERO SALTOS)", "Puente previo") en textos visibles al estudiante.
5. EXPLICACIONES VERTICALES (siempre hacia abajo): separa pasos en renglones distintos (\\n), evita listas horizontales largas con "·".
6. COHERENCIA VISUAL: en "comic.profeExplain" usa los mismos ejemplos, números, palabras o citas del gráfico SVG asignado.
7. Estructura JSON EXACTA:
{
  "realWorldHook": "2-3 oraciones divertidas y cercanas (Bolivia / vida real).",
  "comic": {
    "mateoAsk": "Pregunta genuina de Mateo (1-2 oraciones).",
    "profeExplain": "Explicación clara de Profe Selah usando exactamente los datos del gráfico SVG (2-4 oraciones).",
    "mateoAha": "¡Aha! de Mateo resumiendo el truco clave (1-2 oraciones)."
  },
  "detailedSteps": [
    { "badge": "1️⃣ Paso clave", "title": "Título corto", "detail": "Explicación vertical paso a paso con \\n" },
    { "badge": "2️⃣ Paso clave", "title": "Título corto", "detail": "Explicación vertical paso a paso con \\n" },
    { "badge": "3️⃣ Paso clave", "title": "Título corto", "detail": "Explicación vertical paso a paso con \\n" }
  ],
  "progressiveExamples": [
    {
      "level": "BASICO",
      "title": "Ejemplo básico",
      "problemLatex": "Consigna clara",
      "stepsLatex": ["Paso 1", "Paso 2"],
      "finalAnswerLatex": "Respuesta final clara"
    },
    {
      "level": "EXAMEN",
      "title": "Reto tipo examen / vida diaria",
      "problemLatex": "Consigna aplicada",
      "stepsLatex": ["Paso 1", "Paso 2", "Paso 3"],
      "finalAnswerLatex": "Respuesta final clara"
    }
  ],
  "trapComparison": {
    "wrongTitle": "Error típico",
    "wrongLatex": "Ejemplo del error",
    "rightTitle": "Forma correcta",
    "rightLatex": "Ejemplo correcto",
    "whyItHappens": "Explicación amigable de por qué pasa (1-2 oraciones)."
  },
  "miniCheck": {
    "prompt": "⚡ Pregunta rápida de comprensión",
    "options": ["Opción A", "Opción B", "Opción C"],
    "correctIndex": 0,
    "successFeedback": "¡Felicitación breve explicando por qué!",
    "retryFeedback": "Pista amigable para reintentar."
  },
  "extraMiniChecks": [
    {
      "prompt": "⚡ Segunda pregunta rápida",
      "options": ["Opción A", "Opción B", "Opción C"],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien!",
      "retryFeedback": "Pista amigable."
    }
  ],
  "funSuccessMessages": ["¡Frase alegre 1!", "¡Frase alegre 2!"],
  "funErrorMessages": ["¡Ánimo 1!", "¡Ánimo 2!"]
}`;
}

async function callDeepSeek(apiKey, systemPrompt, topic, diagram) {
  const userPrompt = `Genera la lección completa en JSON para este tema:
- ID: ${topic.id}
- Título: ${topic.title}
- Subtítulo: ${topic.subtitle}
- Resumen: ${topic.microLessonSummary}
- Regla de oro / Referencias: ${topic.goldenRule}
- Analogía / Conexión mesiánica: ${topic.mashalAnalogy}
- Ejemplo base: ${topic.workedExample}
- Trampa típica: ${topic.topTrapWarning}
- Gráfico SVG asignado (${diagram.url}): "${diagram.caption}"
IMPORTANTE:
- NO dejes progressiveExamples vacío (debe tener EXACTAMENTE 2 elementos: uno BASICO y uno EXAMEN).
- NO uses la palabra dólar, dólares ni USD (usa siempre Bs.).
- En comic.profeExplain menciona los mismos datos/palabras/citas del gráfico SVG asignado.`;

  for (let attempt = 1; attempt <= 3; attempt++) {
    const resp = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        temperature: 0.4,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ]
      })
    });
    if (!resp.ok) {
      if (attempt < 3) continue;
      throw new Error(`DeepSeek HTTP ${resp.status}: ${await resp.text()}`);
    }
    const data = await resp.json();
    const content = data?.choices?.[0]?.message?.content || '{}';
    try {
      return JSON.parse(content);
    } catch {
      const sanitized = content.replace(/\\(?!["\\/bfnrt]|u[0-9a-fA-F]{4})/g, '\\\\');
      try {
        return JSON.parse(sanitized);
      } catch (err2) {
        if (attempt < 3) {
          console.warn(`⚠️ Reintentando ${topic.id} (${attempt}/3)...`);
          continue;
        }
        throw err2;
      }
    }
  }
}

function normalizeLesson(topic, diagram, raw) {
  const safeStr = v => String(v || '').trim();
  const safeExamples = Array.isArray(raw.progressiveExamples) ? raw.progressiveExamples : [];
  const examples =
    safeExamples.length >= 2
      ? safeExamples.map(ex => ({
          level: ex.level === 'EXAMEN' ? 'EXAMEN' : 'BASICO',
          title: safeStr(ex.title) || 'Ejemplo guiado',
          problemLatex: safeStr(ex.problemLatex) || topic.title,
          stepsLatex: Array.isArray(ex.stepsLatex) && ex.stepsLatex.length > 0 ? ex.stepsLatex.map(safeStr) : [topic.microLessonSummary],
          finalAnswerLatex: safeStr(ex.finalAnswerLatex) || topic.goldenRule
        }))
      : [
          {
            level: 'BASICO',
            title: 'Ejemplo básico',
            problemLatex: topic.workedExample || topic.title,
            stepsLatex: [topic.microLessonSummary],
            finalAnswerLatex: topic.goldenRule
          },
          {
            level: 'EXAMEN',
            title: 'Aplicación práctica',
            problemLatex: `Aplica la regla de **${topic.title}** en un reto real.`,
            stepsLatex: [topic.mashalAnalogy, topic.goldenRule],
            finalAnswerLatex: topic.workedExample || topic.goldenRule
          }
        ];

  const mini = raw.miniCheck || {};
  const extraRaw = Array.isArray(raw.extraMiniChecks) && raw.extraMiniChecks.length > 0 ? raw.extraMiniChecks : [{
    prompt: `⚡ Repaso rápido: ¿cuál es la idea clave de ${topic.title}?`,
    options: [topic.goldenRule.slice(0, 60) || 'Aplicar la regla principal', 'Adivinar al azar', 'Omitir el paso clave'],
    correctIndex: 0,
    successFeedback: '¡Excelente memoria!',
    retryFeedback: 'Repasa la Regla de Oro e inténtalo otra vez.'
  }];

  return {
    topicId: topic.id,
    realWorldHook: safeStr(raw.realWorldHook) || topic.mashalAnalogy,
    comic: {
      mateoAsk: safeStr(raw.comic?.mateoAsk) || `Profe, ¿cómo entiendo mejor ${topic.title}?`,
      profeExplain: safeStr(raw.comic?.profeExplain) || diagram.caption,
      mateoAha: safeStr(raw.comic?.mateoAha) || `¡Ahora sí! ${topic.goldenRule}`
    },
    visualDiagramUrl: diagram.url,
    visualDiagramCaption: diagram.caption,
    detailedSteps: Array.isArray(raw.detailedSteps) && raw.detailedSteps.length >= 2
      ? raw.detailedSteps.map(s => ({
          badge: safeStr(s.badge) || '✨ Paso clave',
          title: safeStr(s.title) || topic.title,
          detail: safeStr(s.detail) || topic.microLessonSummary
        }))
      : [
          { badge: '1️⃣ Idea base', title: topic.title, detail: topic.microLessonSummary },
          { badge: '2️⃣ Regla de oro', title: 'Llave para recordar', detail: topic.goldenRule }
        ],
    progressiveExamples: examples,
    trapComparison: {
      wrongTitle: safeStr(raw.trapComparison?.wrongTitle) || 'Error típico',
      wrongLatex: safeStr(raw.trapComparison?.wrongLatex) || topic.topTrapWarning || 'Confundir el concepto.',
      rightTitle: safeStr(raw.trapComparison?.rightTitle) || 'Forma correcta',
      rightLatex: safeStr(raw.trapComparison?.rightLatex) || topic.goldenRule,
      whyItHappens: safeStr(raw.trapComparison?.whyItHappens) || 'Repasa la regla despacio para evitar este tropiezo.'
    },
    miniCheck: {
      prompt: safeStr(mini.prompt) || `⚡ ¿Cuál es la clave de ${topic.title}?`,
      options: Array.isArray(mini.options) && mini.options.length >= 2 ? mini.options.map(safeStr) : ['Aplicar la regla', 'Adivinar', 'No verificar'],
      correctIndex: Number.isInteger(mini.correctIndex) ? mini.correctIndex : 0,
      successFeedback: safeStr(mini.successFeedback) || '¡Excelente!',
      retryFeedback: safeStr(mini.retryFeedback) || '¡Intenta de nuevo!'
    },
    extraMiniChecks: extraRaw.map(em => ({
      prompt: safeStr(em.prompt) || '⚡ Pregunta extra',
      options: Array.isArray(em.options) && em.options.length >= 2 ? em.options.map(safeStr) : ['Correcto', 'Incorrecto', 'Otro'],
      correctIndex: Number.isInteger(em.correctIndex) ? em.correctIndex : 0,
      successFeedback: safeStr(em.successFeedback) || '¡Muy bien!',
      retryFeedback: safeStr(em.retryFeedback) || 'Revisa la explicación y vuelve a probar.'
    })),
    funSuccessMessages: Array.isArray(raw.funSuccessMessages) && raw.funSuccessMessages.length > 0 ? raw.funSuccessMessages.map(safeStr) : ['¡Kol HaKavod! ¡Excelente trabajo!'],
    funErrorMessages: Array.isArray(raw.funErrorMessages) && raw.funErrorMessages.length > 0 ? raw.funErrorMessages.map(safeStr) : ['¡Jazak Ve’ematz! Revisa y vuelve a intentar.']
  };
}

function writeExportFile(filePath, exportName, comment, dataObj) {
  const code = `import type { RichCampLessonContent } from '../../types/richLesson';\n\n/**\n * ${comment}\n */\nexport const ${exportName}: Record<string, RichCampLessonContent> = ${JSON.stringify(dataObj, null, 2)};\n`;
  fs.writeFileSync(filePath, code, 'utf8');
}

async function generateBatch(apiKey, systemPrompt, topics, getDiagram, batchSize = 5) {
  const results = {};
  for (let i = 0; i < topics.length; i += batchSize) {
    const batch = topics.slice(i, i + batchSize);
    console.log(`[${MODE}] Lote ${Math.floor(i / batchSize) + 1}/${Math.ceil(topics.length / batchSize)}: ${batch.map(t => t.id).join(', ')}`);
    const items = await Promise.all(
      batch.map(async t => {
        const diagram = getDiagram(t);
        const raw = await callDeepSeek(apiKey, systemPrompt, t, diagram);
        return normalizeLesson(t, diagram, raw);
      })
    );
    for (const item of items) {
      results[item.topicId] = item;
    }
  }
  return results;
}

async function main() {
  const apiKey = loadEnvKey();
  if (!apiKey) {
    console.error('Falta VITE_DEEPSEEK_API_KEY o DEEPSEEK_API_KEY en .env');
    process.exit(1);
  }
  const sysPrompt = buildSystemPrompt(MODE);

  if (MODE === 'math-delta') {
    const ids = new Set([
      'tema-mat-fac-agrupacion', 'tema-mat-fac-tcp', 'tema-mat-fac-cubos', 'tema-mat-fac-ruffini',
      'tema-mat-trig-lados', 'tema-mat-trig2-reciprocas',
      'tema-mat-fun-exponencial', 'tema-mat-log-cambio-base', 'tema-mat-log-ecuaciones'
    ]);
    const topics = extractTopicsByIds(ids);
    const out = await generateBatch(apiKey, sysPrompt, topics, t => TOPIC_DIAGRAMS[t.id], 5);
    writeExportFile(
      path.join(ROOT_DIR, 'src', 'data', 'richLessons', 'campMatExpansion.ts'),
      'CAMP_MAT_EXPANSION_LESSONS',
      'Lecciones de expansión profunda de Matemáticas (Factorización II, Trigonometría, Exponencial y Logaritmos)',
      out
    );
    console.log(`✅ Generadas ${Object.keys(out).length} lecciones en campMatExpansion.ts`);
    return;
  }

  if (MODE === 'chem-delta') {
    const ids = new Set(['tema-niv-qui-volumen-molar', 'tema-niv-qui-rendimiento-pureza']);
    const topics = extractTopicsByIds(ids);
    const out = await generateBatch(apiKey, sysPrompt, topics, t => TOPIC_DIAGRAMS[t.id], 2);
    writeExportFile(
      path.join(ROOT_DIR, 'src', 'data', 'richLessons', 'campQuimicaExpansion.ts'),
      'CAMP_QUIMICA_EXPANSION_LESSONS',
      'Lecciones de expansión de Estequiometría (Volumen Molar CNPT y Rendimiento Porcentual)',
      out
    );
    console.log(`✅ Generadas ${Object.keys(out).length} lecciones en campQuimicaExpansion.ts`);
    return;
  }

  if (MODE === 'bio') {
    const ids = new Set(Object.keys(TOPIC_DIAGRAMS).filter(k => k.startsWith('tema-niv-bio-')));
    const topics = extractTopicsByIds(ids);
    const out = await generateBatch(apiKey, sysPrompt, topics, t => TOPIC_DIAGRAMS[t.id], 6);
    writeExportFile(
      path.join(ROOT_DIR, 'src', 'data', 'richLessons', 'campBiologia.ts'),
      'CAMP_BIOLOGIA_LESSONS',
      'Lecciones ricas de Biología y Vida (6 campamentos · 21 temas con gráficos SVG exactos)',
      out
    );
    console.log(`✅ Generadas ${Object.keys(out).length} lecciones en campBiologia.ts`);
    return;
  }

  if (MODE === 'leng') {
    const ids = new Set(Object.keys(TOPIC_DIAGRAMS).filter(k => k.startsWith('tema-leng-')));
    const topics = extractTopicsByIds(ids);
    const out = await generateBatch(apiKey, sysPrompt, topics, t => TOPIC_DIAGRAMS[t.id], 5);
    writeExportFile(
      path.join(ROOT_DIR, 'src', 'data', 'richLessons', 'campLenguaje.ts'),
      'CAMP_LENGUAJE_LESSONS',
      'Lecciones ricas de Lenguaje y Ortografía (8 campamentos · 34 temas con gráficos SVG exactos)',
      out
    );
    console.log(`✅ Generadas ${Object.keys(out).length} lecciones en campLenguaje.ts`);
    return;
  }

  if (MODE === 'eng') {
    const ids = new Set(Object.keys(TOPIC_DIAGRAMS).filter(k => k.startsWith('tema-eng-')));
    const topics = extractTopicsByIds(ids);
    const out = await generateBatch(apiKey, sysPrompt, topics, t => TOPIC_DIAGRAMS[t.id], 5);
    writeExportFile(
      path.join(ROOT_DIR, 'src', 'data', 'richLessons', 'campIngles.ts'),
      'CAMP_INGLES_LESSONS',
      'Lecciones ricas de Inglés A1–B1 (4 campamentos · 13 temas con gráficos SVG exactos)',
      out
    );
    console.log(`✅ Generadas ${Object.keys(out).length} lecciones en campIngles.ts`);
    return;
  }

  if (MODE === 'heb') {
    const ids = new Set(Object.keys(TOPIC_DIAGRAMS).filter(k => k.startsWith('tema-heb-')));
    const topics = extractTopicsByIds(ids);
    const out = await generateBatch(apiKey, sysPrompt, topics, t => TOPIC_DIAGRAMS[t.id], 5);
    writeExportFile(
      path.join(ROOT_DIR, 'src', 'data', 'richLessons', 'campHebreo.ts'),
      'CAMP_HEBREO_LESSONS',
      'Lecciones ricas de Hebreo Bíblico y Moderno (4 campamentos · 12 temas con gráficos SVG exactos)',
      out
    );
    console.log(`✅ Generadas ${Object.keys(out).length} lecciones en campHebreo.ts`);
    return;
  }

  if (MODE === 'parasha') {
    const parashot = extractParashot();
    console.log(`Encontradas ${parashot.length} Parashot en parashaCycleData.ts`);
    const out = await generateBatch(apiKey, sysPrompt, parashot, t => t.diagram, 6);
    writeExportFile(
      path.join(ROOT_DIR, 'src', 'data', 'richLessons', 'campParasha.ts'),
      'CAMP_PARASHA_LESSONS',
      '54 Parashot de la Torá con historias divertidas y enseñanza judía mesiánica (inspiradas en mesianictorah.com, Lumbrera en el Camino y Jazak Ve\'ematz)',
      out
    );
    console.log(`✅ Generadas ${Object.keys(out).length} lecciones en campParasha.ts`);
    return;
  }

  console.error('Modo no reconocido:', MODE);
  process.exit(1);
}

main().catch(err => {
  console.error('❌ Error:', err);
  process.exit(1);
});
