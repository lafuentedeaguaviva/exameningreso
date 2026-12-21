/**
 * Ciclo Completo de las 54 Parashot de la Torá (Bereshit a Devarim)
 * Con nombre hebreo (niqqud), significado literal, cita de Torá,
 * 7 Aliyot (estructura diaria Domingo–Shabat), Haftará y Brit Hadashá
 * (referencia estilo Messianic Torah, Liliana Hunter y Jazac VeEmatz).
 */

export type TorahBookId = 'bereshit' | 'shemot' | 'vayikra' | 'bamidbar' | 'devarim';

export interface ParashaEntry {
  readonly number: number; // 1..54
  readonly id: string;
  readonly bookId: TorahBookId;
  readonly bookName: string;
  readonly nameEs: string;
  readonly nameHe: string;
  readonly meaningEs: string;
  readonly torahRef: string;
  readonly aliyot: ReadonlyArray<string>; // 7 Aliyot
  readonly haftaraRef: string;
  readonly britHadashaRef: string;
  readonly centralTheme: string;
  readonly messianicConnection: string;
}

interface RawParashaTuple {
  readonly n: number;
  readonly slug: string;
  readonly book: TorahBookId;
  readonly bookName: string;
  readonly nameEs: string;
  readonly nameHe: string;
  readonly meaningEs: string;
  readonly torahRef: string;
  readonly aliyot: ReadonlyArray<string>;
  readonly haftaraRef: string;
  readonly britHadashaRef: string;
  readonly theme: string;
  readonly messianic: string;
}

const RAW_54_PARASHOT: ReadonlyArray<RawParashaTuple> = [
  // ==================== 1. BERESHIT (GÉNESIS — 12 PARASHOT) ====================
  {
    n: 1, slug: 'bereshit', book: 'bereshit', bookName: 'Bereshit (Génesis)',
    nameEs: 'Bereshit', nameHe: 'בְּרֵאשִׁית', meaningEs: 'En el principio',
    torahRef: 'Génesis 1:1–6:8',
    aliyot: ['Gn 1:1–2:3', 'Gn 2:4–2:19', 'Gn 2:20–3:21', 'Gn 3:22–4:18', 'Gn 4:19–4:22', 'Gn 4:23–5:24', 'Gn 5:25–6:8'],
    haftaraRef: 'Isaías 42:5–43:10', britHadashaRef: 'Juan 1:1–17; Hebreos 11:1–7',
    theme: 'La Creación en 6 días, el Shabat, Adán y Eva en el Edén, la caída y la promesa de redención (Gn 3:15).',
    messianic: 'Yeshúa es el Verbo (Davar) en el principio (Jn 1:1) y la simiente prometida que vence a la serpiente.'
  },
  {
    n: 2, slug: 'noaj', book: 'bereshit', bookName: 'Bereshit (Génesis)',
    nameEs: 'Noaj', nameHe: 'נֹחַ', meaningEs: 'Descanso / Consuelo',
    torahRef: 'Génesis 6:9–11:32',
    aliyot: ['Gn 6:9–6:22', 'Gn 7:1–7:16', 'Gn 7:17–8:14', 'Gn 8:15–9:7', 'Gn 9:8–9:17', 'Gn 9:18–10:32', 'Gn 11:1–11:32'],
    haftaraRef: 'Isaías 54:1–55:5', britHadashaRef: 'Mateo 24:36–44; 1 Pedro 3:18–22',
    theme: 'El arca de Noé, el diluvio, el pacto del arco iris y la Torre de Babel.',
    messianic: 'Así como el arca salvó a Noé y su familia de las aguas del juicio, el Mesías es el arca de salvación eterna.'
  },
  {
    n: 3, slug: 'lej-leja', book: 'bereshit', bookName: 'Bereshit (Génesis)',
    nameEs: 'Lej Lejá', nameHe: 'לֶךְ־לְךָ', meaningEs: 'Vete para ti',
    torahRef: 'Génesis 12:1–17:27',
    aliyot: ['Gn 12:1–12:13', 'Gn 12:14–13:4', 'Gn 13:5–13:18', 'Gn 14:1–14:20', 'Gn 14:21–15:6', 'Gn 15:7–17:6', 'Gn 17:7–17:27'],
    haftaraRef: 'Isaías 40:27–41:16', britHadashaRef: 'Romanos 4:1–25; Hebreos 7:1–19',
    theme: 'El llamado de Abraham, Melquisedec, el pacto entre las piezas y el cambio de nombre a Abraham y Sara.',
    messianic: 'Abraham creyó y le fue contado por justicia (Gn 15:6); el Mesías es Sumo Sacerdote según el orden de Melquisedec.'
  },
  {
    n: 4, slug: 'vayera', book: 'bereshit', bookName: 'Bereshit (Génesis)',
    nameEs: 'Vayerá', nameHe: 'וַיֵּרָא', meaningEs: 'Y apareció',
    torahRef: 'Génesis 18:1–22:24',
    aliyot: ['Gn 18:1–18:14', 'Gn 18:15–18:33', 'Gn 19:1–19:20', 'Gn 19:21–21:4', 'Gn 21:5–21:21', 'Gn 21:22–21:34', 'Gn 22:1–22:24'],
    haftaraRef: '2 Reyes 4:1–37', britHadashaRef: 'Lucas 17:28–37; Hebreos 11:17–19',
    theme: 'La hospitalidad de Abraham, Sodoma y Gomorra, nacimiento de Isaac y la Akedá (sacrificio en Moriah).',
    messianic: 'En el monte Moriah Abraham declaró "El Eterno proveerá el cordero" (Gn 22:8), sombra profética del sacrificio del Mesías.'
  },
  {
    n: 5, slug: 'jayei-sara', book: 'bereshit', bookName: 'Bereshit (Génesis)',
    nameEs: 'Jayei Sará', nameHe: 'חַיֵּי שָׂרָה', meaningEs: 'Vida de Sara',
    torahRef: 'Génesis 23:1–25:18',
    aliyot: ['Gn 23:1–23:16', 'Gn 23:17–24:9', 'Gn 24:10–24:26', 'Gn 24:27–24:52', 'Gn 24:53–24:67', 'Gn 25:1–25:11', 'Gn 25:12–25:18'],
    haftaraRef: '1 Reyes 1:1–31', britHadashaRef: 'Juan 4:3–14; Efesios 5:25–32',
    theme: 'Compra de la cueva de Macpelá y la búsqueda de Rebeca como esposa para Isaac junto al pozo.',
    messianic: 'El siervo busca una novia dispuesta para el hijo amado (Isaac), cuadro del Espíritu preparando la Novia del Mesías.'
  },
  {
    n: 6, slug: 'toldot', book: 'bereshit', bookName: 'Bereshit (Génesis)',
    nameEs: 'Toldot', nameHe: 'תּוֹלְדֹת', meaningEs: 'Generaciones',
    torahRef: 'Génesis 25:19–28:9',
    aliyot: ['Gn 25:19–26:5', 'Gn 26:6–26:12', 'Gn 26:13–26:22', 'Gn 26:23–26:29', 'Gn 26:30–27:27', 'Gn 27:28–28:4', 'Gn 28:5–28:9'],
    haftaraRef: 'Malaquías 1:1–2:7', britHadashaRef: 'Romanos 9:6–16; Hebreos 12:14–17',
    theme: 'Nacimiento de Jacob y Esaú, la primogenitura, los pozos de Isaac y la bendición patriarcal.',
    messianic: 'Valorar la primogenitura espiritual por encima de los deseos inmediatos (Heb 12:16).'
  },
  {
    n: 7, slug: 'vayetzei', book: 'bereshit', bookName: 'Bereshit (Génesis)',
    nameEs: 'Vayetzei', nameHe: 'וַיֵּצֵא', meaningEs: 'Y salió',
    torahRef: 'Génesis 28:10–32:2',
    aliyot: ['Gn 28:10–28:22', 'Gn 29:1–29:17', 'Gn 29:18–30:13', 'Gn 30:14–30:27', 'Gn 30:28–31:16', 'Gn 31:17–31:42', 'Gn 31:43–32:2'],
    haftaraRef: 'Oseas 12:13–14:10', britHadashaRef: 'Juan 1:43–51',
    theme: 'La escalera de Jacob en Betel, Lea y Raquel, nacimiento de los hijos de Israel y salida de Labán.',
    messianic: 'Yeshúa se identifica con la escalera de Jacob por donde suben y bajan los ángeles (Jn 1:51).'
  },
  {
    n: 8, slug: 'vayishlaj', book: 'bereshit', bookName: 'Bereshit (Génesis)',
    nameEs: 'Vayishlaj', nameHe: 'וַיִּשְׁלַח', meaningEs: 'Y envió',
    torahRef: 'Génesis 32:3–36:43',
    aliyot: ['Gn 32:3–32:12', 'Gn 32:13–32:29', 'Gn 32:30–33:5', 'Gn 33:6–33:20', 'Gn 34:1–35:11', 'Gn 35:12–36:19', 'Gn 36:20–36:43'],
    haftaraRef: 'Abdías 1:1–21', britHadashaRef: 'Mateo 26:36–46; Hebreos 11:20–21',
    theme: 'La lucha de Jacob con el Ángel, el nuevo nombre "Israel" y la reconciliación con Esaú.',
    messianic: 'La transformación de Jacob en Israel (el que prevalece con Dios) mediante la oración perseverante.'
  },
  {
    n: 9, slug: 'vayeshev', book: 'bereshit', bookName: 'Bereshit (Génesis)',
    nameEs: 'Vayeshev', nameHe: 'וַיֵּשֶׁב', meaningEs: 'Y habitó',
    torahRef: 'Génesis 37:1–40:23',
    aliyot: ['Gn 37:1–37:11', 'Gn 37:12–37:22', 'Gn 37:23–37:36', 'Gn 38:1–38:30', 'Gn 39:1–39:6', 'Gn 39:7–40:19', 'Gn 40:20–40:23'],
    haftaraRef: 'Amós 2:6–3:8', britHadashaRef: 'Hechos 7:9–16; Mateo 1:1–6',
    theme: 'Los sueños de José, vendido por sus hermanos por plata, Judá y Tamar, integridad en casa de Potifar.',
    messianic: 'José (Yosef), amado del padre y vendido por plata por sus hermanos, es el tipo clásico del Mesías sufriente.'
  },
  {
    n: 10, slug: 'miketz', book: 'bereshit', bookName: 'Bereshit (Génesis)',
    nameEs: 'Miketz', nameHe: 'מִקֵּץ', meaningEs: 'Al cabo de',
    torahRef: 'Génesis 41:1–44:17',
    aliyot: ['Gn 41:1–41:14', 'Gn 41:15–41:38', 'Gn 41:39–41:52', 'Gn 41:53–42:18', 'Gn 42:19–43:15', 'Gn 43:16–43:29', 'Gn 43:30–44:17'],
    haftaraRef: '1 Reyes 3:15–4:1', britHadashaRef: 'Lucas 24:13–35',
    theme: 'Sueños de Faraón, exaltación de José como virrey de Egipto y prueba a sus hermanos.',
    messianic: 'José es exaltado de la prisión al trono para dar pan de vida a las naciones.'
  },
  {
    n: 11, slug: 'vayigash', book: 'bereshit', bookName: 'Bereshit (Génesis)',
    nameEs: 'Vayigash', nameHe: 'וַיִּגַּשׁ', meaningEs: 'Y se acercó',
    torahRef: 'Génesis 44:18–47:27',
    aliyot: ['Gn 44:18–44:30', 'Gn 44:31–45:7', 'Gn 45:8–45:18', 'Gn 45:19–45:27', 'Gn 45:28–46:27', 'Gn 46:28–47:10', 'Gn 47:11–47:27'],
    haftaraRef: 'Ezequiel 37:15–28', britHadashaRef: 'Hechos 7:13–15; Efesios 2:11–22',
    theme: 'Intercesión de Judá por Benjamín, José se revela a sus hermanos ("Yo soy José") y Jacob baja a Egipto.',
    messianic: 'Reunión de las dos casas (Judá y José en Ez 37) y revelación misericordiosa del hermano rechazado.'
  },
  {
    n: 12, slug: 'vayeji', book: 'bereshit', bookName: 'Bereshit (Génesis)',
    nameEs: 'Vayejí', nameHe: 'וַיְחִי', meaningEs: 'Y vivió',
    torahRef: 'Génesis 47:28–50:26',
    aliyot: ['Gn 47:28–48:9', 'Gn 48:10–48:16', 'Gn 48:17–48:22', 'Gn 49:1–49:18', 'Gn 49:19–49:26', 'Gn 49:27–50:20', 'Gn 50:21–50:26'],
    haftaraRef: '1 Reyes 2:1–12', britHadashaRef: 'Apocalipsis 5:1–10; Hebreos 11:21–22',
    theme: 'Bendición a Efraín y Manasés, profecía sobre las 12 tribus (el cetro de Judá / Shiló) y perdón de José.',
    messianic: 'La profecía de Gn 49:10 anuncia que el cetro no se apartará de Judá hasta que venga Shiló (el León de Judá).'
  },

  // ==================== 2. SHEMOT (ÉXODO — 11 PARASHOT) ====================
  {
    n: 13, slug: 'shemot', book: 'shemot', bookName: 'Shemot (Éxodo)',
    nameEs: 'Shemot', nameHe: 'שְׁמוֹת', meaningEs: 'Nombres',
    torahRef: 'Éxodo 1:1–6:1',
    aliyot: ['Ex 1:1–1:17', 'Ex 1:18–2:10', 'Ex 2:11–2:25', 'Ex 3:1–3:15', 'Ex 3:16–4:17', 'Ex 4:18–4:31', 'Ex 5:1–6:1'],
    haftaraRef: 'Isaías 27:6–28:13; 29:22–23', britHadashaRef: 'Hechos 7:17–36; Lucas 20:37–38',
    theme: 'Esclavitud en Egipto, nacimiento de Moisés, la zarza ardiente y la revelación del Nombre "Yo Soy el que Soy".',
    messianic: 'El Eterno escucha el clamor de su pueblo y envía a un libertador; Yeshúa declara "Antes que Abraham fuese, Yo Soy".'
  },
  {
    n: 14, slug: 'vaera', book: 'shemot', bookName: 'Shemot (Éxodo)',
    nameEs: 'Vaerá', nameHe: 'וָאֵרָא', meaningEs: 'Y me aparecí',
    torahRef: 'Éxodo 6:2–9:35',
    aliyot: ['Ex 6:2–6:13', 'Ex 6:14–6:28', 'Ex 6:29–7:7', 'Ex 7:8–8:6', 'Ex 8:7–8:18', 'Ex 8:19–9:16', 'Ex 9:17–9:35'],
    haftaraRef: 'Ezequiel 28:25–29:21', britHadashaRef: 'Romanos 9:14–18; 2 Corintios 6:14–7:1',
    theme: 'Las 4 promesas de redención (Ex 6:6–7) y las primeras 7 plagas sobre Egipto.',
    messianic: 'Las 4 copas de Pésaj reflejan las 4 promesas de liberación culminadas en la redención del Mesías.'
  },
  {
    n: 15, slug: 'bo', book: 'shemot', bookName: 'Shemot (Éxodo)',
    nameEs: 'Bo', nameHe: 'בֹּא', meaningEs: 'Ven / Entra',
    torahRef: 'Éxodo 10:1–13:16',
    aliyot: ['Ex 10:1–10:11', 'Ex 10:12–10:23', 'Ex 10:24–11:3', 'Ex 11:4–12:20', 'Ex 12:21–12:28', 'Ex 12:29–12:51', 'Ex 13:1–13:16'],
    haftaraRef: 'Jeremías 46:13–28', britHadashaRef: 'Juan 19:31–37; 1 Corintios 5:7–8',
    theme: 'Últimas 3 plagas, institución del Cordero de Pésaj (sangre en los dinteles), Panes sin Levadura y salida de Egipto.',
    messianic: 'Yeshúa es nuestro Cordero de Pésaj sin defecto ni hueso quebrado (1 Co 5:7; Jn 19:36).'
  },
  {
    n: 16, slug: 'beshalaj', book: 'shemot', bookName: 'Shemot (Éxodo)',
    nameEs: 'Beshalaj', nameHe: 'בְּשַׁלַּח', meaningEs: 'Cuando dejó ir',
    torahRef: 'Éxodo 13:17–17:16',
    aliyot: ['Ex 13:17–14:8', 'Ex 14:9–14:14', 'Ex 14:15–14:25', 'Ex 14:26–15:26', 'Ex 15:27–16:10', 'Ex 16:11–16:36', 'Ex 17:1–17:16'],
    haftaraRef: 'Jueces 4:4–5:31', britHadashaRef: 'Juan 6:26–35; 1 Corintios 10:1–5',
    theme: 'Cruce del Mar Rojo, Cántico de Moisés, el Maná y el Shabat, agua de la Roca y batalla contra Amalec.',
    messianic: 'Yeshúa es el Pan vivo descendido del cielo (Jn 6) y la Roca espiritual que los seguía (1 Co 10:4).'
  },
  {
    n: 17, slug: 'yitro', book: 'shemot', bookName: 'Shemot (Éxodo)',
    nameEs: 'Yitró', nameHe: 'יִתְרוֹ', meaningEs: 'Jetro (abundancia)',
    torahRef: 'Éxodo 18:1–20:26',
    aliyot: ['Ex 18:1–18:12', 'Ex 18:13–18:23', 'Ex 18:24–18:27', 'Ex 19:1–19:6', 'Ex 19:7–19:19', 'Ex 19:20–20:17', 'Ex 20:18–20:26'],
    haftaraRef: 'Isaías 6:1–7:6; 9:5–6', britHadashaRef: 'Mateo 5:17–28; 1 Pedro 2:9–10',
    theme: 'Consejo de Jetro, Israel como "Reino de Sacerdotes" y entrega de los Diez Mandamientos en el monte Sinaí.',
    messianic: 'Yeshúa vino a dar plenitud a la Torá (Mt 5:17) y nos hace reino de sacerdotes y nación santa (1 P 2:9).'
  },
  {
    n: 18, slug: 'mishpatim', book: 'shemot', bookName: 'Shemot (Éxodo)',
    nameEs: 'Mishpatim', nameHe: 'מִשְׁפָּטִים', meaningEs: 'Juicios / Ordenanzas',
    torahRef: 'Éxodo 21:1–24:18',
    aliyot: ['Ex 21:1–21:19', 'Ex 21:20–22:3', 'Ex 22:4–22:26', 'Ex 22:27–23:5', 'Ex 23:6–23:19', 'Ex 23:20–23:25', 'Ex 23:26–24:18'],
    haftaraRef: 'Jeremías 34:8–22; 33:25–26', britHadashaRef: 'Mateo 5:38–48; Hebreos 9:18–22',
    theme: 'Leyes civiles de justicia social, protección al extranjero y huérfano, las 3 fiestas de peregrinación y la sangre del pacto.',
    messianic: 'La sangre del pacto en Ex 24:8 prefigura la copa del Nuevo Pacto ratificada por el Mesías (Mt 26:28).'
  },
  {
    n: 19, slug: 'teruma', book: 'shemot', bookName: 'Shemot (Éxodo)',
    nameEs: 'Terumá', nameHe: 'תְּרוּמָה', meaningEs: 'Ofrenda elevada',
    torahRef: 'Éxodo 25:1–27:19',
    aliyot: ['Ex 25:1–25:16', 'Ex 25:17–25:30', 'Ex 25:31–26:14', 'Ex 26:15–26:30', 'Ex 26:31–26:37', 'Ex 27:1–27:8', 'Ex 27:9–27:19'],
    haftaraRef: '1 Reyes 5:26–6:13', britHadashaRef: 'Hebreos 8:1–6; 9:1–11',
    theme: 'Ofrenda voluntaria y diseño del Mishkán (Tabernáculo): Arca del Pacto, Mesa de los Panes y Menorá.',
    messianic: '"Hagan un santuario para que yo habite en medio de ellos" (Ex 25:8); el Verbo hizo tabernáculo entre nosotros (Jn 1:14).'
  },
  {
    n: 20, slug: 'tetzave', book: 'shemot', bookName: 'Shemot (Éxodo)',
    nameEs: 'Tetzavé', nameHe: 'תְּצַוֶּה', meaningEs: 'Y mandarás',
    torahRef: 'Éxodo 27:20–30:10',
    aliyot: ['Ex 27:20–28:12', 'Ex 28:13–28:30', 'Ex 28:31–28:43', 'Ex 29:1–29:18', 'Ex 29:19–29:37', 'Ex 29:38–29:46', 'Ex 30:1–30:10'],
    haftaraRef: 'Ezequiel 43:10–27', britHadashaRef: 'Hebreos 7:23–28; Filipenses 4:10–20',
    theme: 'Aceite puro para la Menorá, vestiduras sacerdotales (Efod y Pectoral de 12 piedras) y consagración de Aarón.',
    messianic: 'Nuestro Sumo Sacerdote lleva los nombres de las tribus sobre su corazón continuamente ante el Padre.'
  },
  {
    n: 21, slug: 'ki-tisa', book: 'shemot', bookName: 'Shemot (Éxodo)',
    nameEs: 'Ki Tisá', nameHe: 'כִּי תִשָּׂא', meaningEs: 'Cuando tomes cuenta',
    torahRef: 'Éxodo 30:11–34:35',
    aliyot: ['Ex 30:11–31:17', 'Ex 31:18–33:11', 'Ex 33:12–33:16', 'Ex 33:17–33:23', 'Ex 34:1–34:9', 'Ex 34:10–34:26', 'Ex 34:27–34:35'],
    haftaraRef: '1 Reyes 18:1–39', britHadashaRef: '2 Corintios 3:7–18; Lucas 11:14–20',
    theme: 'El medio siclo, el Shabat como señal perpetua, el becerro de oro, intercesión de Moisés y los 13 atributos de misericordia.',
    messianic: 'Moisés intercede ofreciendo su vida por el pueblo, reflejo del Mediador que intercede por nosotros.'
  },
  {
    n: 22, slug: 'vayakhel', book: 'shemot', bookName: 'Shemot (Éxodo)',
    nameEs: 'Vayakhel', nameHe: 'וַיַּקְהֵל', meaningEs: 'Y congregó',
    torahRef: 'Éxodo 35:1–38:20',
    aliyot: ['Ex 35:1–35:20', 'Ex 35:21–35:29', 'Ex 35:30–36:7', 'Ex 36:8–36:19', 'Ex 36:20–37:16', 'Ex 37:17–37:29', 'Ex 38:1–38:20'],
    haftaraRef: '1 Reyes 7:40–50', britHadashaRef: '2 Corintios 9:6–15; Hebreos 9:1–11',
    theme: 'Mandamiento del Shabat y construcción gozosa del Tabernáculo dirigida por Bezalel lleno del Espíritu.',
    messianic: 'La generosidad voluntaria y los dones del Espíritu edifican la morada de Dios.'
  },
  {
    n: 23, slug: 'pekudei', book: 'shemot', bookName: 'Shemot (Éxodo)',
    nameEs: 'Pekudei', nameHe: 'פְקוּדֵי', meaningEs: 'Cuentas / Registros',
    torahRef: 'Éxodo 38:21–40:38',
    aliyot: ['Ex 38:21–39:1', 'Ex 39:2–39:21', 'Ex 39:22–39:32', 'Ex 39:33–39:43', 'Ex 40:1–40:16', 'Ex 40:17–40:27', 'Ex 40:28–40:38'],
    haftaraRef: '1 Reyes 7:51–8:21', britHadashaRef: 'Apocalipsis 15:5–8; Juan 1:14',
    theme: 'Rendición transparente de cuentas del Tabernáculo, levantamiento en Nisán y la Gloria (Kavod) llenando el santuario.',
    messianic: 'Al concluir la obra según el diseño divino, la presencia del Eterno llena el santuario.'
  },

  // ==================== 3. VAYIKRÁ (LEVÍTICO — 10 PARASHOT) ====================
  {
    n: 24, slug: 'vayikra', book: 'vayikra', bookName: 'Vayikrá (Levítico)',
    nameEs: 'Vayikrá', nameHe: 'וַיִּקְרָא', meaningEs: 'Y llamó',
    torahRef: 'Levítico 1:1–5:26',
    aliyot: ['Lv 1:1–1:13', 'Lv 1:14–2:6', 'Lv 2:7–2:16', 'Lv 3:1–3:17', 'Lv 4:1–4:26', 'Lv 4:27–5:10', 'Lv 5:11–5:26'],
    haftaraRef: 'Isaías 43:21–44:23', britHadashaRef: 'Hebreos 10:1–14; Romanos 12:1–2',
    theme: 'Las 5 clases de acercamientos (Korbanot): holocausto, cereal, paz, pecado y culpa.',
    messianic: 'Korban viene de "acercarse"; cada ofrenda apunta a un aspecto distinto de la entrega perfecta del Mesías.'
  },
  {
    n: 25, slug: 'tzav', book: 'vayikra', bookName: 'Vayikrá (Levítico)',
    nameEs: 'Tzav', nameHe: 'צַו', meaningEs: 'Ordena',
    torahRef: 'Levítico 6:1–8:36',
    aliyot: ['Lv 6:1–6:11', 'Lv 6:12–7:10', 'Lv 7:11–7:38', 'Lv 8:1–8:13', 'Lv 8:14–8:21', 'Lv 8:22–8:29', 'Lv 8:30–8:36'],
    haftaraRef: 'Jeremías 7:21–8:3; 9:22–23', britHadashaRef: 'Marcos 12:28–34; Hebreos 9:11–14',
    theme: 'El fuego continuo sobre el altar, ofrenda de gratitud (Todá) y consagración de los sacerdotes.',
    messianic: '"El fuego arderá continuamente sobre el altar" (Lv 6:13): llamado a mantener viva nuestra devoción diaria.'
  },
  {
    n: 26, slug: 'shemini', book: 'vayikra', bookName: 'Vayikrá (Levítico)',
    nameEs: 'Sheminí', nameHe: 'שְּׁמִינִי', meaningEs: 'Octavo',
    torahRef: 'Levítico 9:1–11:47',
    aliyot: ['Lv 9:1–9:16', 'Lv 9:17–9:23', 'Lv 9:24–10:11', 'Lv 10:12–10:15', 'Lv 10:16–10:20', 'Lv 11:1–11:32', 'Lv 11:33–11:47'],
    haftaraRef: '2 Samuel 6:1–7:17', britHadashaRef: '1 Pedro 1:14–16; Hechos 10:9–16',
    theme: 'Inicio del servicio en el octavo día, fuego extraño de Nadab y Abiú, y leyes de santidad alimentaria (Kashrut).',
    messianic: '"Sean santos, porque Yo soy santo" (Lv 11:44; 1 P 1:16): discernir entre lo santo y lo profano.'
  },
  {
    n: 27, slug: 'tazria', book: 'vayikra', bookName: 'Vayikrá (Levítico)',
    nameEs: 'Tazría', nameHe: 'תַזְרִיעַ', meaningEs: 'Cuando conciba',
    torahRef: 'Levítico 12:1–13:59',
    aliyot: ['Lv 12:1–13:5', 'Lv 13:6–13:17', 'Lv 13:18–13:23', 'Lv 13:24–13:28', 'Lv 13:29–13:39', 'Lv 13:40–13:54', 'Lv 13:55–13:59'],
    haftaraRef: '2 Reyes 4:42–5:19', britHadashaRef: 'Lucas 2:21–24; Mateo 8:1–4',
    theme: 'Purificación tras el nacimiento (circuncisión al 8° día) y diagnóstico sacerdotal de la tzaraat (afección espiritual/cutánea).',
    messianic: 'Yeshúa toca y limpia al leproso enviándolo al sacerdote conforme a la Torá (Mt 8:4).'
  },
  {
    n: 28, slug: 'metzora', book: 'vayikra', bookName: 'Vayikrá (Levítico)',
    nameEs: 'Metzorá', nameHe: 'מְּצֹרָע', meaningEs: 'El afectado (de tzaraat)',
    torahRef: 'Levítico 14:1–15:33',
    aliyot: ['Lv 14:1–14:12', 'Lv 14:13–14:20', 'Lv 14:21–14:32', 'Lv 14:33–14:53', 'Lv 14:54–15:15', 'Lv 15:16–15:28', 'Lv 15:29–15:33'],
    haftaraRef: '2 Reyes 7:3–20', britHadashaRef: 'Marcos 5:25–34; Lucas 17:11–19',
    theme: 'Ritual de purificación con las dos aves, madera de cedro e hisopo, y purificación de la casa y del cuerpo.',
    messianic: 'Sanidad de la mujer con flujo de sangre y de los diez leprosos manifestando restauración completa.'
  },
  {
    n: 29, slug: 'ajarei-mot', book: 'vayikra', bookName: 'Vayikrá (Levítico)',
    nameEs: 'Ajarei Mot', nameHe: 'אַחֲרֵי מוֹת', meaningEs: 'Después de la muerte',
    torahRef: 'Levítico 16:1–18:30',
    aliyot: ['Lv 16:1–16:17', 'Lv 16:18–16:24', 'Lv 16:25–16:34', 'Lv 17:1–17:7', 'Lv 17:8–18:5', 'Lv 18:6–18:21', 'Lv 18:22–18:30'],
    haftaraRef: 'Ezequiel 22:1–19', britHadashaRef: 'Hebreos 9:11–28; Romanos 10:4–10',
    theme: 'Servicio de Yom Kipur (Día de la Expiación), el Lugar Santísimo, valor de la sangre y pureza familiar.',
    messianic: 'El Mesías entró una vez para siempre en el Lugar Santísimo celestial logrando redención eterna (Heb 9:12).'
  },
  {
    n: 30, slug: 'kedoshim', book: 'vayikra', bookName: 'Vayikrá (Levítico)',
    nameEs: 'Kedoshim', nameHe: 'קְדֹשִׁים', meaningEs: 'Santos / Consagrados',
    torahRef: 'Levítico 19:1–20:27',
    aliyot: ['Lv 19:1–19:14', 'Lv 19:15–19:22', 'Lv 19:23–19:32', 'Lv 19:33–19:37', 'Lv 20:1–20:7', 'Lv 20:8–20:22', 'Lv 20:23–20:27'],
    haftaraRef: 'Amós 9:7–15', britHadashaRef: 'Mateo 22:34–40; Santiago 2:8–13',
    theme: 'Ética práctica de santidad: honrar padres, pesas justas, no chismear y "Amarás a tu prójimo como a ti mismo" (Lv 19:18).',
    messianic: 'Yeshúa cita Lv 19:18 como el segundo gran mandamiento que resume toda la ética hacia el prójimo.'
  },
  {
    n: 31, slug: 'emor', book: 'vayikra', bookName: 'Vayikrá (Levítico)',
    nameEs: 'Emor', nameHe: 'אֱמֹר', meaningEs: 'Habla / Di',
    torahRef: 'Levítico 21:1–24:23',
    aliyot: ['Lv 21:1–21:15', 'Lv 21:16–22:16', 'Lv 22:17–22:33', 'Lv 23:1–23:22', 'Lv 23:23–23:32', 'Lv 23:33–23:44', 'Lv 24:1–24:23'],
    haftaraRef: 'Ezequiel 44:15–31', britHadashaRef: 'Colosenses 2:16–17; 1 Corintios 15:20–23',
    theme: 'Santidad sacerdotal y el calendario completo de las 7 Fiestas del Eterno (Moadim): Shabat, Pésaj, Primicias, Shavuot, Yom Teruá, Yom Kipur y Sucot.',
    messianic: 'Las fiestas son "citas proféticas" (Moadim): Pésaj (muerte), Primicias (resurrección), Shavuot (Espíritu) y fiestas de otoño (retorno).'
  },
  {
    n: 32, slug: 'behar', book: 'vayikra', bookName: 'Vayikrá (Levítico)',
    nameEs: 'Behar', nameHe: 'בְּהַר', meaningEs: 'En el monte',
    torahRef: 'Levítico 25:1–26:2',
    aliyot: ['Lv 25:1–25:13', 'Lv 25:14–25:18', 'Lv 25:19–25:24', 'Lv 25:25–25:28', 'Lv 25:29–25:38', 'Lv 25:39–25:46', 'Lv 25:47–26:2'],
    haftaraRef: 'Jeremías 32:6–27', britHadashaRef: 'Lucas 4:16–21; Gálatas 6:1–10',
    theme: 'El Año Sabático (Shemitá), el Año del Jubileo (Yovel — libertad en la tierra) y el Pariente Redentor (Goel).',
    messianic: 'Yeshúa proclama en Nazaret el año agradable del Eterno (el Jubileo de libertad espiritual, Lc 4:19).'
  },
  {
    n: 33, slug: 'bejukotai', book: 'vayikra', bookName: 'Vayikrá (Levítico)',
    nameEs: 'Bejukotai', nameHe: 'בְּחֻקֹּתַי', meaningEs: 'En mis estatutos',
    torahRef: 'Levítico 26:3–27:34',
    aliyot: ['Lv 26:3–26:5', 'Lv 26:6–26:9', 'Lv 26:10–26:46', 'Lv 27:1–27:15', 'Lv 27:16–27:21', 'Lv 27:22–27:28', 'Lv 27:29–27:34'],
    haftaraRef: 'Jeremías 16:19–17:14', britHadashaRef: 'Juan 14:15–23; 2 Corintios 6:16',
    theme: 'Bendiciones de caminar en obediencia, disciplina restauradora del pacto y votos consagrados.',
    messianic: '"Andaré entre ustedes y seré su Dios" (Lv 26:12; 2 Co 6:16).'
  },

  // ==================== 4. BAMIDBAR (NÚMEROS — 10 PARASHOT) ====================
  {
    n: 34, slug: 'bamidbar', book: 'bamidbar', bookName: 'Bamidbar (Números)',
    nameEs: 'Bamidbar', nameHe: 'בְּמִדְבַּר', meaningEs: 'En el desierto',
    torahRef: 'Números 1:1–4:20',
    aliyot: ['Nm 1:1–1:19', 'Nm 1:20–1:54', 'Nm 2:1–2:34', 'Nm 3:1–3:13', 'Nm 3:14–3:39', 'Nm 3:40–3:51', 'Nm 4:1–4:20'],
    haftaraRef: 'Oseas 2:1–22', britHadashaRef: '1 Corintios 12:12–27; Apocalipsis 7:1–8',
    theme: 'Censo de las 12 tribus, orden del campamento alrededor del Tabernáculo y servicio de los levitas.',
    messianic: 'Cada tribu tiene un lugar y propósito único alrededor de la presencia de Dios, como los miembros del Cuerpo.'
  },
  {
    n: 35, slug: 'naso', book: 'bamidbar', bookName: 'Bamidbar (Números)',
    nameEs: 'Nasó', nameHe: 'נָשֹׂא', meaningEs: 'Eleva / Toma cuenta',
    torahRef: 'Números 4:21–7:89',
    aliyot: ['Nm 4:21–4:37', 'Nm 4:38–4:49', 'Nm 5:1–5:10', 'Nm 5:11–6:27', 'Nm 7:1–7:41', 'Nm 7:42–7:71', 'Nm 7:72–7:89'],
    haftaraRef: 'Jueces 13:2–25', britHadashaRef: 'Hechos 21:23–26; Lucas 1:11–17',
    theme: 'Voto del Nazireo, la Bendición Sacerdotal (Birkat Kohanim, Nm 6:24–26) y ofrendas de los 12 príncipes.',
    messianic: 'La Bendición Sacerdotal invoca la luz del rostro del Eterno y su Shalom sobre el pueblo.'
  },
  {
    n: 36, slug: 'behaaloteja', book: 'bamidbar', bookName: 'Bamidbar (Números)',
    nameEs: 'Behaalotejá', nameHe: 'בְּהַעֲלֹתְךָ', meaningEs: 'Cuando enciendas',
    torahRef: 'Números 8:1–12:16',
    aliyot: ['Nm 8:1–8:14', 'Nm 8:15–8:26', 'Nm 9:1–9:14', 'Nm 9:15–10:10', 'Nm 10:11–10:34', 'Nm 10:35–11:29', 'Nm 11:30–12:16'],
    haftaraRef: 'Zacarías 2:14–4:7', britHadashaRef: 'Juan 8:12; Hebreos 3:1–6',
    theme: 'Encendido de la Menorá, Pésaj Shení (segunda oportunidad), las trompetas de plata y humildad de Moisés.',
    messianic: 'Pésaj Shení revela la gracia de una segunda oportunidad; Yeshúa es la Luz del mundo (Menorá).'
  },
  {
    n: 37, slug: 'shelaj', book: 'bamidbar', bookName: 'Bamidbar (Números)',
    nameEs: 'Shelaj', nameHe: 'שְׁלַח', meaningEs: 'Envía',
    torahRef: 'Números 13:1–15:41',
    aliyot: ['Nm 13:1–13:20', 'Nm 13:21–14:7', 'Nm 14:8–14:25', 'Nm 14:26–15:7', 'Nm 15:8–15:16', 'Nm 15:17–15:26', 'Nm 15:27–15:41'],
    haftaraRef: 'Josué 2:1–24', britHadashaRef: 'Hebreos 3:7–4:2; Mateo 9:20–22',
    theme: 'Los 12 espías, el reporte de fe de Josué y Caleb, y el mandamiento de los Tzitzit (flecos) para recordar la Torá.',
    messianic: 'Caminar por fe y no por temor; la mujer enferma tocó el borde (Tzitzit) del manto de Yeshúa y sanó.'
  },
  {
    n: 38, slug: 'koraj', book: 'bamidbar', bookName: 'Bamidbar (Números)',
    nameEs: 'Koraj', nameHe: 'קֹרַח', meaningEs: 'Coré',
    torahRef: 'Números 16:1–18:32',
    aliyot: ['Nm 16:1–16:13', 'Nm 16:14–16:19', 'Nm 16:20–17:8', 'Nm 17:9–17:15', 'Nm 17:16–17:24', 'Nm 17:25–18:20', 'Nm 18:21–18:32'],
    haftaraRef: '1 Samuel 11:14–12:22', britHadashaRef: 'Judas 1:11; Hebreos 9:4',
    theme: 'Rebelión de Coré contra la autoridad delegada y la vara de Aarón que floreció con almendras.',
    messianic: 'La vara seca que vuelve a florecer y dar fruto es señal de resurrección y sacerdocio aprobado por Dios.'
  },
  {
    n: 39, slug: 'jukat', book: 'bamidbar', bookName: 'Bamidbar (Números)',
    nameEs: 'Jukat', nameHe: 'חֻקַּת', meaningEs: 'Estatuto / Decreto',
    torahRef: 'Números 19:1–22:1',
    aliyot: ['Nm 19:1–19:17', 'Nm 19:18–20:6', 'Nm 20:7–20:13', 'Nm 20:14–20:21', 'Nm 20:22–21:9', 'Nm 21:10–21:20', 'Nm 21:21–22:1'],
    haftaraRef: 'Jueces 11:1–33', britHadashaRef: 'Juan 3:14–16; Hebreos 9:13–14',
    theme: 'La vaca alazana (purificación), las aguas de Meribá y la serpiente de bronce levantada en el desierto.',
    messianic: 'Yeshúa explica directamente en Jn 3:14 que así como Moisés levantó la serpiente, el Hijo del Hombre sería levantado para dar vida.'
  },
  {
    n: 40, slug: 'balak', book: 'bamidbar', bookName: 'Bamidbar (Números)',
    nameEs: 'Balak', nameHe: 'בָּלָק', meaningEs: 'Balac (devastador)',
    torahRef: 'Números 22:2–25:9',
    aliyot: ['Nm 22:2–22:12', 'Nm 22:13–22:20', 'Nm 22:21–22:38', 'Nm 22:39–23:12', 'Nm 23:13–23:26', 'Nm 23:27–24:13', 'Nm 24:14–25:9'],
    haftaraRef: 'Miqueas 5:6–6:8', britHadashaRef: 'Mateo 2:1–12; 2 Pedro 2:15–16',
    theme: 'Balac contrata a Balaam, la asna que habla y las profecías de bendición sobre Israel ("Saldrá Estrella de Jacob").',
    messianic: 'La profecía de la "Estrella de Jacob" (Nm 24:17) guió a los sabios de oriente en busca del Mesías rey.'
  },
  {
    n: 41, slug: 'pinjas', book: 'bamidbar', bookName: 'Bamidbar (Números)',
    nameEs: 'Pinjás', nameHe: 'פִּינְחָס', meaningEs: 'Finees',
    torahRef: 'Números 25:10–30:1',
    aliyot: ['Nm 25:10–26:4', 'Nm 26:5–26:51', 'Nm 26:52–27:5', 'Nm 27:6–27:23', 'Nm 28:1–28:15', 'Nm 28:16–29:11', 'Nm 29:12–30:1'],
    haftaraRef: '1 Reyes 18:46–19:21', britHadashaRef: 'Juan 2:13–17; Marcos 6:34',
    theme: 'Pacto de paz a Finees, herencia justa a las hijas de Zelofehad y nombramiento de Josué (Yehoshúa) como sucesor.',
    messianic: 'Moisés ora por un pastor que guíe a la congregación (Nm 27:17), cumplido plenamente en Yeshúa el Buen Pastor.'
  },
  {
    n: 42, slug: 'matot', book: 'bamidbar', bookName: 'Bamidbar (Números)',
    nameEs: 'Matot', nameHe: 'מַּטּוֹת', meaningEs: 'Tribus / Varas',
    torahRef: 'Números 30:2–32:42',
    aliyot: ['Nm 30:2–30:17', 'Nm 31:1–31:12', 'Nm 31:13–31:24', 'Nm 31:25–31:41', 'Nm 31:42–31:54', 'Nm 32:1–32:19', 'Nm 32:20–32:42'],
    haftaraRef: 'Jeremías 1:1–2:3', britHadashaRef: 'Mateo 5:33–37; Santiago 5:12',
    theme: 'Integridad en los votos y la palabra hablada, y compromiso solidario de Rubén y Gad con sus hermanos.',
    messianic: 'Que nuestro "sí" sea sí y nuestro "no" sea no: el peso sagrado de la palabra empeñada.'
  },
  {
    n: 43, slug: 'masei', book: 'bamidbar', bookName: 'Bamidbar (Números)',
    nameEs: 'Masei', nameHe: 'מַסְעֵי', meaningEs: 'Jornadas / Etapas',
    torahRef: 'Números 33:1–36:13',
    aliyot: ['Nm 33:1–33:10', 'Nm 33:11–33:49', 'Nm 33:50–34:15', 'Nm 34:16–34:29', 'Nm 35:1–35:8', 'Nm 35:9–35:34', 'Nm 36:1–36:13'],
    haftaraRef: 'Jeremías 2:4–28; 3:4', britHadashaRef: 'Hebreos 6:18–20; Santiago 4:1–12',
    theme: 'Recuento de las 42 jornadas del desierto, fronteras de la Tierra Prometida y las 6 Ciudades de Refugio.',
    messianic: 'El Mesías es nuestra Ciudad de Refugio segura donde hallamos protección y libertad tras el sacrificio del Sumo Sacerdote.'
  },

  // ==================== 5. DEVARIM (DEUTERONOMIO — 11 PARASHOT) ====================
  {
    n: 44, slug: 'devarim', book: 'devarim', bookName: 'Devarim (Deuteronomio)',
    nameEs: 'Devarim', nameHe: 'דְּבָרִים', meaningEs: 'Palabras',
    torahRef: 'Deuteronomio 1:1–3:22',
    aliyot: ['Dt 1:1–1:10', 'Dt 1:11–1:21', 'Dt 1:22–1:38', 'Dt 1:39–2:1', 'Dt 2:2–2:30', 'Dt 2:31–3:14', 'Dt 3:15–3:22'],
    haftaraRef: 'Isaías 1:1–27', britHadashaRef: 'Hechos 7:51–60; Juan 15:1–8',
    theme: 'Discurso final de Moisés recordando las lecciones del desierto antes de cruzar el Jordán.',
    messianic: 'Recordar la fidelidad pasada de Dios fortalece la fe para conquistar las promesas venideras.'
  },
  {
    n: 45, slug: 'vaetjanan', book: 'devarim', bookName: 'Devarim (Deuteronomio)',
    nameEs: 'Vaetjanán', nameHe: 'וָאֶתְחַנַּן', meaningEs: 'Y supliqué',
    torahRef: 'Deuteronomio 3:23–7:11',
    aliyot: ['Dt 3:23–4:4', 'Dt 4:5–4:40', 'Dt 4:41–4:49', 'Dt 5:1–5:18', 'Dt 5:19–6:3', 'Dt 6:4–6:25', 'Dt 7:1–7:11'],
    haftaraRef: 'Isaías 40:1–26', britHadashaRef: 'Marcos 12:28–34; Mateo 4:1–11',
    theme: 'Repetición de los Diez Mandamientos y el Shemá Israel (Dt 6:4–5: "Escucha Israel, amarás al Eterno con todo tu corazón").',
    messianic: 'Yeshúa declara que el Shemá (Dt 6:4–5) es el primer y más grande mandamiento de todos.'
  },
  {
    n: 46, slug: 'ekev', book: 'devarim', bookName: 'Devarim (Deuteronomio)',
    nameEs: 'Ekev', nameHe: 'עֵקֶב', meaningEs: 'Por cuanto / Talón',
    torahRef: 'Deuteronomio 7:12–11:25',
    aliyot: ['Dt 7:12–8:10', 'Dt 8:11–9:3', 'Dt 9:4–9:29', 'Dt 10:1–10:11', 'Dt 10:12–11:9', 'Dt 11:10–11:21', 'Dt 11:22–11:25'],
    haftaraRef: 'Isaías 49:14–51:3', britHadashaRef: 'Mateo 4:4; Romanos 2:28–29',
    theme: '"No solo de pan vive el hombre" (Dt 8:3), gratitud tras comer y la circuncisión del corazón.',
    messianic: 'Yeshúa cita Dt 8:3 en el desierto: la Palabra de Dios es el sustento verdadero de nuestra vida.'
  },
  {
    n: 47, slug: 'ree', book: 'devarim', bookName: 'Devarim (Deuteronomio)',
    nameEs: 'Reé', nameHe: 'רְאֵה', meaningEs: 'Mira / Observa',
    torahRef: 'Deuteronomio 11:26–16:17',
    aliyot: ['Dt 11:26–12:10', 'Dt 12:11–12:28', 'Dt 12:29–13:19', 'Dt 14:1–14:21', 'Dt 14:22–14:29', 'Dt 15:1–15:18', 'Dt 15:19–16:17'],
    haftaraRef: 'Isaías 54:11–55:5', britHadashaRef: 'Juan 7:37–52; 1 Juan 4:1–6',
    theme: 'Bendición y maldición ante el pueblo, discernimiento de falsos profetas, generosidad con el necesitado y fiestas de peregrinación.',
    messianic: 'Abrir la mano al hermano necesitado y probar toda enseñanza a la luz fiel de la Escritura.'
  },
  {
    n: 48, slug: 'shoftim', book: 'devarim', bookName: 'Devarim (Deuteronomio)',
    nameEs: 'Shoftim', nameHe: 'שֹׁפְטִים', meaningEs: 'Jueces',
    torahRef: 'Deuteronomio 16:18–21:9',
    aliyot: ['Dt 16:18–17:13', 'Dt 17:14–17:20', 'Dt 18:1–18:5', 'Dt 18:6–18:13', 'Dt 18:14–19:13', 'Dt 19:14–20:9', 'Dt 20:10–21:9'],
    haftaraRef: 'Isaías 51:12–52:12', britHadashaRef: 'Hechos 3:22–26; Juan 1:19–27',
    theme: '"Justicia, justicia perseguirás" (Dt 16:20), deberes del rey y promesa del Profeta semejante a Moisés (Dt 18:15).',
    messianic: 'Pedro aplica Dt 18:15 directamente a Yeshúa como el Profeta prometido a quien debemos escuchar.'
  },
  {
    n: 49, slug: 'ki-tetze', book: 'devarim', bookName: 'Devarim (Deuteronomio)',
    nameEs: 'Ki Tetzé', nameHe: 'כִּי־תֵצֵא', meaningEs: 'Cuando salgas',
    torahRef: 'Deuteronomio 21:10–25:19',
    aliyot: ['Dt 21:10–21:21', 'Dt 21:22–22:7', 'Dt 22:8–23:7', 'Dt 23:8–23:24', 'Dt 23:25–24:4', 'Dt 24:5–24:13', 'Dt 24:14–25:19'],
    haftaraRef: 'Isaías 54:1–10', britHadashaRef: 'Gálatas 3:10–14; Mateo 5:31–32',
    theme: 'La Parashá con más mandamientos (74 mitzvot): ética familiar, devolver objetos perdidos, compasión hacia animales y pesas exactas.',
    messianic: 'Pablo cita Dt 21:23 en Gálatas 3:13 mostrando cómo el Mesías llevó sobre sí nuestra maldición.'
  },
  {
    n: 50, slug: 'ki-tavo', book: 'devarim', bookName: 'Devarim (Deuteronomio)',
    nameEs: 'Ki Tavó', nameHe: 'כִּי־תָבוֹא', meaningEs: 'Cuando entres',
    torahRef: 'Deuteronomio 26:1–29:8',
    aliyot: ['Dt 26:1–26:11', 'Dt 26:12–26:15', 'Dt 26:16–26:19', 'Dt 27:1–27:10', 'Dt 27:11–28:6', 'Dt 28:7–28:69', 'Dt 29:1–29:8'],
    haftaraRef: 'Isaías 60:1–22', britHadashaRef: 'Lucas 24:44–53; Romanos 11:16',
    theme: 'Ofrenda de primicias con gratitud ("Un arameo errante fue mi padre"), montes Gerizim y Ebal, y gozo al servir.',
    messianic: 'Servir al Eterno con alegría y buen corazón por la abundancia de todas las cosas (Dt 28:47).'
  },
  {
    n: 51, slug: 'nitzavim', book: 'devarim', bookName: 'Devarim (Deuteronomio)',
    nameEs: 'Nitzavim', nameHe: 'נִצָּבִים', meaningEs: 'Están firmes (de pie)',
    torahRef: 'Deuteronomio 29:9–30:20',
    aliyot: ['Dt 29:9–29:11', 'Dt 29:12–29:14', 'Dt 29:15–29:28', 'Dt 30:1–30:6', 'Dt 30:7–30:10', 'Dt 30:11–30:14', 'Dt 30:15–30:20'],
    haftaraRef: 'Isaías 61:10–63:9', britHadashaRef: 'Romanos 10:6–13; Hebreos 12:15',
    theme: 'Renovación del pacto con todas las generaciones, promesa de retorno (Teshuvá) y "Escoge, pues, la vida" (Dt 30:19).',
    messianic: 'Pablo cita Dt 30:12–14 en Romanos 10: la Palabra está muy cerca de ti, en tu boca y en tu corazón.'
  },
  {
    n: 52, slug: 'vayelej', book: 'devarim', bookName: 'Devarim (Deuteronomio)',
    nameEs: 'Vayelej', nameHe: 'וַיֵּלֶךְ', meaningEs: 'Y fue / Caminó',
    torahRef: 'Deuteronomio 31:1–31:30',
    aliyot: ['Dt 31:1–31:3', 'Dt 31:4–31:6', 'Dt 31:7–31:9', 'Dt 31:10–31:13', 'Dt 31:14–31:19', 'Dt 31:20–31:24', 'Dt 31:25–31:30'],
    haftaraRef: 'Oseas 14:2–10; Miqueas 7:18–20', britHadashaRef: 'Hebreos 13:5–8',
    theme: 'Moisés fortalece a Josué ("Jazak veEmatz — Esfuérzate y sé valiente") y ordena leer la Torá en comunidad cada 7 años (Hakhel).',
    messianic: '"No te dejaré ni te desampararé" (Dt 31:6; Heb 13:5): promesa eterna de compañía divina.'
  },
  {
    n: 53, slug: 'haazinu', book: 'devarim', bookName: 'Devarim (Deuteronomio)',
    nameEs: 'Haazinu', nameHe: 'הַאֲזִינוּ', meaningEs: 'Escuchen (presten oído)',
    torahRef: 'Deuteronomio 32:1–32:52',
    aliyot: ['Dt 32:1–32:6', 'Dt 32:7–32:12', 'Dt 32:13–32:18', 'Dt 32:19–32:28', 'Dt 32:29–32:39', 'Dt 32:40–32:43', 'Dt 32:44–32:52'],
    haftaraRef: '2 Samuel 22:1–51', britHadashaRef: 'Romanos 10:19; Apocalipsis 15:2–4',
    theme: 'El Cántico profético de Moisés: Dios como la Roca perfecta, fidelidad en medio de las pruebas y regocijo de las naciones.',
    messianic: 'En Apocalipsis 15:3 los redimidos cantan el Cántico de Moisés y el Cántico del Cordero.'
  },
  {
    n: 54, slug: 'vezot-haberaja', book: 'devarim', bookName: 'Devarim (Deuteronomio)',
    nameEs: 'Vezot HaBerajá', nameHe: 'וְזֹאת הַבְּרָכָה', meaningEs: 'Y esta es la bendición',
    torahRef: 'Deuteronomio 33:1–34:12',
    aliyot: ['Dt 33:1–33:7', 'Dt 33:8–33:12', 'Dt 33:13–33:17', 'Dt 33:18–33:21', 'Dt 33:22–33:26', 'Dt 33:27–33:29', 'Dt 34:1–34:12'],
    haftaraRef: 'Josué 1:1–18', britHadashaRef: 'Mateo 17:1–9; Judas 1:9',
    theme: 'Bendición final de Moisés a cada una de las 12 tribus, su partida en el monte Nebo y cierre del ciclo anual para volver a Bereshit.',
    messianic: 'Moisés y Elías aparecen con Yeshúa en la transfiguración (Mt 17), uniendo la Torá y los Profetas en el Mesías.'
  }
];

export const ALL_54_PARASHOT: ReadonlyArray<ParashaEntry> = RAW_54_PARASHOT.map(p => ({
  number: p.n,
  id: `parasha-${String(p.n).padStart(2, '0')}-${p.slug}`,
  bookId: p.book,
  bookName: p.bookName,
  nameEs: p.nameEs,
  nameHe: p.nameHe,
  meaningEs: p.meaningEs,
  torahRef: p.torahRef,
  aliyot: p.aliyot,
  haftaraRef: p.haftaraRef,
  britHadashaRef: p.britHadashaRef,
  centralTheme: p.theme,
  messianicConnection: p.messianic
}));

export function getParashaById(parashaId: string): ParashaEntry | undefined {
  return ALL_54_PARASHOT.find(p => p.id === parashaId);
}

export function getParashotByBook(bookId: TorahBookId): ReadonlyArray<ParashaEntry> {
  return ALL_54_PARASHOT.filter(p => p.bookId === bookId);
}
