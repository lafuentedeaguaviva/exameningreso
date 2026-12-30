# Currícula Maestra de Inglés A1–B1 — Andamiaje Socrático SELAH (2026)

> **Estándar Pedagógico:** Audio nativo `en-US`, contexto Bolivia (`Bs.`), cero saltos gramaticales y explicaciones verticales.  
> **Cierre Bíblico Gozoso:** Cada lección, laboratorio y examen final cierra con una frase bíblica alegre y mesiánica (`joyfulBiblicalClosingService.ts`).

---

## Arquitectura General
- **Campamentos:** 4 campamentos progresivos (A1, A1+, A2, B1)
- **Temas:** 13 temas con micro-lección de 3 tarjetas + práctica socrática con audio (`$0` tokens)
- **Laboratorios con Criterio Observable:** 4 (`campGameLabCatalog.ts`)
- **Tutor Azriel (`$0` tokens):** 12 FAQs curadas (`src/data/englishCampAzrielFaqs.ts`)
- **Generador cliente:** `src/domain/services/englishLevelingGeneratorService.ts`

## Campamentos y Temas

### 1. Inglés A1: Desde Cero (`camp-eng-a1`)
- **Laboratorio:** `lab-eng-a1-sprint` — *Meta observable: 4/4 aciertos en < 90 s usando To Be para edad y Do/Does correctamente.*
- **Temas (4):** `tema-eng-a1-tobe`, `tema-eng-a1-articles`, `tema-eng-a1-present`, `tema-eng-a1-vocab`.

### 2. Inglés A1+: Acciones, Existencia y Preguntas (`camp-eng-a1-plus`)
- **Laboratorio:** `lab-eng-a1-plus-sprint` — *Meta observable: 4/4 aciertos en < 90 s incluyendo To Be antes de -ing y There is/are.*
- **Temas (3):** `tema-eng-a1-continuous`, `tema-eng-a1-there-is`, `tema-eng-a1-wh`.

### 3. Inglés A2: Pasado, Preposiciones y Futuro (`camp-eng-a2`)
- **Laboratorio:** `lab-eng-a2-sprint` — *Meta observable: 4/4 aciertos en < 90 s usando verbo base con didn’t y la pirámide IN/ON/AT.*
- **Temas (3):** `tema-eng-a2-past`, `tema-eng-a2-prep`, `tema-eng-a2-future`.

### 4. Inglés B1: Modales, Comparativos y Listening (`camp-eng-b1`)
- **Laboratorio:** `lab-eng-b1-sprint` — *Meta observable: 4/4 aciertos en < 90 s sin agregar "to" tras modales ni caer en falsos amigos.*
- **Temas (3):** `tema-eng-b1-modals`, `tema-eng-b1-comparatives`, `tema-eng-b1-false-friends`.
