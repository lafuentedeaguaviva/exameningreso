# Plan Maestro: Escuela de Parashá (`ESC_PARASHA`) — 54 Parashot y 378 Aliyot

Este documento describe la arquitectura pedagógica y técnica completa de la **Escuela de Parashá** en `exameningreso`, cubriendo los **5 libros de la Torá**, las **54 Parashot semanales** y cada una de las **7 Aliyot diarias por Parashá** (**54 × 7 = 378 Aliyot individuales**, Domingo a Shabat), con generación determinística de ejercicios ($0 tokens IA).

---

## 1. Estructura de los 5 Campamentos (Libros de la Torá)

| Orden | Campamento ID | Libro | Parashot incluidas | Total Parashot | Total Aliyot |
| :---: | :--- | :--- | :---: | :---: | :---: |
| 1 | `camp-parasha-bereshit` | **Bereshit (Génesis)** | 1. Bereshit → 12. Vayejí | 12 | 84 |
| 2 | `camp-parasha-shemot` | **Shemot (Éxodo)** | 13. Shemot → 23. Pekudéi | 11 | 77 |
| 3 | `camp-parasha-vayikra` | **Vayikrá (Levítico)** | 24. Vayikrá → 33. Bejukotái | 10 | 70 |
| 4 | `camp-parasha-bamidbar` | **Bamidbar (Números)** | 34. Bamidbar → 43. Maséi | 10 | 70 |
| 5 | `camp-parasha-devarim` | **Devarim (Deuteronomio)** | 44. Devarim → 54. Vezot HaBerajá | 11 | 77 |
| **Total** | **5 Campamentos** | **Torá Completa** | **Parashot 1–54** | **54** | **378** |

---

## 2. Anatomía de Cada Parashá y Cada Aliyá

Cada una de las 54 Parashot en [`parashaCycleData.ts`](file:///d:/exameningreso/src/data/parashaCycleData.ts) contiene:
- **Nombre y hebreo con niqud** (`hebrew`, audio `he-IL`) y significado literal (`meaning`).
- **Rango bíblico completo** (`torahRef`), **Haftará** (`haftara`) y **Brit Hadashá** (`britHadasha`).
- **Resumen y nota mesiánica/temática** (`summary`, `messianicNote`).
- **Las 7 Aliyot diarias** (`aliyot[0..6]`):
  1. **1ª Aliyá (Domingo)** — Apertura de la Parashá.
  2. **2ª Aliyá (Lunes)**
  3. **3ª Aliyá (Martes)**
  4. **4ª Aliyá (Miércoles)**
  5. **5ª Aliyá (Jueves)**
  6. **6ª Aliyá (Viernes)**
  7. **7ª Aliyá (Shabat)** — Cierre de la Parashá (Maftir).

---

## 3. Generador Determinístico por Parashá y por Aliyá ($0 tokens IA)

En [`parashaLevelingGeneratorService.ts`](file:///d:/exameningreso/src/domain/services/parashaLevelingGeneratorService.ts):

1. **`generateQuestionsForParasha(parashaId, count = 5)`**: Evalúa la Parashá completa (nombre hebreo, rango bíblico, Haftará, Brit Hadashá y apertura/cierre de las 7 Aliyot).
2. **`generateQuestionsForAliya(parashaId, aliyaNumber, count = 5)`**: Genera 5 preguntas específicas para cualquier Aliyá `1..7` de cualquiera de las 54 Parashot (`378 × 5 = 1,890` variantes base determinísticas):
   - **Q1 (Porción exacta)**: Identificar la cita bíblica exacta (`aliyot[idx]`) que corresponde a esa Aliyá.
   - **Q2 (Día de lectura semanal)**: Asociar la Aliyá con su día (`Domingo` a `Shabat`).
   - **Q3 (Continuidad secuencial)**: Reconocer qué Aliyá continúa (si es la 1ª) o precede inmediatamente (2ª–7ª) dentro de la misma Parashá.
   - **Q4 (Hebreo y libro)**: Relacionar el nombre hebreo con audio `he-IL`, su significado y el libro de la Torá.
   - **Q5 (Conexión Profetas + Brit Hadashá)**: Vincular la Aliyá con la Haftará y el pasaje de Brit Hadashá de su Parashá.

---

## 4. Integración en Currículo y UI Móvil

- **Currículo**: [`campsCurriculumService.ts`](file:///d:/exameningreso/src/domain/services/campsCurriculumService.ts) expone `CampsCurriculumService.generateAliyaPracticeQuestions(parashaId, aliyaNumber, count)`.
- **Interfaz Interactiva**: [`CampTopicPracticeModal.tsx`](file:///d:/exameningreso/src/components/camps/CampTopicPracticeModal.tsx) convierte las 7 Aliyot en botones táctiles (`min-h-[44px]`), permite seleccionar cualquier Aliyá (`1ª` a `7ª`) y elegir entre **Practicar Aliyá seleccionada (5 preguntas)** o **Practicar Parashá Completa**.
