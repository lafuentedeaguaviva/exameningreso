import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';

export interface JoyfulBiblicalClosing {
  readonly id: string;
  readonly quote: string;
  readonly verseRef: string;
  readonly hebrewCheer: string;
  readonly mentionsYeshua: boolean;
  readonly isActive?: boolean;
  readonly areaTag?: string;
}

interface VersoGozosoRow {
  readonly id: string;
  readonly frase: string;
  readonly cita_biblica: string;
  readonly saludo_hebreo: string;
  readonly menciona_yeshua: boolean;
  readonly activo: boolean;
  readonly orden: number;
}

/**
 * Banco inmutable de 36 frases bíblicas adaptadas con gozo, humor sano y raíces hebreas/mesiánicas
 * para cerrar lecciones, laboratorios y exámenes en las 8 escuelas de SELAH (Bolivia).
 */
export const JOYFUL_BIBLICAL_CLOSINGS: ReadonlyArray<JoyfulBiblicalClosing> = [
  {
    id: 'jbc-01',
    quote: '¡Jazak Ve\'ematz! Si Josué enfrentó murallas gigantes sin calculadora, tú puedes con cualquier ejercicio. ¡Sigue firme y sonríe hoy!',
    verseRef: 'Josué 1:9',
    hebrewCheer: 'חֲזַק וֶאֱמָץ · ¡Jazak Ve\'ematz!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-02',
    quote: 'El corazón alegre hermosea el rostro... ¡y también despeja la mente para no olvidar el signo menos! Que hoy sea un día lleno de gozo.',
    verseRef: 'Proverbios 17:22',
    hebrewCheer: 'שִׂמְחָה · ¡Simjá (Alegría)!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-03',
    quote: 'Con Yeshúa a tu lado, hasta la fracción más Rebelde y el verbo más irregular aprenden a portarse bien. ¡Todo lo puedes en Él!',
    verseRef: 'Filipenses 4:13',
    hebrewCheer: 'בְּשֵׁם יֵשׁוּעַ · ¡Fuerza en Yeshúa!',
    mentionsYeshua: true
  },
  {
    id: 'jbc-04',
    quote: 'Este es el día que hizo el Eterno: nos gozaremos y alegraremos en él... incluso si hoy tocaba estudiar tabla periódica.',
    verseRef: 'Salmos 118:24',
    hebrewCheer: 'בָּרוּךְ הַשֵּׁם · ¡Baruj HaShem!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-05',
    quote: 'Lámpara es a tus pies la Palabra de Dios y lumbrera a tu camino... ¡mejor que linterna de celular con 100% de batería!',
    verseRef: 'Salmos 119:105',
    hebrewCheer: 'אוֹר · ¡Or (Luz)!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-06',
    quote: 'Yeshúa dijo que somos la luz del mundo: brilla hoy con tu alegría, tu amabilidad y un cuaderno bien ordenado (sin comerte los pasos).',
    verseRef: 'Mateo 5:14',
    hebrewCheer: 'יֵשׁוּעַ הָאוֹר · ¡Brilla con Yeshúa!',
    mentionsYeshua: true
  },
  {
    id: 'jbc-07',
    quote: 'Si te falta sabiduría para un ejercicio difícil, pídela al Eterno: Él da abundantemente y sin cobrarte ni un solo Boliviano.',
    verseRef: 'Santiago 1:5',
    hebrewCheer: 'חָכְמָה · ¡Jojmá (Sabiduría)!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-08',
    quote: 'No te apures ni te angusties como si se acabara el recreo: pon tus estudios en manos de Yeshúa y descansa en Su shalom.',
    verseRef: 'Filipenses 4:6–7',
    hebrewCheer: 'שָׁלוֹם · ¡Shalom en Yeshúa!',
    mentionsYeshua: true
  },
  {
    id: 'jbc-09',
    quote: 'El gozo del Eterno es tu fortaleza... ¡más potente que un desayuno con api y buñuelo recién salido del horno!',
    verseRef: 'Nehemías 8:10',
    hebrewCheer: 'חֶדְוַת ה׳ · ¡Gozo del Eterno!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-10',
    quote: 'David derrotó a Goliat con 1 sola piedra bien apuntada; tú también vences los problemas grandes yendo pasito a pasito con fe.',
    verseRef: '1 Samuel 17:45',
    hebrewCheer: 'חֲזַק וֶאֱמָץ · ¡Valiente como David!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-11',
    quote: 'Yeshúa es el Camino, la Verdad y la Vida: ningún mapa mental te guía mejor que caminar cada día en Su amor y verdad.',
    verseRef: 'Juan 14:6',
    hebrewCheer: 'דֶּרֶךְ וֶאֱמֶת · ¡Emet (Verdad)!',
    mentionsYeshua: true
  },
  {
    id: 'jbc-12',
    quote: '¡Kol HaKavod! Todo lo que hagas hoy, hazlo de corazón como para el Señor, incluso revisar que no se te escapó ninguna tilde.',
    verseRef: 'Colosenses 3:23',
    hebrewCheer: 'כָּל הַכָּבוֹד · ¡Kol HaKavod!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-13',
    quote: 'Aun si te equivocas 7 veces resolviendo un problema, te levantas 8 veces con una sonrisa. ¡El que camina con el Eterno no se rinde!',
    verseRef: 'Proverbios 24:16',
    hebrewCheer: 'לֹא לְוַתֵּר · ¡No te rindas!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-14',
    quote: 'Yeshúa también sonreía con sus amigos y enseñaba con historias divertidas (parábolas). ¡Aprender con alegría sí que es bíblico!',
    verseRef: 'Juan 15:11',
    hebrewCheer: 'שִׂמְחַת יֵשׁוּעַ · ¡Gozo completo!',
    mentionsYeshua: true
  },
  {
    id: 'jbc-15',
    quote: 'Abraham miró las estrellas y confió antes de tener la respuesta completa. Tú tampoco necesitas ver todo el capítulo para dar el primer paso.',
    verseRef: 'Génesis 15:5–6',
    hebrewCheer: 'אֱמוּנָה · ¡Emuná (Fe fiel)!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-16',
    quote: 'Sé fiel en lo poquito (como practicar 5 ejercicios al día) y el Eterno te pondrá sobre lo mucho... ¡y con nota de oro!',
    verseRef: 'Mateo 25:21',
    hebrewCheer: 'נֶאֱמָן · ¡Fiel en lo pequeño!',
    mentionsYeshua: true
  },
  {
    id: 'jbc-17',
    quote: 'El principio de la sabiduría es respetar al Eterno; el segundo principio (muy útil) es leer bien la pregunta antes de marcar la A.',
    verseRef: 'Proverbios 9:10',
    hebrewCheer: 'רֵאשִׁית חָכְמָה · ¡Sabiduría!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-18',
    quote: 'No seas como el que lee el manual y lo guarda en la mochila: pon en práctica lo que aprendiste y verás cómo florece tu talento.',
    verseRef: 'Santiago 1:22',
    hebrewCheer: 'נַעֲשֶׂה וְנִשְׁמָע · ¡Haremos y oiremos!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-19',
    quote: 'Yeshúa dijo: "Dejen que los niños vengan a mí". Nunca eres demasiado joven para descubrir maravillas en la ciencia, los idiomas y la Torá.',
    verseRef: 'Mateo 19:14',
    hebrewCheer: 'בְּרָכָה · ¡Berajá (Bendición)!',
    mentionsYeshua: true
  },
  {
    id: 'jbc-20',
    quote: 'Cada mañana son nuevas las misericordias del Eterno... ¡así que si ayer te confundiste con los moles, hoy tienes borrón y cuenta nueva!',
    verseRef: 'Lamentaciones 3:22–23',
    hebrewCheer: 'חֶסֶד · ¡Jesed (Misericordia)!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-21',
    quote: 'El que espera en el Eterno corre y no se cansa, vuela como águila... ¡perfecto para sobrevivir a la semana de exámenes con paz!',
    verseRef: 'Isaías 40:31',
    hebrewCheer: 'כֹּחַ חָדָשׁ · ¡Nuevas fuerzas!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-22',
    quote: 'Yeshúa calmó la tormenta en el mar con una sola palabra; Él también puede calmar esos nervios antes de entrar a una prueba.',
    verseRef: 'Marcos 4:39',
    hebrewCheer: 'שָׁלוֹם בַּסְּעָרָה · ¡Paz en Yeshúa!',
    mentionsYeshua: true
  },
  {
    id: 'jbc-23',
    quote: 'Una respuesta amable apaga la ira... ¡y una sonrisa tuya en casa alegra más que encontrar un billete de Bs. 50 en la chamarra!',
    verseRef: 'Proverbios 15:1',
    hebrewCheer: 'טוֹב לֵב · ¡Corazón alegre!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-24',
    quote: 'Así como el maná caía fresco cada día, tu cerebro aprende mejor poquito a poquito cada mañana. ¡Celebra tu progreso de hoy!',
    verseRef: 'Éxodo 16:21',
    hebrewCheer: 'מָן יוֹמִי · ¡Pan de cada día!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-25',
    quote: 'Yeshúa multiplicó 5 panes y 2 peces para miles de personas; cuando le entregas tu pequeño esfuerzo, Él hace que rinda al máximo.',
    verseRef: 'Juan 6:9–11',
    hebrewCheer: 'יֵשׁוּעַ מַכְפִּיל · ¡Él multiplica!',
    mentionsYeshua: true
  },
  {
    id: 'jbc-26',
    quote: 'Alégrate siempre, ora sin cesar y da gracias en todo... ¡sí, incluso después de despejar una ecuación larga y comprobarla!',
    verseRef: '1 Tesalonicenses 5:16–18',
    hebrewCheer: 'תּוֹדָה רַבָּה · ¡Todá Rabá!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-27',
    quote: 'Mejor es un buen nombre que muchas riquezas: que hoy te conozcan por tu honestidad, tu esfuerzo y tu buen humor en el colegio.',
    verseRef: 'Proverbios 22:1',
    hebrewCheer: 'שֵׁם טוֹב · ¡Buen nombre!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-28',
    quote: 'El Eterno te creó con propósito y diseño genial (¡ni la célula más pequeña es un accidente!). Hoy diste un paso más hacia tu llamado.',
    verseRef: 'Salmos 139:14',
    hebrewCheer: 'נִפְלָא · ¡Asombrosa creación!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-29',
    quote: 'Yeshúa nos invita a tener fe como un granito de mostaza: chiquita al empezar, pero capaz de mover montañas de dudas.',
    verseRef: 'Mateo 17:20',
    hebrewCheer: 'אֱמוּנָה חַיָּה · ¡Fe en Yeshúa!',
    mentionsYeshua: true
  },
  {
    id: 'jbc-30',
    quote: 'Guarda tu corazón con toda diligencia porque de él mana la vida... y guarda también tu fórmula en un recuadro para no perderla.',
    verseRef: 'Proverbios 4:23',
    hebrewCheer: 'לֵב שָׂמֵחַ · ¡Corazón guardado!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-31',
    quote: 'No importa si hoy te sentiste un poquito lento: hasta la hormiga es súper sabia porque avanza constante y nunca deja de trabajar.',
    verseRef: 'Proverbios 6:6',
    hebrewCheer: 'הַתְמָדָה · ¡Constancia!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-32',
    quote: 'Yeshúa es el Buen Pastor que conoce tu nombre; Él se alegra con cada victoria tuya, ¡desde sumar bien hasta leer tus primeras palabras en hebreo!',
    verseRef: 'Juan 10:14',
    hebrewCheer: 'רוֹעֶה טוֹב · ¡Buen Pastor!',
    mentionsYeshua: true
  },
  {
    id: 'jbc-33',
    quote: 'Como el hierro afila al hierro, así un buen compañero y una buena pregunta afilan tu mente. ¡Jazak Ve\'ematz para todo tu día!',
    verseRef: 'Proverbios 27:17',
    hebrewCheer: 'חֲזַק וֶאֱמָץ · ¡Ánimo y valor!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-34',
    quote: 'Que el Eterno te bendiga y te guarde, haga resplandecer Su rostro sobre ti y te dé Shalom... ¡y un recreo muy feliz!',
    verseRef: 'Números 6:24–26',
    hebrewCheer: 'שָׁלוֹם עֲלֵיכֶם · ¡Shalom Aleijem!',
    mentionsYeshua: false
  },
  {
    id: 'jbc-35',
    quote: 'Con Yeshúa construyes tu vida sobre la roca firme: cuando vienen los vientos de los exámenes, tu casa no se tambalea.',
    verseRef: 'Mateo 7:24–25',
    hebrewCheer: 'סֶלַע · ¡Roca firme!',
    mentionsYeshua: true
  },
  {
    id: 'jbc-36',
    quote: '¡L\'Jaim por tu esfuerzo! Disfruta aprender, ayuda a alguien hoy y recuerda que Yeshúa camina contigo en cada materia y en cada sonrisa.',
    verseRef: 'Romanos 15:13',
    hebrewCheer: 'לְחַיִּים · ¡L\'Jaim (Por la vida)!',
    mentionsYeshua: true
  }
];

function hashSeed(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

const LAST_CLOSING_STORAGE_KEY = 'selah_joyful_closing_last_idx_v1';
const CUSTOM_CLOSINGS_STORAGE_KEY = 'selah_joyful_closings_custom_v1';
const SUPABASE_TABLE = 'versos_gozosos_cierre';

let memoryLastClosingIdx = -1;
let memoryCustomClosings: ReadonlyArray<JoyfulBiblicalClosing> | null = null;
let cloudSyncPromise: Promise<{
  readonly items: ReadonlyArray<JoyfulBiblicalClosing>;
  readonly source: 'SUPABASE' | 'LOCAL';
  readonly warning?: string;
}> | null = null;
let hasSyncedOnce = false;

function readCustomClosings(): ReadonlyArray<JoyfulBiblicalClosing> | null {
  if (memoryCustomClosings !== null) {
    return memoryCustomClosings;
  }
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(CUSTOM_CLOSINGS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          memoryCustomClosings = parsed;
          return parsed;
        }
      }
    }
  } catch {
    // Ignorar errores de parseo o almacenamiento restringido
  }
  return null;
}

function writeCustomClosings(items: ReadonlyArray<JoyfulBiblicalClosing> | null): void {
  memoryCustomClosings = items;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      if (items === null) {
        window.localStorage.removeItem(CUSTOM_CLOSINGS_STORAGE_KEY);
      } else {
        window.localStorage.setItem(CUSTOM_CLOSINGS_STORAGE_KEY, JSON.stringify(items));
      }
    }
  } catch {
    // Ignorar errores de cuota o modo privado
  }
}

function mapRowToClosing(row: VersoGozosoRow): JoyfulBiblicalClosing {
  return {
    id: row.id,
    quote: row.frase,
    verseRef: row.cita_biblica,
    hebrewCheer: row.saludo_hebreo,
    mentionsYeshua: Boolean(row.menciona_yeshua),
    isActive: row.activo !== false
  };
}

function mapClosingToRow(entry: JoyfulBiblicalClosing, orderIndex: number): VersoGozosoRow {
  return {
    id: entry.id,
    frase: entry.quote.trim(),
    cita_biblica: entry.verseRef.trim(),
    saludo_hebreo: entry.hebrewCheer.trim(),
    menciona_yeshua: Boolean(entry.mentionsYeshua),
    activo: entry.isActive !== false,
    orden: orderIndex
  };
}

function readLastClosingIndex(maxLength: number): number {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(LAST_CLOSING_STORAGE_KEY);
      if (raw !== null) {
        const parsed = Number.parseInt(raw, 10);
        if (Number.isInteger(parsed) && parsed >= 0 && parsed < maxLength) {
          return parsed;
        }
      }
    }
  } catch {
    // Fallback en memoria cuando localStorage no está disponible
  }
  return memoryLastClosingIdx >= 0 && memoryLastClosingIdx < maxLength ? memoryLastClosingIdx : -1;
}

function writeLastClosingIndex(idx: number): void {
  memoryLastClosingIdx = idx;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(LAST_CLOSING_STORAGE_KEY, String(idx));
    }
  } catch {
    // Ignorar errores de cuota o modo privado
  }
}

export const JoyfulBiblicalClosingService = {
  getAllClosings(): ReadonlyArray<JoyfulBiblicalClosing> {
    return readCustomClosings() ?? JOYFUL_BIBLICAL_CLOSINGS;
  },

  getActiveClosings(): ReadonlyArray<JoyfulBiblicalClosing> {
    const all = this.getAllClosings();
    const active = all.filter(item => item.isActive !== false);
    return active.length > 0 ? active : JOYFUL_BIBLICAL_CLOSINGS;
  },

  async syncFromCloud(force: boolean = false): Promise<{
    readonly items: ReadonlyArray<JoyfulBiblicalClosing>;
    readonly source: 'SUPABASE' | 'LOCAL';
    readonly warning?: string;
  }> {
    if (!force && hasSyncedOnce) {
      return { items: this.getAllClosings(), source: 'LOCAL' };
    }
    if (!force && cloudSyncPromise) {
      return cloudSyncPromise;
    }

    const runner = async (): Promise<{
      readonly items: ReadonlyArray<JoyfulBiblicalClosing>;
      readonly source: 'SUPABASE' | 'LOCAL';
      readonly warning?: string;
    }> => {
      const client = supabaseWrapper.getClient();
      if (!client) {
        return {
          items: this.getAllClosings(),
          source: 'LOCAL',
          warning: 'Supabase no está configurado; usando versos locales.'
        };
      }

      const { data, error } = await client
        .from(SUPABASE_TABLE)
        .select('id, frase, cita_biblica, saludo_hebreo, menciona_yeshua, activo, orden')
        .order('orden', { ascending: true })
        .order('id', { ascending: true });

      if (error) {
        return {
          items: this.getAllClosings(),
          source: 'LOCAL',
          warning: `No se pudo leer ${SUPABASE_TABLE}: ${error.message}`
        };
      }

      hasSyncedOnce = true;
      const rows = (data ?? []) as ReadonlyArray<VersoGozosoRow>;
      if (rows.length === 0) {
        return {
          items: this.getAllClosings(),
          source: 'LOCAL',
          warning: 'La tabla está vacía en Supabase. Puedes subir los 36 versos base con un clic.'
        };
      }

      const mapped = rows.map(mapRowToClosing);
      writeCustomClosings(mapped);
      return { items: mapped, source: 'SUPABASE' };
    };

    cloudSyncPromise = runner();
    try {
      return await cloudSyncPromise;
    } finally {
      cloudSyncPromise = null;
    }
  },

  async saveClosing(entry: JoyfulBiblicalClosing): Promise<{
    readonly ok: boolean;
    readonly syncedToCloud: boolean;
    readonly message: string;
  }> {
    const cleanQuote = entry.quote.trim();
    const cleanRef = entry.verseRef.trim();
    const cleanCheer = entry.hebrewCheer.trim();
    if (!cleanQuote || !cleanRef || !cleanCheer) {
      return {
        ok: false,
        syncedToCloud: false,
        message: 'Completa la frase, la cita bíblica y el saludo hebreo antes de guardar.'
      };
    }

    const normalized: JoyfulBiblicalClosing = {
      id: entry.id.trim() || `jbc-${Date.now().toString(36)}`,
      quote: cleanQuote,
      verseRef: cleanRef,
      hebrewCheer: cleanCheer,
      mentionsYeshua: Boolean(entry.mentionsYeshua),
      isActive: entry.isActive !== false
    };

    const current = [...this.getAllClosings()];
    const existingIdx = current.findIndex(item => item.id === normalized.id);
    const updated =
      existingIdx >= 0
        ? current.map((item, idx) => (idx === existingIdx ? normalized : item))
        : [...current, normalized];
    const orderIdx = existingIdx >= 0 ? existingIdx : updated.length - 1;
    writeCustomClosings(updated);

    const client = supabaseWrapper.getClient();
    if (!client) {
      return {
        ok: true,
        syncedToCloud: false,
        message: 'Guardado en modo local (Supabase no está conectado).'
      };
    }

    const { error } = await client.from(SUPABASE_TABLE).upsert({
      ...mapClosingToRow(normalized, orderIdx),
      fecha_actualizacion: new Date().toISOString()
    });

    if (error) {
      return {
        ok: true,
        syncedToCloud: false,
        message: `Guardado localmente, pero falló Supabase: ${error.message}`
      };
    }

    return {
      ok: true,
      syncedToCloud: true,
      message: 'Verso guardado y sincronizado en Supabase.'
    };
  },

  async deleteClosing(id: string): Promise<{
    readonly ok: boolean;
    readonly syncedToCloud: boolean;
    readonly message: string;
  }> {
    const current = this.getAllClosings();
    const updated = current.filter(item => item.id !== id);
    writeCustomClosings(updated);

    const client = supabaseWrapper.getClient();
    if (!client) {
      return {
        ok: true,
        syncedToCloud: false,
        message: 'Verso eliminado en modo local.'
      };
    }

    const { error } = await client.from(SUPABASE_TABLE).delete().eq('id', id);
    if (error) {
      return {
        ok: true,
        syncedToCloud: false,
        message: `Eliminado localmente, pero falló Supabase: ${error.message}`
      };
    }

    return {
      ok: true,
      syncedToCloud: true,
      message: 'Verso eliminado de Supabase y del catálogo local.'
    };
  },

  async seedDefaultsToCloud(): Promise<{
    readonly ok: boolean;
    readonly count: number;
    readonly message: string;
  }> {
    const client = supabaseWrapper.getClient();
    if (!client) {
      return {
        ok: false,
        count: 0,
        message: 'Supabase no está configurado en este entorno.'
      };
    }

    const nowIso = new Date().toISOString();
    const payload = JOYFUL_BIBLICAL_CLOSINGS.map((entry, idx) => ({
      ...mapClosingToRow(entry, idx),
      fecha_actualizacion: nowIso
    }));

    const { error } = await client.from(SUPABASE_TABLE).upsert(payload);
    if (error) {
      return {
        ok: false,
        count: 0,
        message: `Error al subir los versos base: ${error.message}`
      };
    }

    writeCustomClosings(JOYFUL_BIBLICAL_CLOSINGS.map(item => ({ ...item, isActive: true })));
    hasSyncedOnce = true;
    return {
      ok: true,
      count: payload.length,
      message: `Se subieron ${payload.length} versos base a Supabase correctamente.`
    };
  },

  resetLocalToDefaults(): ReadonlyArray<JoyfulBiblicalClosing> {
    writeCustomClosings(null);
    return JOYFUL_BIBLICAL_CLOSINGS;
  }
};

/**
 * Selecciona una frase bíblica gozosa de manera determinística usando una semilla.
 * Permite rotar la frase con `offset` sin mutar el banco original.
 */
export function getJoyfulBiblicalClosing(
  seedKey: string,
  offset: number = 0
): JoyfulBiblicalClosing {
  const pool = JoyfulBiblicalClosingService.getActiveClosings();
  const normalized = (seedKey || 'selah').trim();
  const baseIndex = hashSeed(normalized) % pool.length;
  const safeOffset = Number.isFinite(offset) ? Math.floor(Math.abs(offset)) : 0;
  const finalIndex = (baseIndex + safeOffset) % pool.length;
  return pool[finalIndex];
}

/**
 * Devuelve una frase bíblica gozosa distinta a la última mostrada (y a `excludeId`),
 * persistiendo el índice para que cambie SIEMPRE en cada finalización incluso si se repite
 * el mismo tema o se recarga la página.
 */
export function getNextJoyfulBiblicalClosing(excludeId?: string): JoyfulBiblicalClosing {
  const active = JoyfulBiblicalClosingService.getActiveClosings();
  const total = active.length;
  const lastIdx = readLastClosingIndex(total);
  const excludeIdx = excludeId
    ? active.findIndex(item => item.id === excludeId)
    : -1;

  const candidates: number[] = [];
  for (let i = 0; i < total; i++) {
    if (i !== lastIdx && i !== excludeIdx) {
      candidates.push(i);
    }
  }

  const pool = candidates.length > 0 ? candidates : Array.from({ length: total }, (_, i) => i);
  const nextIdx = pool[Math.floor(Math.random() * pool.length)];
  writeLastClosingIndex(nextIdx);
  return active[nextIdx];
}
