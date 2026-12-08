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
