/**
 * Catálogo canónico de Osteología Humana y Mnemotecnias Médicas (Bolivia: UMSA, UMSS, UAGRM, USFX, UTO).
 * Separación de responsabilidades: solo datos inmutables para el Atlas Óseo de Bolsillo y Entrenador 5s.
 */

export type BoneRegionId =
  | 'CRANEO'
  | 'CARA'
  | 'COLUMNA'
  | 'TORAX'
  | 'EXTREMIDAD_SUP'
  | 'EXTREMIDAD_INF';

export interface AnatomyBoneItem {
  readonly id: string;
  readonly name: string;
  readonly region: BoneRegionId;
  readonly regionLabel: string;
  readonly count: string;
  readonly boneType: 'Largo' | 'Corto' | 'Plano' | 'Irregular' | 'Sesamoideo';
  readonly keyExamFact: string;
  readonly trapNote: string;
  readonly svgRecipe: string;
}

export interface MedicalMnemonicCard {
  readonly id: string;
  readonly category: 'NEURO' | 'OSTEOLOGIA' | 'BIOQUIMICA' | 'HEMATOLOGIA';
  readonly title: string;
  readonly mnemonic: string;
  readonly breakdown: string;
  readonly examTip: string;
}

export const ANATOMY_BONES_CATALOG: ReadonlyArray<AnatomyBoneItem> = [
  {
    id: 'frontal',
    name: 'Frontal',
    region: 'CRANEO',
    regionLabel: 'Cráneo (8)',
    count: '1 (impar)',
    boneType: 'Plano',
    keyExamFact: 'Forma la frente, el techo de las órbitas y aloja los senos frontales.',
    trapNote: 'Es impar en el adulto (la sutura metópica se osifica en la infancia).',
    svgRecipe: 'svg://bio-skull?highlight=frontal'
  },
  {
    id: 'parietal',
    name: 'Parietal',
    region: 'CRANEO',
    regionLabel: 'Cráneo (8)',
    count: '2 (pares)',
    boneType: 'Plano',
    keyExamFact: 'Forman la bóveda superior y lateral del cráneo; se unen por la sutura sagital.',
    trapNote: 'Junto al temporal son los únicos huesos PARES del neurocráneo.',
    svgRecipe: 'svg://bio-skull?highlight=parietal'
  },
  {
    id: 'temporal',
    name: 'Temporal',
    region: 'CRANEO',
    regionLabel: 'Cráneo (8)',
    count: '2 (pares)',
    boneType: 'Irregular',
    keyExamFact: 'Aloja el oído medio e interno (martillo, yunque, estribo) y el conducto auditivo externo.',
    trapNote: 'Se articula con la mandíbula formando la ATM (articulación temporomandibular).',
    svgRecipe: 'svg://bio-skull?highlight=temporal'
  },
  {
    id: 'occipital',
    name: 'Occipital',
    region: 'CRANEO',
    regionLabel: 'Cráneo (8)',
    count: '1 (impar)',
    boneType: 'Plano',
    keyExamFact: 'Contiene el foramen magno (paso del bulbo raquídeo) y cóndilos que articulan con el Atlas (C1).',
    trapNote: 'No confundir foramen magno (occipital) con silla turca (esfenoides).',
    svgRecipe: 'svg://bio-skull?highlight=occipital'
  },
  {
    id: 'esfenoides',
    name: 'Esfenoides',
    region: 'CRANEO',
    regionLabel: 'Cráneo (8)',
    count: '1 (impar)',
    boneType: 'Irregular',
    keyExamFact: 'Forma de murciélago; aloja la silla turca (hipófisis) y se articula con todos los huesos del cráneo.',
    trapNote: 'Pregunta estrella en UMSA/UMSS: "piedra angular de la base del cráneo".',
    svgRecipe: 'svg://bio-skull?highlight=esfenoides'
  },
  {
    id: 'mandibula',
    name: 'Mandíbula (Maxilar Inferior)',
    region: 'CARA',
    regionLabel: 'Cara (14)',
    count: '1 (impar)',
    boneType: 'Irregular',
    keyExamFact: 'Único hueso MÓVIL de la cabeza; soporta los dientes inferiores.',
    trapNote: 'El maxilar superior es par y fijo; la mandíbula es impar y móvil.',
    svgRecipe: 'svg://bio-skull?highlight=mandibula'
  },
  {
    id: 'cervicales',
    name: 'Vértebras Cervicales (C1–C7)',
    region: 'COLUMNA',
    regionLabel: 'Columna (33)',
    count: '7 vértebras',
    boneType: 'Irregular',
    keyExamFact: 'C1 = Atlas (sin cuerpo, sostiene el cráneo); C2 = Axis (apófisis odontoides, permite rotar la cabeza).',
    trapNote: 'Son 7 vértebras cervicales, aunque existan 8 pares de nervios cervicales.',
    svgRecipe: 'svg://bio-spine?highlight=cervicales'
  },
  {
    id: 'toracicas',
    name: 'Vértebras Torácicas / Dorsales (T1–T12)',
    region: 'COLUMNA',
    regionLabel: 'Columna (33)',
    count: '12 vértebras',
    boneType: 'Irregular',
    keyExamFact: 'Presentan carillas articulares costales para los 12 pares de costillas.',
    trapNote: 'Regla 7-12-5: 12 torácicas = 12 pares de costillas.',
    svgRecipe: 'svg://bio-spine?highlight=toracicas'
  },
  {
    id: 'lumbares',
    name: 'Vértebras Lumbares (L1–L5)',
    region: 'COLUMNA',
    regionLabel: 'Columna (33)',
    count: '5 vértebras',
    boneType: 'Irregular',
    keyExamFact: 'Son las vértebras móviles más grandes y robustas porque soportan el mayor peso corporal.',
    trapNote: 'No tienen carillas costales ni agujeros transversos.',
    svgRecipe: 'svg://bio-spine?highlight=lumbares'
  },
  {
    id: 'costillas-esternon',
    name: 'Esternón y Costillas (12 pares)',
    region: 'TORAX',
    regionLabel: 'Tórax (25)',
    count: '1 esternón + 24 costillas',
    boneType: 'Plano',
    keyExamFact: '7 pares verdaderas (1–7), 3 pares falsas (8–10) y 2 pares flotantes (11–12).',
    trapNote: 'Las costillas flotantes (11 y 12) NO se unen al esternón por delante.',
    svgRecipe: 'svg://bio-spine?highlight=toracicas'
  },
  {
    id: 'humero-radio-cubito',
    name: 'Húmero, Radio y Cúbito',
    region: 'EXTREMIDAD_SUP',
    regionLabel: 'Miembro Superior',
    count: 'Brazo y antebrazo',
    boneType: 'Largo',
    keyExamFact: 'En posición anatómica el RADIO está hacia afuera (pulgar) y el CÚBITO hacia adentro (meñique).',
    trapNote: 'Mnemotecnia: "La antena de la RADIO es el dedo pulgar".',
    svgRecipe: 'svg://bio-long-bone?highlight=diafisis'
  },
  {
    id: 'femur-tibia-rotula',
    name: 'Fémur, Rótula, Tibia y Peroné',
    region: 'EXTREMIDAD_INF',
    regionLabel: 'Miembro Inferior',
    count: 'Muslo y pierna',
    boneType: 'Largo',
    keyExamFact: 'El FÉMUR es el hueso más largo y fuerte del cuerpo; la RÓTULA es el mayor hueso sesamoideo; la TIBIA es medial y el PERONÉ lateral.',
    trapNote: 'El peroné (fíbula) NO soporta el peso principal ni forma parte directa de la articulación de la rodilla.',
    svgRecipe: 'svg://bio-long-bone?highlight=epifisis'
  }
];

export const MEDICAL_MNEMONICS_PACK: ReadonlyArray<MedicalMnemonicCard> = [
  {
    id: 'mnem-pares-craneales',
    category: 'NEURO',
    title: 'Los 12 Pares Craneales (I al XII)',
    mnemonic: 'Oh, Oh, Mamá, Papá, Traigo Mini Falda, Ahora Glúteos Van Estar Helados',
    breakdown:
      'I Olfatorio · II Óptico · III Oculomotor (Motor Ocular Común) · IV Patético (Troclear) · V Trigémino · VI Motor Ocular Externo (Abducens) · VII Facial · VIII Auditivo (Vestibulococlear) · IX Glosofaríngeo · X Vago (Neumogástrico) · XI Espinal (Accesorio) · XII Hipogloso.',
    examTip: 'El par X (Vago) inerva vísceras torácicas y abdominales; el V (Trigémino) da sensibilidad facial.'
  },
  {
    id: 'mnem-columna-7-12-5',
    category: 'OSTEOLOGIA',
    title: 'Fórmula de la Columna Vertebral',
    mnemonic: 'Horarios de comida: 7 a.m. · 12 p.m. · 5 p.m.',
    breakdown: '7 Cervicales (C1–C7) · 12 Torácicas/Dorsales (T1–T12) · 5 Lumbares (L1–L5) + Sacro (5 fusionadas) + Coxis (4 fusionadas) = 33 vértebras.',
    examTip: 'C1 = Atlas (sostiene la cabeza); C2 = Axis (eje de rotación).'
  },
  {
    id: 'mnem-carpo-8',
    category: 'OSTEOLOGIA',
    title: 'Los 8 Huesos del Carpo (Muñeca)',
    mnemonic: 'Es Se Pi Pi · Tra Tra Gran Gan',
    breakdown:
      'Fila proximal (lateral a medial): Escafoides, Semilunar, Piramidal, Pisiforme. Fila distal: Trapecio, Trapezoide, Grande, Ganchoso.',
    examTip: 'El escafoides es el hueso del carpo que más se fractura al caer apoyando la mano.'
  },
  {
    id: 'mnem-vitaminas-adek',
    category: 'BIOQUIMICA',
    title: 'Vitaminas Liposolubles vs. Hidrosolubles',
    mnemonic: 'Liposolubles: K-E-D-A (se "queda" en la grasa)',
    breakdown:
      'Liposolubles (A, D, E, K): se almacenan en tejido adiposo e hígado. Hidrosolubles (Complejo B y Vitamina C): se eliminan por orina si hay exceso.',
    examTip: 'Vitamina K = coagulación; Vitamina D = absorción de calcio óseo; Vitamina A = visión (rodopsina).'
  },
  {
    id: 'mnem-abo-rh',
    category: 'HEMATOLOGIA',
    title: 'Compatibilidad Sanguínea (ABO y Rh)',
    mnemonic: 'O− Donador Universal · AB+ Receptor Universal',
    breakdown:
      'Grupo O− no tiene antígenos A, B ni Rh en sus glóbulos rojos (no provoca rechazo). Grupo AB+ tiene antígenos A, B y Rh y NO tiene anticuerpos plasmáticos contra ellos.',
    examTip: 'En eritroblastosis fetal: madre Rh− con segundo hijo Rh+.'
  }
];

export type AnatomyBodySystemId =
  | 'NERVIOSO'
  | 'RESPIRATORIO'
  | 'CARDIOVASCULAR'
  | 'DIGESTIVO'
  | 'RENAL'
  | 'OSEO_MUSCULAR';

export interface AnatomyOrganItem {
  readonly id: string;
  readonly name: string;
  readonly system: AnatomyBodySystemId;
  readonly systemLabel: string;
  readonly colorHex: string;
  readonly functionSummary: string;
  readonly keyExamFact: string;
  readonly trapNote: string;
}

export interface AnatomyQuizQuestion {
  readonly id: string;
  readonly organId: string;
  readonly question: string;
  readonly options: ReadonlyArray<string>;
  readonly correctIndex: number;
  readonly explanation: string;
}

/**
 * Mapa interactivo de órganos y sistemas inspirado en atlas abiertos SVG de GitHub
 * (eMahtab/human-anatomy, Z-Anatomy).
 */
export const ANATOMY_BODY_ORGANS_CATALOG: ReadonlyArray<AnatomyOrganItem> = [
  {
    id: 'cerebro',
    name: 'Encéfalo y Cerebro',
    system: 'NERVIOSO',
    systemLabel: 'Sistema Nervioso',
    colorHex: '#8B5CF6',
    functionSummary: 'Centro de control consciente, memoria, lenguaje, coordinación (cerebelo) y funciones vitales (bulbo raquídeo).',
    keyExamFact: 'La unidad funcional es la NEURONA; el bulbo raquídeo controla respiración y ritmo cardíaco.',
    trapNote: 'No confundir Neurona (sistema nervioso) con Nefrona (unidad del riñón).'
  },
  {
    id: 'pulmones',
    name: 'Pulmones y Alvéolos',
    system: 'RESPIRATORIO',
    systemLabel: 'Sistema Respiratorio',
    colorHex: '#0EA5E9',
    functionSummary: 'Realizan la hematosis (intercambio de O₂ y CO₂ entre el aire alveolar y la sangre capilar).',
    keyExamFact: 'El pulmón derecho tiene 3 lóbulos y el izquierdo 2 (por la escotadura cardíaca).',
    trapNote: 'El intercambio gaseoso ocurre en los ALVÉOLOS, no en los bronquios ni en la tráquea.'
  },
  {
    id: 'corazon',
    name: 'Corazón (4 Cavidades)',
    system: 'CARDIOVASCULAR',
    systemLabel: 'Sistema Cardiovascular',
    colorHex: '#EF4444',
    functionSummary: 'Bomba muscular de 4 cavidades (2 aurículas y 2 ventrículos) que impulsa sangre por arterias y recibe por venas.',
    keyExamFact: 'El ventrículo izquierdo tiene la pared más gruesa porque bombea sangre a todo el cuerpo vía aorta.',
    trapNote: 'Arterias SALEN del corazón; Venas REGRESAN al corazón (sin importar si llevan O₂ o CO₂).'
  },
  {
    id: 'higado',
    name: 'Hígado y Vesícula Biliar',
    system: 'DIGESTIVO',
    systemLabel: 'Sistema Digestivo',
    colorHex: '#B45309',
    functionSummary: 'Glándula anexa mayor del cuerpo: produce bilis (emulsiona grasas), almacena glucógeno y desintoxica la sangre.',
    keyExamFact: 'El hígado FABRICA la bilis; la vesícula biliar solo la ALMACENA y concentra.',
    trapNote: 'La bilis NO contiene enzimas digestivas; emulsiona grasas mecánicamente.'
  },
  {
    id: 'estomago',
    name: 'Estómago (Quimo)',
    system: 'DIGESTIVO',
    systemLabel: 'Sistema Digestivo',
    colorHex: '#F59E0B',
    functionSummary: 'Mezcla el bolo alimenticio con ácido clorhídrico (HCl) y pepsina para iniciar la digestión de proteínas.',
    keyExamFact: 'El pH ácido (1.5–2.5) activa el pepsinógeno en pepsina y destruye bacterias.',
    trapNote: 'La mayor absorción de nutrientes NO ocurre en el estómago, sino en el intestino delgado.'
  },
  {
    id: 'intestinos',
    name: 'Intestino Delgado y Grueso',
    system: 'DIGESTIVO',
    systemLabel: 'Sistema Digestivo',
    colorHex: '#EC4899',
    functionSummary: 'Intestino delgado (duodeno, yeyuno, íleon) absorbe nutrientes mediante vellosidades; el grueso absorbe agua.',
    keyExamFact: 'Las vellosidades y microvellosidades multiplican la superficie de absorción intestinal.',
    trapNote: 'Delgado = nutrientes; Grueso = agua, electrolitos y formación de heces.'
  },
  {
    id: 'rinones',
    name: 'Riñones y Nefronas',
    system: 'RENAL',
    systemLabel: 'Sistema Excretor / Renal',
    colorHex: '#14B8A6',
    functionSummary: 'Filtran la sangre, regulan el equilibrio hídrico y pH, y eliminan urea y desechos en forma de orina.',
    keyExamFact: 'Cada riñón posee ~1 millón de NEFRONAS (unidad anatómica y funcional renal).',
    trapNote: 'Los uréteres llevan orina del riñón a la vejiga; la uretra la expulsa al exterior.'
  },
  {
    id: 'columna',
    name: 'Columna Vertebral (33 Vértebras)',
    system: 'OSEO_MUSCULAR',
    systemLabel: 'Sistema Osteomuscular',
    colorHex: '#64748B',
    functionSummary: 'Sostiene el tronco, protege la médula espinal y permite la flexión y rotación de la cabeza (C1 Atlas, C2 Axis).',
    keyExamFact: 'Fórmula: 7 Cervicales · 12 Torácicas · 5 Lumbares + Sacro + Coxis = 33 vértebras.',
    trapNote: 'Las vértebras lumbares son las más grandes porque soportan mayor carga.'
  },
  {
    id: 'humero',
    name: 'Húmero y Bíceps (Miembro Sup.)',
    system: 'OSEO_MUSCULAR',
    systemLabel: 'Sistema Osteomuscular',
    colorHex: '#6366F1',
    functionSummary: 'Hueso largo del brazo que articula con escápula (hombro) y radio/cúbito (codo), movido por bíceps y tríceps.',
    keyExamFact: 'La contracción muscular ocurre por deslizamiento de filamentos de ACTINA y MIOSINA usando ATP.',
    trapNote: 'Los TENDONES unen músculo con hueso; los LIGAMENTOS unen hueso con hueso.'
  },
  {
    id: 'femur',
    name: 'Fémur y Cuádriceps (Miembro Inf.)',
    system: 'OSEO_MUSCULAR',
    systemLabel: 'Sistema Osteomuscular',
    colorHex: '#10B981',
    functionSummary: 'El hueso más largo y resistente del cuerpo humano; soporta el peso corporal junto a tibia y cuádriceps.',
    keyExamFact: 'La cabeza del fémur articula con el acetábulo de la pelvis (cadera); la rótula protege la rodilla.',
    trapNote: 'La tibia soporta el peso en la pierna (medial); el peroné es lateral y delgado.'
  }
];

export const ANATOMY_QUIZ_BANK: ReadonlyArray<AnatomyQuizQuestion> = [
  {
    id: 'aq-1',
    organId: 'esfenoides',
    question: '¿Qué hueso del cráneo tiene forma de murciélago y aloja la silla turca (hipófisis)?',
    options: ['Occipital', 'Esfenoides', 'Parietal', 'Frontal'],
    correctIndex: 1,
    explanation: 'El esfenoides es la piedra angular de la base del cráneo y aloja la glándula hipófisis en la silla turca.'
  },
  {
    id: 'aq-2',
    organId: 'corazon',
    question: '¿Qué vasos sanguíneos SIEMPRE salen del corazón (sin importar si llevan sangre con O₂ o CO₂)?',
    options: ['Venas', 'Arterias', 'Capilares linfáticos', 'Vénulas'],
    correctIndex: 1,
    explanation: 'Por definición anatómica, las arterias salen del corazón y las venas regresan a él.'
  },
  {
    id: 'aq-3',
    organId: 'pulmones',
    question: '¿En qué estructura microscópica de los pulmones ocurre el intercambio de O₂ y CO₂?',
    options: ['Tráquea', 'Bronquiolos primarios', 'Alvéolos pulmonares', 'Pleura parietal'],
    correctIndex: 2,
    explanation: 'La hematosis se realiza a través de la membrana delgada de los alvéolos pulmonares.'
  },
  {
    id: 'aq-4',
    organId: 'rinones',
    question: '¿Cuál es la unidad anatómica y funcional del riñón encargada de filtrar la sangre?',
    options: ['Neurona', 'Nefrona', 'Alvéolo', 'Hepatocito'],
    correctIndex: 1,
    explanation: 'La nefrona filtra el plasma y forma la orina; la neurona pertenece al sistema nervioso.'
  },
  {
    id: 'aq-5',
    organId: 'higado',
    question: '¿Qué órgano FABRICA la bilis para emulsionar grasas (mientras la vesícula solo la almacena)?',
    options: ['Páncreas', 'Hígado', 'Estómago', 'Bazo'],
    correctIndex: 1,
    explanation: 'El hígado sintetiza la bilis; la vesícula biliar la almacena y concentra.'
  },
  {
    id: 'aq-6',
    organId: 'intestinos',
    question: '¿Dónde se realiza la mayor absorción de nutrientes hacia la sangre?',
    options: ['Estómago', 'Intestino delgado', 'Esófago', 'Intestino grueso'],
    correctIndex: 1,
    explanation: 'Las vellosidades del intestino delgado absorben glucosa, aminoácidos y lípidos.'
  },
  {
    id: 'aq-7',
    organId: 'columna',
    question: '¿Cuántas vértebras cervicales, torácicas y lumbares tiene el ser humano?',
    options: ['5 C · 12 T · 7 L', '7 C · 12 T · 5 L', '7 C · 10 T · 5 L', '8 C · 12 T · 5 L'],
    correctIndex: 1,
    explanation: 'Regla 7-12-5: 7 cervicales, 12 torácicas y 5 lumbares.'
  },
  {
    id: 'aq-8',
    organId: 'humero',
    question: '¿Qué estructura anatómica conecta un MÚSCULO con un HUESO?',
    options: ['Ligamento', 'Tendón', 'Cartílago hialino', 'Menisco'],
    correctIndex: 1,
    explanation: 'Los tendones unen músculo con hueso; los ligamentos unen hueso con hueso.'
  },
  {
    id: 'aq-9',
    organId: 'femur',
    question: '¿Cuál es el hueso más largo y resistente del cuerpo humano y el mayor sesamoideo?',
    options: ['Tibia y escafoides', 'Fémur y rótula', 'Húmero y pisiforme', 'Peroné y calcáneo'],
    correctIndex: 1,
    explanation: 'El fémur es el hueso largo de mayor longitud; la rótula (patela) es el mayor sesamoideo.'
  },
  {
    id: 'aq-10',
    organId: 'cerebro',
    question: '¿Qué parte del encéfalo regula funciones vitales involuntarias como la respiración y el latido?',
    options: ['Bulbo raquídeo', 'Cuerpo calloso', 'Lóbulo occipital', 'Hipocampo'],
    correctIndex: 0,
    explanation: 'El bulbo raquídeo (médula oblonga) controla centros cardiorrespiratorios vitales.'
  }
];
