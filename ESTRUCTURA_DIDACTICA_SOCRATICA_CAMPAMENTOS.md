# 🧭 Estructura Didáctica Integral — Campamentos (Micro-Lección + Flujo Socrático + Azriel)

> Propuesta de arquitectura pedagógica y técnica para **Campamentos (`CampTopicPracticeModal.tsx`)** que **conserva intacta la Micro-Lección "Cero Saltos"** y recupera la **estructura socrática probada de Admisión** (pistas progresivas, diagnóstico de trampa, resolución destapable paso a paso y el Ayudante Socrático **Azriel** a \$0 tokens + buzón docente).

---

## 1. Principio Rector: Nada se pierde, todo se potencia

| Pilar | De dónde viene | Qué aporta al estudiante de colegio |
|---|---|---|
| **Micro-Lección "Cero Saltos" (3 Tarjetas)** | Campamentos (actual) | Explica desde cero antes de practicar: gancho real, historieta Mateo/Profe, Regla de Oro, pasos detallados, mini-checks sin nota, ejemplos destapables y contraste `❌ vs ✅`. |
| **Juegos Interactivos por Tema y Laboratorio** | Campamentos (`campTopicToolMapper.ts` y `campGameLabCatalog.ts`) | Refuerza visualmente (`Cuaderno Vertical`, `Balanza`, `Pintador 10×10`, `Escalera Métrica`, `GeoGebra/Calculadora 2D-3D`, `Círculo Trigonométrico`, `Blitz Sprint`). |
| **Andamiaje Socrático en Práctica** | Admisión (`InteractiveChallengeModal.tsx` + `SocraticTutorView.tsx`) | Pistas progresivas sin spoiler antes de responder, diagnóstico exacto de la trampa elegida, resolución destapable paso a paso y tip de examen. |
| **Ayudante Socrático "Azriel" (\$0 tokens)** | Admisión (`PredefinedTutorPanel.tsx` + `SocraticFaqTutorService`) | Botón *"¿Te quedó alguna duda? Pregúntale a Azriel 🧑‍🎓"* con dudas frecuentes por tema/familia y envío de dudas libres al buzón docente (`AdminDoubtInboxSection`). |

---

## 2. Flujo Completo del Estudiante (Paso a Paso)

```mermaid
flowchart TD
    A["1. MICRO-LECCIÓN (Intacta - 3 Tarjetas)"] --> A1["Tarjeta 1: Gancho Real + Cómic Mateo/Profe + Diagrama/Video"]
    A1 --> A2["Tarjeta 2: Regla de Oro + Pasos Cero Saltos + Mini-Checks sin nota"]
    A2 --> A3["Tarjeta 3: Ejemplos Destapables (Básico/Examen) + Contraste ❌ vs ✅"]
    A3 --> B["2. PRÁCTICA SOCRÁTICA (5 Ejercicios)"]
    B --> B1["Antes de responder: Pista 1 (Regla) → Pista 2 (Arranque) + Ver Lección + Borrador"]
    B1 --> B2{"¿Acertó?"}
    B2 -- "Sí ✅" --> C1["Celebración Mateo + Explicación breve + Botón opcional: Ver paso a paso / Azriel"]
    B2 -- "No ❌" --> C2["Diagnóstico de Trampa (por qué falló esa opción)"]
    C2 --> C3["Resolución Destapable Paso a Paso (Paso 1 → Paso 2 → Ver todo)"]
    C3 --> C4["Botón: ¿Te quedó alguna duda? Pregúntale a Azriel 🧑‍🎓"]
    C1 --> D["3. RESUMEN + JUEGO / SIGUIENTE PASO"]
    C4 --> D
```

---

## 3. Detalle de Cada Fase en Pantalla

### Fase 1 — Micro-Lección Previa (`MICRO_LESSON`) — **100% Conservada**
Se mantienen exactamente las **3 tarjetas navegables** antes de pasar a la práctica:

1. **Tarjeta 1 — ¿Por qué importa y cuál es la duda clave?**
   - **Gancho de vida real** (`realWorldHook`): contexto escolar/cotidiano.
   - **Historieta Mateo y Profe** (`comic` + `LessonComicStrip`): ataca la duda exacta del colegio.
   - **Diagrama visual o Video** (`visualDiagramUrl` / `video`).
2. **Tarjeta 2 — La Receta y Regla de Oro**
   - **Regla de Oro** destacada (`goldenRule`).
   - **Pasos conceptuales "Cero Saltos"** (`detailedSteps`: 3 a 6 tarjetas numeradas).
   - **Mini-Checks interactivos sin nota** (`miniCheck` + `extraMiniChecks`): calentamiento inmediato antes de los ejercicios.
3. **Tarjeta 3 — Ejemplos Destapables y Contraste Anti-Trampa**
   - **Ejemplos progresivos** (`progressiveExamples`: Nivel Básico y Nivel Examen, destapables paso a paso).
   - **Contraste visual** (`trapComparison`): `❌ Error típico` vs `✅ Forma correcta` + `💡 Por qué pasa`.
   - **Acceso directo a Juego / Hoja PDF** al finalizar o desde la barra de herramientas.

---

### Fase 2 — Práctica Guiada Socrática (`PRACTICE`) — **Lo que se recupera de Admisión**

#### A. Antes de marcar una opción (Apoyos sin spoiler)
En la barra superior del ejercicio se mantienen `📖 Ver lección` y `✏️ Borrador`, y la pista única actual evoluciona a **Pistas Escalonadas**:
1. **Pista 1 (Conceptual — Qué herramienta usar):** Indica la regla o fórmula sin sustituir números (ej. *"Recuerda: en división de fracciones se conserva la primera y se invierte la segunda"*).
2. **Pista 2 (Arranque — Primer paso sin respuesta):** Muestra solo el planteamiento inicial (`lifelineHint`, ej. *"Plantea $\frac{2}{3} \times \frac{5}{1}$"*).

#### B. Al responder el ejercicio (Feedback + Andamiaje Socrático)
1. **Si el alumno ACIERTA (`isCorrect === true`):**
   - Mensaje celebratorio de Mateo + `selectedOpt.explanationLatex`.
   - Botón discreto **`📖 Ver desarrollo paso a paso`** (cerrado por defecto para mantener agilidad).
   - Botón discreto **`🧑‍🎓 Reforzar con Azriel`** (por si acertó adivinando y quiere entender el porqué).
2. **Si el alumno FALLA (`isCorrect === false`):**
   - **Bloque 1 — Diagnóstico de la Trampa:**
     - Avatar Mateo sorprendido + etiqueta del tipo de error (`trapType` legible: *Error de signo*, *Suma de denominadores*, *Falta dividir*, etc.).
     - Explicación directa de por qué la opción elegida es incorrecta (`selectedOpt.explanationLatex`).
   - **Bloque 2 — Resolución Explícita Destapable Paso a Paso (en lugar de soltar todo de golpe):**
     - Reutiliza `StepByStepRevealExample` (o un componente equivalente por líneas de `stepByStepSolution`):
     - Muestra el **Paso 1** destapado automáticamente y botones **`Destapar paso 2 de N`** y **`Ver todo`**, para que el estudiante intente deducir el siguiente paso antes de verlo completo.
     - Al final muestra la **⭐ Regla de Oro** y el **💡 Tip de Examen** (`examTip` / `mashalAnalogy`).
   - **Bloque 3 — Ayudante Socrático "Azriel" (`PredefinedTutorPanel`):**
     - Botón prominente: **`¿Te quedó alguna duda? Pregúntale a Azriel 🧑‍🎓`**.
     - Al abrirse:
       - Azriel saluda por el primer nombre del estudiante, mencionando la opción exacta que marcó (`[B]`, `[C]`, etc.) y el tema del campamento.
       - Muestra **3 preguntas rápidas frecuentes** contextuales al tema/concepto (ej. *"¿Por qué cambió el signo al pasar?"*, *"¿Por qué se divide entre el MCD?"*, *"¿Cómo sé qué operación va primero?"*).
       - Incluye un campo para **escribir una duda libre**: primero busca coincidencia local con `SocraticFaqTutorService.matchFreeTextToAnswer(...)` (\$0 tokens); si no hay coincidencia, permite enviarla al **Buzón de Dudas del Profesor (`AdminDoubtInboxSection`)** para responderla y publicarla como FAQ oficial.

---

### Fase 3 — Resumen y Cierre (`SUMMARY`) — **Conservado + Reforzado**
- Puntaje, estrellas (`⭐ / ⭐⭐ / ⭐⭐⭐`), XP y desbloqueo del siguiente tema (si supera el umbral, ej. 70%).
- **Diagnóstico de sesión**: si falló ejercicios, muestra qué trampas aparecieron más y un botón directo al **Juego Interactivo del tema** (ej. `Balanza`, `Cuaderno Vertical`, `Pintador`) o a **Reintentar con ejercicios gemelos frescos** (`handleRetryFreshTwins`).

---

## 4. Arquitectura Técnica Propuesta (Reutilizando el Código Existente)

No hace falta duplicar lógica ni crear un tutor nuevo desde cero; se reutilizan los servicios y componentes probados de Admisión mediante un adaptador limpio:

1. **Adaptador de Pregunta para `PredefinedTutorPanel` (`campQuestionToTutorAdapter.ts`)**:
   - Convierte `CampPracticeQuestion` + `ResolvedCampTopicNode` en la estructura mínima que espera `PredefinedTutorPanel` (`challenge` + `question` + `selectedOption`), mapeando `topic.subjectId` y `topic.id` (o `conceptFamilyId`) para consultar `consultas_frecuentes_tutor` en `SocraticFaqTutorService`.
2. **Banco de FAQs Semilla Local por Familia de Campamentos (`socraticFaqTutorService.ts` / catálogo local)**:
   - Garantiza que **aun sin internet o sin filas en Supabase**, Azriel tenga 3–5 preguntas frecuentes útiles para las familias principales de Matemáticas, Física, Química, Biología, Lenguaje, Inglés y Hebreo.
3. **Resolución Destapable en Práctica (`CampTopicPracticeModal.tsx`)**:
   - Reemplazar el listado plano de `stepByStepSolution` por un revelador paso a paso (`Paso 1` visible + botón `Siguiente paso` + `Ver todo`), manteniendo la misma estética de `RichLessonExamplesAndTrap.tsx`.
4. **Pistas Progresivas (`CampPracticeQuestion` en `campsCurriculumService.ts`)**:
   - Añadir campo opcional `conceptualHint?: string` (Pista 1: regla/fórmula) manteniendo `lifelineHint` como Pista 2 (arranque numérico), con fallback automático a `topic.goldenRule` cuando `conceptualHint` no esté definido.

---

## 5. Checklist de Validación (para cuando se apruebe implementar)
- [ ] La **Micro-Lección de 3 tarjetas** permanece 100% intacta y navegable.
- [ ] Durante la práctica existen **2 niveles de pista** antes de responder (Regla → Arranque) sin dar la respuesta.
- [ ] Al fallar, se muestra el **diagnóstico de trampa**, la **resolución destapable paso a paso** y el botón de **Azriel (`PredefinedTutorPanel`)**.
- [ ] Las dudas frecuentes funcionan con **\$0 tokens** (Supabase + fallback local) y las dudas libres nuevas llegan al **Buzón Docente**.
- [ ] Verificación con `npx tsc --noEmit` sin errores.
