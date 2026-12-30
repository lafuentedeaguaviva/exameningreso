# Currícula Maestra de Biología y Vida — Andamiaje Socrático SELAH (2026)

> **Estándar Pedagógico:** Lenguaje cercano, divertido y sin saltos para niños y jóvenes en Bolivia (`Bs.` / `Bs`, nunca dólares).  
> **Cierre Bíblico Gozoso:** Cada lección, laboratorio y examen final cierra con una frase bíblica alegre y mesiánica (`joyfulBiblicalClosingService.ts`).

---

## Arquitectura General
- **Campamentos:** 6 campamentos progresivos
- **Temas:** 21 temas con micro-lección de 3 tarjetas + práctica socrática parametrizada (`$0` tokens)
- **Laboratorios con Criterio Observable:** 6 (`campGameLabCatalog.ts`)
- **Tutor Azriel (`$0` tokens):** 18 FAQs curadas (`src/data/biologyCampAzrielFaqs.ts`)
- **Generador cliente:** `src/domain/services/biologyLevelingGeneratorService.ts`

## Campamentos y Temas

### 1. Ecología, Taxonomía y Evolución (`camp-bio-ecologia`)
- **Laboratorio:** `lab-bio-ecologia-sprint` — *Meta observable: 4/4 aciertos en < 90 s diferenciando Población, Comunidad y Ecosistema.*
- **Temas (4):**
  1. `tema-niv-bio-niveles` — Niveles de Organización Biológica (`svg://visual-card?...theme=bio`)
  2. `tema-niv-bio-ecologia` — Ecología y Cadenas Tróficas (`svg://visual-card?...theme=bio`)
  3. `tema-niv-bio-taxonomia` — Taxonomía y los 5 Reinos de la Vida (`svg://visual-card?...theme=bio`)
  4. `tema-niv-bio-evolucion` — Evolución y Selección Natural (`svg://visual-card?...theme=bio`)

### 2. Biología Celular, Membrana y Bioenergética (`camp-bio-escolar`)
- **Laboratorio:** `lab-bio-escolar-sprint` — *Meta observable: 4/4 aciertos en < 90 s distinguiendo transporte pasivo vs. activo (ATP).*
- **Temas (4):**
  1. `tema-niv-bio-proeu` — Célula Procariota vs. Eucariota (`svg://bio-cell?highlight=nucleo&label=Procariota+vs+Eucariota`)
  2. `tema-niv-bio-celula` — La Célula y sus Organelos (`svg://bio-cell?highlight=mitocondria&label=C%C3%A9lula+Eucariota`)
  3. `tema-niv-bio-membrana` — Membrana Celular y Transporte (`svg://visual-card?...theme=bio`)
  4. `tema-niv-bio-energia` — Bioenergética: Fotosíntesis y ATP (`svg://bio-energy?mode=photosynthesis`)

### 3. División Celular y Reproducción (`camp-bio-reproduccion`)
- **Laboratorio:** `lab-bio-reproduccion-sprint` — *Meta observable: 4/4 aciertos en < 90 s sin confundir mitosis (2 × 46) con meiosis (4 × 23).*
- **Temas (3):**
  1. `tema-niv-bio-mitosis` — Mitosis: División de Células del Cuerpo (`svg://bio-division?mode=mitosis&n2=46`)
  2. `tema-niv-bio-meiosis` — Meiosis y Gametos $2n \to n$ (`svg://bio-division?mode=meiosis&n2=46`)
  3. `tema-niv-bio-reproduccion` — Reproducción Asexual vs. Sexual (`svg://visual-card?...theme=bio`)

### 4. Genética y Biología Molecular (`camp-bio-genetica-anat`)
- **Laboratorio:** `lab-bio-genetica-sprint` — *Meta observable: 4/4 aciertos en < 90 s usando Uracilo (U) en ARN y distinguiendo genotipo/fenotipo.*
- **Temas (4):**
  1. `tema-niv-bio-adn-base` — ADN, Genes y Cromosomas (`svg://dna-transcription?dna=ATCGTA&rna=TAGCAT`)
  2. `tema-niv-bio-adn` — ADN y Transcripción a ARN (`svg://dna-transcription?dna=TACGGA&rna=AUGCCU`)
  3. `tema-niv-bio-genetica` — Genética Mendeliana y Punnett (`svg://punnett-square?p1=A,a&p2=A,a`)
  4. `tema-niv-bio-herencia` — Herencia Humana: ABO y XX/XY (`svg://visual-card?...theme=bio`)

### 5. Anatomía I: Huesos, Circulación y Digestión (`camp-bio-anatomia`)
- **Laboratorio:** `lab-bio-anatomia-sprint` — *Meta observable: 4/4 aciertos en < 90 s diferenciando arterias/venas y nefrona/neurona.*
- **Temas (3):**
  1. `tema-niv-bio-huesos` — Sistema Osteomuscular (`svg://bio-long-bone?highlight=diafisis`)
  2. `tema-niv-bio-anatomia` — Sistemas Circulatorio y Respiratorio (`svg://bio-heart?highlight=aorta`)
  3. `tema-niv-bio-dig-exc` — Sistemas Digestivo y Excretor (`svg://bio-digestive?highlight=estomago`)

### 6. Anatomía II: Control Nervioso, Endocrino e Inmune (`camp-bio-sistemas-control`)
- **Laboratorio:** `lab-bio-sistemas-control-sprint` — *Meta observable: 4/4 aciertos en < 90 s diferenciando antígeno, anticuerpo y hormonas clave.*
- **Temas (3):**
  1. `tema-niv-bio-nerv-end` — Sistema Nervioso: Neurona y Sinapsis (`svg://bio-neuron?highlight=axon`)
  2. `tema-niv-bio-endocrino` — Sistema Endocrino: Glándulas y Hormonas (`svg://visual-card?...theme=bio`)
  3. `tema-niv-bio-inmune` — Sistema Inmunológico: Anticuerpos y Vacunas (`svg://visual-card?...theme=bio`)
