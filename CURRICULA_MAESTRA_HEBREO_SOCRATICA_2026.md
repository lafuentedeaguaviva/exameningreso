# Currícula Maestra de Hebreo Bíblico y Moderno — Andamiaje Socrático SELAH (2026)

> **Estándar Pedagógico:** Lectura derecha ← izquierda con audio nativo `he-IL`, contexto Bolivia (`Bs.`), raíces bíblicas y frases alegres de la Torá.  
> **Cierre Bíblico Gozoso:** Cada lección, laboratorio y examen final cierra con una frase bíblica alegre y mesiánica (`joyfulBiblicalClosingService.ts`).

---

## Arquitectura General
- **Campamentos:** 4 campamentos progresivos
- **Temas:** 12 temas con micro-lección de 3 tarjetas + práctica socrática con audio (`$0` tokens)
- **Laboratorios con Criterio Observable:** 4 (`campGameLabCatalog.ts`)
- **Tutor Azriel (`$0` tokens):** 12 FAQs curadas (`src/data/hebrewCampAzrielFaqs.ts`)
- **Generador cliente:** `src/domain/services/hebrewLevelingGeneratorService.ts`

## Campamentos y Temas

### 1. Hebreo: Alef-Bet, Sofit y Dagesh (`camp-heb-alefbet`)
- **Laboratorio:** `lab-heb-alefbet-sprint` — *Meta observable: 4/4 aciertos en < 90 s leyendo de derecha a izquierda y distinguiendo שׁ/שׂ.*
- **Temas (3):** `tema-heb-alefbet`, `tema-heb-sofit`, `tema-heb-begadkefat`.

### 2. Hebreo: Niqqud, Shevá y Lectura Real (`camp-heb-niqqud`)
- **Laboratorio:** `lab-heb-niqqud-sprint` — *Meta observable: 4/4 aciertos en < 90 s pronunciando consonante → vocal.*
- **Temas (3):** `tema-heb-niqqud`, `tema-heb-sheva`, `tema-heb-lectura`.

### 3. Hebreo: Vocabulario, Prefijos y Plurales (`camp-heb-vocab`)
- **Laboratorio:** `lab-heb-vocab-sprint` — *Meta observable: 4/4 aciertos en < 90 s distinguiendo los 4 prefijos inseparables.*
- **Temas (3):** `tema-heb-vocab`, `tema-heb-prefijos`, `tema-heb-plurales`.

### 4. Hebreo: Raíces (Shoresh), Números y Berajot (`camp-heb-raices`)
- **Laboratorio:** `lab-heb-raices-sprint` — *Meta observable: 4/4 aciertos en < 90 s identificando la raíz de 3 consonantes.*
- **Temas (3):** `tema-heb-shoresh`, `tema-heb-numeros`, `tema-heb-bendiciones`.
