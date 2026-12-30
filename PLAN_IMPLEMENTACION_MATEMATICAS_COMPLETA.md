# 🛠️ Plan de Implementación Técnica y Mejoras — Matemáticas Socráticas (SELAH)

> Plan accionable para llevar `CURRICULA_MAESTRA_MATEMATICAS_SOCRATICA_2026.md` al código en `d:\exameningreso` sin romper la arquitectura actual y manteniendo **$0 costo de tokens IA** por estudiante.

---

## 1. Estado Actual del Código (Qué ya tienes listo)

Al inspeccionar el proyecto actual, ya cuentas con una base muy sólida:
- **Generadores infinitos en vivo ($0 tokens):** `MathLevelingGeneratorService.ts` y `MathAppliedCampGeneratorService.ts` generan ejercicios ilimitados parametrizados con 4 opciones, trampas cognitivas y solución paso a paso.
- **Gráficos SVG vectoriales en vivo:** `svgDiagramResolver.ts` soporta 35+ recetas (`svg://column-math`, `svg://decimal-grid`, `svg://fraction-bar`, `svg://equation-balance`, `svg://metric-stairs`, `svg://rule-of-three`, `svg://cartesian-line`, `svg://cartesian-parabola`, `svg://pitagoras`, `svg://trig-circle`, `svg://solid-3d`, `svg://bar-chart`, `svg://number-line`).
- **Flujo Socrático en Práctica:** `CampTopicPracticeModal.tsx` ya tiene `hintLevel` (0→1→2), `practiceRevealedSteps` (destape paso a paso), `StepByStepRevealExample.tsx`, y conexión con Azriel mediante `campQuestionToTutorAdapter.ts` + `PredefinedTutorPanel.tsx`.
- **Seguridad y Progreso en Supabase:** `09_FASE2_ARBOL_MATERIAS_CAMPAMENTOS_Y_MODULOS.sql` y `14_HOJAS_PDF_Y_BOLETIN_CAMPAMENTOS.sql` ya tienen `progreso_temas_usuario`, `usuario_modulos_acceso`, `campamentos_historial`, `consultas_frecuentes_tutor` y `buzon_dudas_pendientes` con RLS.

---

## 2. Plan de Implementación por Fases

### Fase 1 — Verticalidad Matemática Automática y Gráficos en Cada Ejercicio
**Objetivo:** Que ninguna explicación matemática salga amontonada en una sola línea horizontal y que todo tema geométrico/visual muestre su gráfico automáticamente.

1. **`src/components/socratic/MathRenderer.tsx`**
   - Mejorar `renderRichMathHtml` (cuando `!isInlineMode`) para que si detecta cadenas con `=>` o `→` o `\Rightarrow` fuera de bloques `$$...$$` con múltiples pasos en una misma línea, las divida en renglones verticales limpios (`<p class="math-line">`), evitando párrafos horizontales largos.
2. **`src/domain/services/mathLevelingGeneratorService.ts` y `mathAppliedCampGeneratorService.ts`**
   - Estandarizar todos los `stepByStepSolution` con saltos de línea `\n` explícitos (`Paso 1 — ...\n$$ecuación$$\nPaso 2 — ...\n$$ecuación$$`) para que `StepByStepRevealExample.tsx` y `CampTopicPracticeModal.tsx` los destapen hacia abajo de uno en uno.
   - Asegurar que cada plantilla geométrica, funcional, estadística o aritmética inyecte `diagramImageUrl: build...Recipe(...)` usando `svgDiagramResolver.ts` (por ejemplo: recta numérica en enteros/inecuaciones, cuadrícula 10×10 en decimales/%, barras en fracciones/estadística, balanza en ecuaciones, escalera en unidades).

### Fase 2 — Puentes Previos y Checkpoints de Cierre ("Cero Saltos")
**Objetivo:** Eliminar los saltos detectados en la auditoría sin romper los IDs existentes en `progreso_temas_usuario`.

1. **`src/domain/services/campsCurriculumService.ts`**
   - Añadir los temas puente faltantes donde corresponda (ej. *Casas de los Números / Valor Posicional*, *Enteros y Recta Numérica*, *Ángulos y Paralelas* como primer nodo desbloqueado).
   - Agregar metadato opcional `checkpointQuestionCount` o un último nodo corto de **Checkpoint de Cierre (3 preguntas mixtas)** al final de cada campamento usando `MATH_BLITZ_60_GAME` o práctica mixta del campamento.
2. **`src/domain/services/campTopicToolMapper.ts` y `campGameLabCatalog.ts`**
   - Completar todos los criterios observables de éxito en cada laboratorio (ej. `"Meta: 4/4 cuentas correctas en < 90 s"`), eliminando cualquier campo vacío o genérico.

### Fase 3 — Pistas Progresivas Reales y Banco Local de Azriel ($0 Tokens)
**Objetivo:** Que Pista 1 y Pista 2 sean siempre distintas y que Azriel responda al instante en los 19 campamentos.

1. **`src/domain/services/campsCurriculumService.ts` (`CampPracticeQuestion`)**
   - Añadir `conceptualHint?: string` (Pista 1: la regla o herramienta, sin números del ejercicio) separado de `lifelineHint` (Pista 2: arranque numérico sin respuesta).
2. **`src/domain/services/socraticFaqTutorService.ts`**
   - Cargar en el catálogo semilla local las **3 dudas frecuentes por cada uno de los 19 campamentos** definidas en `CURRICULA_MAESTRA_MATEMATICAS_SOCRATICA_2026.md` (57 FAQs curadas).
   - Opcional: generar un script SQL idempotente (`15_FAQS_AZRIEL_19_CAMPAMENTOS.sql`) para sincronizarlas en `public.consultas_frecuentes_tutor` en Supabase.

### Fase 4 — Enriquecer las 3 Tarjetas de Micro-Lección (`src/data/richLessons/campMat*.ts`)
**Objetivo:** Alinear los 19 archivos `campMat*.ts` con la nueva currícula unificada.

1. Verificar que cada tema de `campMat*.ts` tenga:
   - `realWorldHook` (contexto cotidiano boliviano/escolar).
   - `comic` (diálogo Mateo/Profe atacando el error típico).
   - `visualDiagramUrl` (`svg://...`).
   - `detailedSteps` (verticales, máximo 1 operación por tarjeta).
   - `progressiveExamples` (Nivel Básico + Nivel Examen, destapables).
   - `trapComparison` (`❌` vs `✅` + `💡`).
   - `miniCheck` + `extraMiniChecks`.

### Fase 5 — Verificación y Pruebas
1. Ejecutar `npx tsc --noEmit` tras cada fase.
2. Ejecutar `npm run build` para confirmar que no hay errores de empaquetado.
3. Probar visualmente en navegador (`CampTopicPracticeModal`) un campamento de primaria (ej. Camp. 1 o 3) y uno de secundaria (ej. Camp. 11 o 16) verificando:
   - Render vertical de pasos (sin scroll horizontal incómodo).
   - Gráfico SVG visible en lección y práctica.
   - Pista 1 → Pista 2 → Fallo → Destape paso a paso → Azriel.

---

## 3. Ideas de Mejora de Alto Impacto (Para Diferenciar SELAH)

1. **Modo "Caza del Error" (Anti-Trampa Activo):** Además de resolver ejercicios, incluir 1 pregunta por tema donde Mateo resolvió mal el problema y el estudiante debe hacer clic en *el paso exacto donde se equivocó*. Esto desarrolla pensamiento crítico mucho más rápido que repetir cuentas.
2. **Paso Vertical Interactivo en Álgebra (no solo en Aritmética):** Ya existe `InlineVerticalMathExercise.tsx` para suma/resta/mult/div. Se puede crear un hermano ligero `InlineStepFillExercise` para ecuaciones/factorización donde el alumno completa solo el número faltante de cada renglón hacia abajo.
3. **Etiqueta de Nivel / Ruta Sugerida:** Mostrar en cada tema una insignia clara (`Básico` / `Refuerzo` / `Reto Examen`) para que un estudiante de secundaria que entra a nivelarse no sienta que está viendo "cosas de niños", sino un puente rápido hacia su examen.
4. **Repaso Espaciado de Trampas (`cuaderno_trampas_detectadas`):** Si un alumno falla 2 veces por la misma trampa (ej. olvidar el `0` al cociente o no voltear el signo en inecuaciones), guardar esa trampa en su cuaderno y mostrarle un mini-recordatorio antes del Checkpoint final.

---

## 4. Arquitectura: Ejercicios Infinitos vs. Seguridad en Supabase

| Componente | Dónde vive | Por qué está ahí y cómo se protege |
|---|---|---|
| **Generación infinita de ejercicios** | **Cliente (Navegador)** en `MathLevelingGeneratorService.ts` y `MathAppliedCampGeneratorService.ts` | Genera ejercicios infinitos al instante con **$0 costo de tokens y $0 carga en Supabase**. No necesitas llenar la base de datos con miles de filas de matemáticas para los campamentos. |
| **Progreso y candado de temas** | **Supabase** (`progreso_temas_usuario`) | Protegido con **RLS (Row Level Security)** por `usuario_id = auth.uid()`. Evita que el alumno pierda su avance si cambia de celular/PC. |
| **Acceso por módulos y cupones** | **Supabase** (`usuario_modulos_acceso`, `cupones_hermanos`) | Protegido con RLS para que nadie desbloquee módulos de pago modificando solo el `localStorage`. |
| **Azriel ($0 tokens) y Buzón** | **Supabase** (`consultas_frecuentes_tutor`, `buzon_dudas_pendientes`) + **Fallback local** | Lectura pública de FAQs aprobadas y escritura autenticada al buzón para que el docente responda. |
| **Clave de DeepSeek (`VITE_DEEPSEEK_API_KEY`)** | ⚠️ **Solo Admin / Scripts locales / Backend** | Nunca debe usarse en el flujo del estudiante en producción (el estudiante usa $0 tokens). Si se habilita generación con IA en vivo para admins en producción, debe pasar por una **Supabase Edge Function** o backend para no exponer la API key en el navegador. |
