import type { PredefinedTutorQuestion } from '../domain/services/socraticFaqTutorService';

export interface CampAzrielFaqEntry {
  readonly campId: string;
  readonly topicIds: ReadonlyArray<string>;
  readonly topicPrefixes: ReadonlyArray<string>;
  readonly faqs: ReadonlyArray<PredefinedTutorQuestion>;
}

/**
 * 18 dudas frecuentes curadas (3 por cada uno de los 6 campamentos de Biología)
 * para el Tutor Socrático Azriel ($0 tokens IA).
 */
export const BIOLOGY_CAMP_AZRIEL_FAQS: ReadonlyArray<CampAzrielFaqEntry> = [
  {
    campId: 'camp-bio-ecologia',
    topicIds: ['tema-niv-bio-niveles', 'tema-niv-bio-ecologia', 'tema-niv-bio-taxonomia', 'tema-niv-bio-evolucion'],
    topicPrefixes: ['lab-bio-ecologia', 'fam-niv-bio-ecologia'],
    faqs: [
      {
        id: 'azriel-bio-eco-1',
        label: '¿Cuál es la diferencia entre Población, Comunidad y Ecosistema?',
        category: 'ANALOGIA',
        keywords: ['poblacion', 'comunidad', 'ecosistema', 'especie', 'abiotico'],
        answerMarkdown:
          '- **Población** = 1 sola especie (todas las llamas de un cerro).\n- **Comunidad** = varias especies vivas juntas (llamas + zorros + pasto).\n- **Ecosistema** = Comunidad + factores **abióticos** (agua, suelo, clima).',
        tipText: 'Suma el ambiente físico (no vivo) para pasar de Comunidad a Ecosistema.'
      },
      {
        id: 'azriel-bio-eco-2',
        label: '¿Qué hacen los descomponedores en una cadena trófica?',
        category: 'SOLUCION',
        keywords: ['descomponedores', 'hongos', 'bacterias', 'cadena', 'trofica'],
        answerMarkdown:
          'Los **hongos y bacterias** reciclan la materia muerta y devuelven los nutrientes minerales al suelo para que las plantas (productores) vuelvan a crecer.',
        tipText: 'Solo cerca del 10% de la energía pasa de un eslabón al siguiente.'
      },
      {
        id: 'azriel-bio-eco-3',
        label: '¿En la selección natural siempre sobrevive el más fuerte?',
        category: 'ERROR_ELEGIDO',
        keywords: ['darwin', 'seleccion', 'natural', 'adaptacion', 'fuerte'],
        answerMarkdown:
          'No: sobrevive y deja más descendencia el organismo **mejor adaptado** a su ambiente (por ejemplo, camuflaje o mejor aprovechamiento del alimento).',
        tipText: 'Adaptación ≠ fuerza física.'
      }
    ]
  },
  {
    campId: 'camp-bio-escolar',
    topicIds: ['tema-niv-bio-proeu', 'tema-niv-bio-celula', 'tema-niv-bio-membrana', 'tema-niv-bio-energia'],
    topicPrefixes: ['lab-bio-escolar', 'fam-niv-bio-celula'],
    faqs: [
      {
        id: 'azriel-bio-cel-1',
        label: '¿Cómo diferencio una célula procariota de una eucariota?',
        category: 'TRUCO',
        keywords: ['procariota', 'eucariota', 'nucleo', 'bacteria', 'adn'],
        answerMarkdown:
          '- **Procariota** (bacterias): **NO** tiene núcleo definido (su ADN flota libre).\n- **Eucariota** (plantas, animales, hongos): **SÍ** tiene núcleo con membrana.',
        tipText: 'Ambas tienen membrana plasmática, citoplasma, ADN y ribosomas.'
      },
      {
        id: 'azriel-bio-cel-2',
        label: '¿Las plantas también tienen mitocondrias?',
        category: 'ERROR_ELEGIDO',
        keywords: ['mitocondria', 'cloroplasto', 'plantas', 'fotosintesis', 'atp'],
        answerMarkdown:
          '¡**SÍ**! Los cloroplastos fabrican glucosa con luz solar (fotosíntesis), pero las plantas **también** usan sus **mitocondrias** para convertir esa glucosa en energía ATP.',
        tipText: 'Mitocondria = central de ATP; Ribosoma = fábrica de proteínas.'
      },
      {
        id: 'azriel-bio-cel-3',
        label: '¿Cuándo un transporte celular gasta energía ATP?',
        category: 'SOLUCION',
        keywords: ['membrana', 'transporte', 'pasivo', 'activo', 'osmosis', 'atp'],
        answerMarkdown:
          '- **Pasivo** (difusión y **ósmosis** de agua): va a favor del gradiente, **sin ATP**.\n- **Activo** (bombas de iones): va contra corriente, **SÍ gasta ATP**.',
        tipText: 'Bajar en bici = pasivo; subir pedaleando = activo.'
      }
    ]
  },
  {
    campId: 'camp-bio-reproduccion',
    topicIds: ['tema-niv-bio-mitosis', 'tema-niv-bio-meiosis', 'tema-niv-bio-reproduccion'],
    topicPrefixes: ['lab-bio-reproduccion'],
    faqs: [
      {
        id: 'azriel-bio-rep-1',
        label: '¿Cómo no confundir Mitosis con Meiosis?',
        category: 'TRUCO',
        keywords: ['mitosis', 'meiosis', 'diploide', 'haploide', 'gametos', '46', '23'],
        answerMarkdown:
          '- **Mitosis** (células del cuerpo): produce **2 células idénticas** con **46 cromosomas** ($2n$).\n- **Meiosis** (gametos): produce **4 células distintas** con **23 cromosomas** ($n$).',
        tipText: 'Mitosis = crecer y curar heridas; Meiosis = formar óvulos y espermatozoides.'
      },
      {
        id: 'azriel-bio-rep-2',
        label: '¿Por qué los gametos solo tienen 23 cromosomas en vez de 46?',
        category: 'ANALOGIA',
        keywords: ['gameto', '23', '46', 'fecundacion', 'cigoto'],
        answerMarkdown:
          'Porque al unirse el óvulo ($23$) y el espermatozoide ($23$) en la fecundación suman **$23 + 23 = 46$** cromosomas exactos en el bebé.',
        tipText: 'n + n = 2n.'
      },
      {
        id: 'azriel-bio-rep-3',
        label: '¿Qué ventaja tiene la reproducción sexual sobre la asexual?',
        category: 'SOLUCION',
        keywords: ['sexual', 'asexual', 'clones', 'variabilidad'],
        answerMarkdown:
          'La reproducción **sexual** mezcla el ADN de dos progenitores, generando **variabilidad genética** (hijos únicos que se adaptan mejor a cambios).',
        tipText: 'La asexual es rápida pero produce clones.'
      }
    ]
  },
  {
    campId: 'camp-bio-genetica-anat',
    topicIds: ['tema-niv-bio-adn-base', 'tema-niv-bio-adn', 'tema-niv-bio-genetica', 'tema-niv-bio-herencia'],
    topicPrefixes: ['lab-bio-genetica', 'fam-niv-bio-punnett'],
    faqs: [
      {
        id: 'azriel-bio-gen-1',
        label: '¿Por qué en el ARN se usa U (Uracilo) en lugar de T (Timina)?',
        category: 'SOLUCION',
        keywords: ['adn', 'arn', 'transcripcion', 'uracilo', 'timina'],
        answerMarkdown:
          'En la transcripción a ARN mensajero nunca existe Timina (T):\n- **ADN**: A ↔ T, C ↔ G\n- **ARN**: A → **U**, T → A, C ↔ G',
        tipText: 'Ejemplo: TACGGA en ADN se transcribe a AUGCCU en ARN.'
      },
      {
        id: 'azriel-bio-gen-2',
        label: '¿Qué diferencia hay entre Genotipo y Fenotipo?',
        category: 'ERROR_ELEGIDO',
        keywords: ['genotipo', 'fenotipo', 'punnett', 'alelos', 'dominante'],
        answerMarkdown:
          '- **Genotipo** = las letras/genes (ej. $AA, Aa, aa$).\n- **Fenotipo** = el rasgo visible (ej. ojos oscuros, flor morada).',
        tipText: 'En Aa × Aa: 25% AA, 50% Aa, 25% aa.'
      },
      {
        id: 'azriel-bio-gen-3',
        label: '¿Quién es donante universal y quién es receptor universal en ABO?',
        category: 'TRUCO',
        keywords: ['sangre', 'abo', 'donante', 'receptor', 'codominancia', 'xx', 'xy'],
        answerMarkdown:
          '- **Grupo O** = Donante universal (recesivo $ii$).\n- **Grupo AB** = Receptor universal (codominancia $I^A I^B$).',
        tipText: 'En humanos, XX = mujer y XY = varón.'
      }
    ]
  },
  {
    campId: 'camp-bio-anatomia',
    topicIds: ['tema-niv-bio-huesos', 'tema-niv-bio-anatomia', 'tema-niv-bio-dig-exc', 'tema-niv-bio-musculos'],
    topicPrefixes: ['lab-bio-anatomia'],
    faqs: [
      {
        id: 'azriel-bio-ana-1',
        label: '¿Cuál es la diferencia entre arterias y venas?',
        category: 'TRUCO',
        keywords: ['arteria', 'vena', 'corazon', 'aorta', 'alveolo'],
        answerMarkdown:
          '- **Arterias**: **SALEN** del corazón (llevan sangre desde el corazón al cuerpo).\n- **Venas**: **REGRESAN** al corazón.',
        tipText: 'El intercambio de O₂ y CO₂ ocurre en los alvéolos pulmonares.'
      },
      {
        id: 'azriel-bio-ana-2',
        label: '¿Dónde se absorbe la mayoría de los nutrientes?',
        category: 'SOLUCION',
        keywords: ['digestivo', 'intestino', 'delgado', 'grueso', 'nutrientes'],
        answerMarkdown:
          'En el **intestino delgado** (mediante sus vellosidades). El **intestino grueso** absorbe principalmente agua y forma las heces.',
        tipText: 'El estómago tritura y digiere con jugos gástricos.'
      },
      {
        id: 'azriel-bio-ana-3',
        label: '¿Cómo no confundir Nefrona con Neurona?',
        category: 'ERROR_ELEGIDO',
        keywords: ['nefrona', 'neurona', 'rinon', 'hueso', 'femur'],
        answerMarkdown:
          '- **Nefrona** (con **F** de filtrar): unidad funcional del **riñón**.\n- **Neurona** (con **U** de unión nerviosa): célula del **cerebro y nervios**.',
        tipText: 'El fémur es el hueso más largo del cuerpo humano.'
      }
    ]
  },
  {
    campId: 'camp-bio-sistemas-control',
    topicIds: ['tema-niv-bio-nerv-end', 'tema-niv-bio-endocrino', 'tema-niv-bio-inmune'],
    topicPrefixes: ['lab-bio-sistemas-control'],
    faqs: [
      {
        id: 'azriel-bio-ctl-1',
        label: '¿Qué diferencia hay entre el sistema nervioso y el endocrino?',
        category: 'ANALOGIA',
        keywords: ['nervioso', 'endocrino', 'sinapsis', 'hormona', 'insulina'],
        answerMarkdown:
          '- **Nervioso**: mensajes **eléctricos ultrarrápidos** (neuronas + sinapsis).\n- **Endocrino**: mensajes **químicos** que viajan por la sangre (hormonas como la insulina).',
        tipText: 'El páncreas produce insulina para regular el azúcar en sangre.'
      },
      {
        id: 'azriel-bio-ctl-2',
        label: '¿Qué diferencia hay entre antígeno y anticuerpo?',
        category: 'SOLUCION',
        keywords: ['antigeno', 'anticuerpo', 'inmune', 'vacuna', 'linfocito'],
        answerMarkdown:
          '- **Antígeno**: el invasor o molécula extraña (virus, bacteria).\n- **Anticuerpo**: la proteína defensora que fabrican tus **linfocitos** para neutralizarlo.',
        tipText: 'Las vacunas entrenan tu memoria inmunitaria.'
      },
      {
        id: 'azriel-bio-ctl-3',
        label: '¿Por qué los antibióticos NO curan la gripe común?',
        category: 'ERROR_ELEGIDO',
        keywords: ['antibiotico', 'virus', 'bacteria', 'gripe', 'defensa'],
        answerMarkdown:
          'Porque los antibióticos solo destruyen **bacterias**. La gripe es causada por un **virus**, al que combate tu sistema inmunológico.',
        tipText: 'Vacunas = prevención frente a virus y bacterias.'
      }
    ]
  },
  {
    campId: 'camp-bio-botanica-micro',
    topicIds: ['tema-bio-botanica-partes', 'tema-bio-flores-semillas', 'tema-bio-hongos-protistas', 'tema-bio-virus-bacterias'],
    topicPrefixes: ['lab-bio-botanica'],
    faqs: [
      {
        id: 'azriel-bio-bot-1',
        label: '¿Cómo no confundir Xilema con Floema?',
        category: 'ANALOGIA',
        keywords: ['xilema', 'floema', 'agua', 'glucosa', 'savia'],
        answerMarkdown:
          '- **Xilema**: sube **agua y sales minerales** desde la raíz.\n- **Floema**: reparte la **glucosa** fabricada en las hojas al resto de la planta.',
        tipText: 'Xilema = agua; Floema = alimento.'
      },
      {
        id: 'azriel-bio-bot-2',
        label: '¿Por qué los hongos NO son plantas?',
        category: 'ERROR_ELEGIDO',
        keywords: ['hongo', 'fungi', 'quitina', 'celulosa', 'fotosintesis'],
        answerMarkdown:
          'Porque los hongos **no hacen fotosíntesis** (son heterótrofos por absorción) y su pared celular es de **quitina**, no de celulosa.',
        tipText: 'Reino Fungi = hifas, micelio y pared de quitina.'
      },
      {
        id: 'azriel-bio-bot-3',
        label: '¿Qué diferencia clave hay entre un virus y una bacteria?',
        category: 'SOLUCION',
        keywords: ['virus', 'bacteria', 'antibiotico', 'capside', 'huesped'],
        answerMarkdown:
          '- **Bacteria**: célula procariota viva (sí la matan los antibióticos).\n- **Virus**: partícula acelular (ADN/ARN + cápside) que necesita célula huésped (no responde a antibióticos).',
        tipText: 'Las vacunas previenen infecciones virales.'
      }
    ]
  },
  {
    campId: 'camp-bio-bioquimica-salud',
    topicIds: ['tema-bio-biomoleculas', 'tema-bio-ciclo-celular', 'tema-bio-biotecnologia', 'tema-bio-salud-enfermedades'],
    topicPrefixes: ['lab-bio-bioquimica'],
    faqs: [
      {
        id: 'azriel-bio-bioq-1',
        label: '¿Cuál es el monómero de cada biomolécula?',
        category: 'TRUCO',
        keywords: ['biomolecula', 'aminoacido', 'nucleotido', 'glucosa', 'enzima'],
        answerMarkdown:
          '- **Carbohidratos** → monosacáridos (glucosa)\n- **Proteínas / Enzimas** → **aminoácidos**\n- **ADN / ARN** → **nucleótidos**\n- **Lípidos** → ácidos grasos y glicerol',
        tipText: 'Las enzimas son proteínas que aceleran reacciones.'
      },
      {
        id: 'azriel-bio-bioq-2',
        label: '¿Para qué sirven la PCR y CRISPR-Cas9?',
        category: 'SOLUCION',
        keywords: ['pcr', 'crispr', 'transgenico', 'adn', 'biotecnologia'],
        answerMarkdown:
          '- **PCR**: fotocopiadora molecular que amplifica millones de copias de ADN.\n- **CRISPR-Cas9**: tijera molecular para editar genes con precisión.',
        tipText: 'Transgénico = organismo con un gen de otra especie.'
      },
      {
        id: 'azriel-bio-bioq-3',
        label: '¿Qué vector transmite el Dengue y cuál el Chagas?',
        category: 'ERROR_ELEGIDO',
        keywords: ['dengue', 'chagas', 'aedes', 'vinchuca', 'vacuna', 'suero'],
        answerMarkdown:
          '- **Dengue / Zika**: mosquito **Aedes aegypti**.\n- **Chagas**: **vinchuca** (*Triatoma infestans*).\n- **Vacuna**: entrena memoria activa; **Suero**: aporta anticuerpos inmediatos.',
        tipText: 'Vitamina D (sol) fija el calcio; falta de hierro causa anemia.'
      }
    ]
  }
];

export function getLocalBiologyCampAzrielFaqs(topicOrFamilyId: string): ReadonlyArray<PredefinedTutorQuestion> {
  const id = (topicOrFamilyId || '').toLowerCase();
  if (!id) return [];
  const entry = BIOLOGY_CAMP_AZRIEL_FAQS.find(
    item =>
      item.topicIds.includes(id) ||
      item.topicPrefixes.some(prefix => id.startsWith(prefix))
  );
  return entry ? entry.faqs : [];
}
