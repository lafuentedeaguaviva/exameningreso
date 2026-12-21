# Plan Maestro v3.0: SELAH Estilo Platzi (Campamentos Secuenciales + Ingreso Universitario · 100% Mobile-First)

> **Repositorio:** `https://github.com/lafuentedeaguaviva/exameningreso.git` (`proyectoedu.cloud`)  
> **Principios de Arquitectura ([reglas.md](file:///d:/exameningreso/.agents/rules/reglas.md)):** Separación estricta de responsabilidades (SoC), evolución aditiva no destructiva (*Chesterton's Fence*), diseño Mobile-First con tokens semánticos y costo de IA \$0 en operación diaria.

---

## 1. Modelo de Producto Estilo Platzi + Separación por Compra

Para que el producto **no se sienta pesado al vender ni al usar**, separamos estrictamente **3 capas**:

1. **Afuera (Marketing láser):** Cada campaña vende **1 solo dolor concreto** (ej. *"Campamento de Matemáticas: Aritmética, Álgebra, Geometría y Trigonometría"*), mencionando el resto de escuelas como *bono incluido sin costo extra*.
2. **En la Compra (Entitlements por Módulo):** Dos módulos totalmente aislados:
   - `CAMPAMENTOS` *(Escuelas Vacacionales y Nivelación Escolar)*
   - `INGRESO_UNIVERSITARIO` *(Universidades, ESFM, Policía y Militares)*
   - **Regla de visibilidad:** Quien compra solo `CAMPAMENTOS` ve **únicamente Campamentos**. Quien compra solo `INGRESO_UNIVERSITARIO` ve **únicamente Admisión**. Quien tiene ambos (Combo o rol `ADMIN`/`REVISOR`) ve un switch superior limpio.
3. **Adentro (1 Foco a la vez + Escuelas):** El estudiante siempre entra directo a **1 sola Ruta activa** (*su misión de 15–20 min de hoy*). Todas las demás materias viven ordenadas en **"Explorar Escuelas"**.

```mermaid
flowchart TD
    USER["Usuario entra desde su Celular"]
    ENT{"Entitlements activos\n(usuario_modulos_acceso)"}

    MOD_CAMP["Solo CAMPAMENTOS\n(Escuelas Secuenciales)"]
    MOD_UNI["Solo INGRESO_UNIVERSITARIO\n(Carreras y Simuladores)"]
    MOD_DUAL["AMBOS / ADMIN\n(Switch Campamentos ↔ Ingreso)"]

    ESC_MAT["Escuela de Matemáticas\nAritmética → Álgebra → Geometría → Trigonometría"]
    ESC_CIE["Escuela de Ciencias Exactas\nFísica • Química"]
    ESC_VID["Escuela de Lectura y Vida\nComprensión Lectora • Lógica • Biología"]

    USER --> ENT
    ENT --> MOD_CAMP
    ENT --> MOD_UNI
    ENT --> MOD_DUAL

    MOD_CAMP --> ESC_MAT
    MOD_CAMP --> ESC_CIE
    MOD_CAMP --> ESC_VID
```

---

## 2. Regla Arquitectónica #1: Cero Flashcards en el Plan Diario (Solo en Herramientas)

Tanto en **Ingreso Universitario** como en **Campamentos**, las Flashcards **dejan de ser una tarea obligatoria del día** y pasan a ser una **herramienta de consulta bajo demanda** dentro del Kit de Herramientas de Bolsillo.

### Impacto técnico exacto en el repositorio
| Archivo | Cambio quirúrgico |
| :--- | :--- |
| [studyPlanOrchestrator.ts](file:///d:/exameningreso/src/domain/services/studyPlanOrchestrator.ts) | Eliminar `FLASHCARD_DAILY_MINUTES`, `flashcardsMinutes`, `suggestedFlashcardCountPerDay` y `completedFlashcardsToday` del cálculo de tiempo diario y de `DailyStudyPlanSummary`. |
| [DailyActivitiesTabView.tsx](file:///d:/exameningreso/src/components/catalog/DailyActivitiesTabView.tsx) y `DailyActivityCardsGrid.tsx` | Quitar la tarjeta/paso de Flashcards de las actividades del día y el modal embebido. El día queda limpio con **3 bloques puros**: (1) *Misiones Socráticas (Mashal)*, (2) *Práctica / Micro-Sprint*, (3) *Revancha de Errores*. |
| [StudyPlanWizardAndDailyView.tsx](file:///d:/exameningreso/src/components/catalog/StudyPlanWizardAndDailyView.tsx) | Recalcular la barra de minutos diarios reales sin inflar con flashcards. |
| [studyToolsRegistryService.ts](file:///d:/exameningreso/src/domain/services/studyToolsRegistryService.ts) y [StudyToolkitHubModal.tsx](file:///d:/exameningreso/src/components/tools/StudyToolkitHubModal.tsx) | Registrar `'FLASHCARDS_BLITZ'` como herramienta oficial dentro de `STUDY_TOOLS_CATALOG` (filtrada por la materia/rama activa), accesible en 1 toque desde la barra móvil y el header. |

> [!TIP]
> **Beneficio UX inmediato:** El plan diario se vuelve más corto, real y accionable (puro aprendizaje activo y resolución de problemas), mientras las flashcards siguen disponibles 24/7 en **Herramientas** para repasar en el micro o antes de un examen.

---

## 3. Regla Arquitectónica #2: Motor Curricular Secuencial en Campamentos

Mientras **Ingreso Universitario** distribuye materias en paralelo según los porcentajes de un examen, en **Campamentos de Colegio** el conocimiento es **acumulativo y secuencial**: un tema habilita al siguiente.

### Cómo funciona la Cadena de Desbloqueo (Skill Tree Secuencial)

```mermaid
flowchart LR
    T1["1. Operaciones y Signos\n✅ Dominado (85%)"] --> T2["2. Fracciones y Mixtos\n🔥 En curso (Activo)"]
    T2 --> T3["3. MCM, MCD y Regla de 3\n🔒 Bloqueado"]
    T3 --> T4["4. Ecuaciones Lineales\n🔒 Bloqueado"]
    T4 --> T5["5. Factorización\n🔒 Bloqueado"]
    T5 --> T6["6. Sistemas 2x2\n🔒 Bloqueado"]
```

### Reglas pedagógicas y de negocio del Motor Secuencial
1. **Desbloqueo por Dominio Real:** El tema $N+1$ se desbloquea automáticamente cuando el estudiante completa las misiones del tema $N$ y logra **$\ge 70\%$ de acierto** en su evaluación de cierre de tema (5–8 preguntas).
2. **Micro-Lección de 60 segundos antes de practicar:** Al abrir un tema recién desbloqueado en un Campamento, el alumno ve primero una tarjeta ultra-corta en celular:
   - *Idea clave (Analogía Mashal)* + *Regla de Oro* + *1 ejemplo resuelto paso a paso*.
   - Botón grande: **"¡Entendido, empezar práctica!"** (evita que el niño se frustre intentando adivinar un tema que aún no le explicaron).
3. **Válvula de Escape Inteligente ("Ya sé este tema"):** Si un alumno de 4° de secundaria ya domina *Fracciones*, puede tocar **"Saltar tema (Prueba rápida de 5 preguntas)"**. Si saca $\ge 80\%$, ese nodo se marca como `✅ Dominado` y desbloquea el siguiente al instante.
4. **Rescate con Gemelos Infinitos (\$0 tokens):** Si el alumno saca $< 70\%$ en un tema y no logra desbloquear el siguiente, el botón **"Entrenar 3 gemelos nuevos"** usa la fábrica determinística en el cliente para generar ejercicios nuevos con otros números hasta que lo domine.

### Modelo de Datos Secuencial en Supabase (Aditivo)
```sql
-- 1. Jerarquía de materias (Macro -> Rama)
ALTER TABLE public.materias
  ADD COLUMN IF NOT EXISTS materia_padre_id TEXT REFERENCES public.materias(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS nivel_jerarquia SMALLINT NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS disponible_campamentos BOOLEAN NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS orden_visual INTEGER NOT NULL DEFAULT 10;

-- 2. Secuencialidad en temas_materia (Grafo curricular)
ALTER TABLE public.temas_materia
  ADD COLUMN IF NOT EXISTS tema_prerrequisito_id TEXT REFERENCES public.temas_materia(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS umbral_desbloqueo_pct SMALLINT NOT NULL DEFAULT 70,
  ADD COLUMN IF NOT EXISTS nivel_escolar TEXT DEFAULT 'PREUNIVERSITARIO'
    CHECK (nivel_escolar IN ('SECUNDARIA_BASICA', 'SECUNDARIA_MEDIA', 'PREUNIVERSITARIO'));

-- 3. Nivel escolar en preguntas
ALTER TABLE public.preguntas_banco_canonico
  ADD COLUMN IF NOT EXISTS nivel_escolar TEXT DEFAULT 'PREUNIVERSITARIO'
    CHECK (nivel_escolar IN ('SECUNDARIA_BASICA', 'SECUNDARIA_MEDIA', 'PREUNIVERSITARIO'));

-- 4. Escuelas, Campamentos y Progreso Secuencial por Tema
CREATE TABLE IF NOT EXISTS public.campamentos_rutas (
  id TEXT PRIMARY KEY,
  escuela_id TEXT NOT NULL, -- 'ESC_MATEMATICAS' | 'ESC_CIENCIAS' | 'ESC_LECTURA_VIDA'
  materia_id TEXT NOT NULL REFERENCES public.materias(id),
  nombre TEXT NOT NULL,
  descripcion TEXT,
  grado_sugerido TEXT,      -- ej. '1° a 3° Sec.'
  duracion_semanas SMALLINT NOT NULL DEFAULT 4,
  es_secuencial BOOLEAN NOT NULL DEFAULT true,
  icono TEXT DEFAULT 'Sparkles',
  color_hex TEXT DEFAULT '#10B981',
  orden_visual INTEGER NOT NULL DEFAULT 10,
  activo BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS public.progreso_temas_usuario (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.perfiles_usuario(id) ON DELETE CASCADE,
  tema_id TEXT NOT NULL REFERENCES public.temas_materia(id) ON DELETE CASCADE,
  estado TEXT NOT NULL DEFAULT 'BLOQUEADO' CHECK (estado IN ('BLOQUEADO', 'DISPONIBLE', 'EN_PROGRESO', 'DOMINADO')),
  mejor_puntaje_pct NUMERIC(5,2) NOT NULL DEFAULT 0,
  desbloqueado_por_suficiencia BOOLEAN NOT NULL DEFAULT false,
  intentos INTEGER NOT NULL DEFAULT 0,
  fecha_actualizacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_progreso_usuario_tema UNIQUE (usuario_id, tema_id)
);

-- 5. Entitlements por Módulo (Aislamiento por compra)
CREATE TABLE IF NOT EXISTS public.usuario_modulos_acceso (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.perfiles_usuario(id) ON DELETE CASCADE,
  modulo_id TEXT NOT NULL CHECK (modulo_id IN ('INGRESO_UNIVERSITARIO', 'CAMPAMENTOS')),
  plan_code TEXT NOT NULL,
  estado TEXT NOT NULL DEFAULT 'ACTIVA' CHECK (estado IN ('ACTIVA', 'PENDIENTE_PAGO', 'VENCIDA')),
  fecha_inicio TIMESTAMPTZ NOT NULL DEFAULT now(),
  fecha_expiracion TIMESTAMPTZ,
  CONSTRAINT uq_usuario_modulo UNIQUE (usuario_id, modulo_id)
);
```

---

## 4. Regla Arquitectónica #3: Estándar 100% Mobile-First (Pensado para el Pulgar)

En Bolivia, más del **85% de los estudiantes y padres usan la plataforma exclusivamente desde el celular** (muchas veces en pantallas de 360px–390px y con datos móviles). Todo el rediseño sigue estas reglas estrictas:

### A. Navegación Inferior Adaptativa ([MobileBottomNav.tsx](file:///d:/exameningreso/src/components/layout/MobileBottomNav.tsx))
En lugar de los 5 botones fijos actuales pensados solo para universidad, la barra inferior cambia automáticamente según el módulo activo:

| Posición (Pulgar) | En Módulo **CAMPAMENTOS** | En Módulo **INGRESO UNIVERSITARIO** |
| :---: | :--- | :--- |
| **1** | 🗺️ **Mi Camino** *(Mapa secuencial + Misión de Hoy)* | ⚡ **Estudio** *(Actividades + Simulador + Revancha)* |
| **2** | 🏫 **Escuelas** *(Explorar rutas: Aritmética, Álgebra, Física...)* | 🏛️ **Carreras** *(UMSA, ESFM, Policía, Militares)* |
| **3** | 🛠️ **Herramientas** *(Flashcards, Fórmulas, Tabla Periódica)* | 🛠️ **Herramientas** *(Flashcards, Fórmulas, Atlas)* |
| **4** | 📈 **Mi Avance** *(Dominio + Reporte WhatsApp Padres)* | 📈 **Mi Avance** *(Brecha + Evolución por fecha)* |
| **5** | 🏆 **Retos** *(Liga Vacacional / Diplomas)* | 🏆 **Arena 9PM** *(Ranking + Fechas)* |

> [!IMPORTANT]
> Poner **Herramientas** (donde ahora viven las Flashcards) directamente en el centro de `MobileBottomNav.tsx` hace que en celular estén a **1 toque del pulgar** sin estorbar el plan diario.

### B. Reglas de UI Móvil Obligatorias en Todas las Vistas Nuevas
1. **Camino Secuencial Vertical (Estilo Duolingo/Platzi):** Los temas del campamento se muestran como una columna vertical centrada con nodos circulares grandes (≥ 56px), línea conectora animada y estado visual claro (`✅`, `🔥 Activo`, `🔒`), 100% manejable con una mano.
2. **Modales como Bottom Sheets en móvil:** En pantallas `< 640px`, los selectores de escuela, filtros y detalles de tema deslizan desde abajo (`rounded-t-3xl`) en vez de abrir ventanas cuadradas difíciles de cerrar arriba.
3. **KaTeX y SVGs sin desbordamiento:** Toda ecuación matemática larga envuelta en contenedor `overflow-x-auto max-w-full` y todos los diagramas de `svgDiagramResolver.ts` con `viewBox` fluido (`w-full max-w-[340px] mx-auto`).
4. **Botones táctiles cómodos:** Mínimo `min-h-[44px]` en opciones de respuesta (A, B, C, D) y CTAs fijos en el borde inferior (`sticky bottom-0`) dentro del corredor de ejercicios.
5. **PWA + Caché de Misión del Día:** Manifest + Service Worker liviano para "Agregar a pantalla de inicio" (se ve como app nativa sin pasar por Play Store) y caché local de la misión diaria para estudiar en el micro sin señal.

---

## 5. Expansión Completa de las Fábricas Determinísticas (\$0 Tokens)

Todas las fábricas existentes se amplían para emitir **rama hoja** (`subjectId`), **nivel escolar** (`schoolLevel`) y **orden secuencial** (`tema_prerrequisito_id`):

| Fábrica en `src/domain/services/` | Ramas y Temas Secuenciales a Implementar |
| :--- | :--- |
| **[mathLevelingGeneratorService.ts](file:///d:/exameningreso/src/domain/services/mathLevelingGeneratorService.ts)** | **1. Aritmética (`mat_aritmetica`):** Operaciones combinadas (PEMDAS) → Fracciones y mixtos → Divisibilidad, MCM y MCD → Regla de 3 simple/inversa → Porcentajes y descuentos → Potencias, raíces y notación científica.<br>**2. Álgebra (`mat_algebra`):** Polinomios y valor numérico → Productos notables → Ecuaciones lineales → Factorización → Fracciones algebraicas → Ecuación cuadrática → Sistemas 2×2 → Inecuaciones → Logaritmos.<br>**3. Geometría (`mat_geometria`):** Ángulos y paralelas → Triángulos y Pitágoras → Semejanza y Tales → Áreas y perímetros → Circunferencia → Volúmenes → Geometría analítica.<br>**4. Trigonometría (`mat_trigonometria`):** Grados y radianes → Razones (SOHCAHTOA) → Ángulos notables → Identidades pitagóricas → Ley de Senos y Cosenos → Ángulos de elevación/depresión. |
| **[physicsLevelingGeneratorService.ts](file:///d:/exameningreso/src/domain/services/physicsLevelingGeneratorService.ts)** | **Secuencia:** Magnitudes y conversión SI → Vectores (resultante y componentes $F_x, F_y$) → MRU → MRUV → Caída libre → Movimiento parabólico y MCU → Estática y equilibrio → Dinámica (Newton y plano inclinado) → Trabajo, potencia y energía → Hidrostática (densidad, presión, Pascal/Arquímedes) → Calorimetría y escalas térmicas → Ley de Ohm y circuitos serie/paralelo → Óptica y ondas. |
| **[chemistryLevelingGeneratorService.ts](file:///d:/exameningreso/src/domain/services/chemistryLevelingGeneratorService.ts)** | **Secuencia:** Átomo y partículas subatómicas → Tabla periódica y configuración electrónica → Enlaces químicos → Nomenclatura inorgánica (óxidos, hidróxidos, ácidos, sales) → Masa molar y moles → Balanceo de ecuaciones → Estequiometría y soluciones ($\%m/m$, molaridad, diluciones) → Gases ideales → Ácidos, bases y $pH$ → Química orgánica (alcanos, alquenos, alquinos y grupos funcionales). |
| **[biologyLevelingGeneratorService.ts](file:///d:/exameningreso/src/domain/services/biologyLevelingGeneratorService.ts)** | **Nivel Escolar + Preu:** Célula (animal vs. vegetal y organelos) → Fotosíntesis y respiración → Mitosis y meiosis → Genética básica y Punnett → ADN y síntesis de proteínas → Anatomía y sistemas humanos → Taxonomía (reinos) → Ecología y ecosistemas de Bolivia. |
| **Nueva: `languageLevelingGeneratorService.ts` + [logicLevelingGeneratorService.ts](file:///d:/exameningreso/src/domain/services/logicLevelingGeneratorService.ts)** | **Secuencia:** Acentuación y tilde diacrítica → Ortografía de uso frecuente → Conectores lógicos → Sinónimos, antónimos y analogías → Comprensión lectora por niveles → Series numéricas/gráficas y problemas de edades/relojes. |

---

## 6. Mejoras Estratégicas para Hacerlo Imparable

1. **Radiografía Diagnóstica de Ubicación (8 min):** Al entrar a una Escuela (ej. Matemáticas), el alumno puede rendir una prueba corta que **auto-desbloquea** los temas que ya domina y lo coloca exactamente en el primer eslabón débil. Esa pantalla con semáforo (`🔴 🟡 🟢`) es el mejor disparador de compra por QR para padres.
2. **Práctica Infinita de Gemelos en Vivo:** Si el estudiante falla un tema secuencial, las fábricas determinísticas le generan ejercicios nuevos al instante en el celular sin gastar tokens de IA ni llenar Supabase.
3. **Reporte Semanal a WhatsApp de Padres (1 clic):** Usando `parentReportGenerator.ts`, genera un mensaje + tarjeta visual lista para enviar al papá cada semana (*días activos, temas desbloqueados, % de mejora*).
4. **Certificado PDF Verificable con QR:** Al completar el 100% de una ruta de Campamento (ej. *Ruta de Aritmética y Álgebra*), se emite un diploma descargable con código verificable para compartir en estados de WhatsApp.
5. **Códigos de Profesor / Embajador en Checkout QR:** Un campo opcional en `PlansAndQrCheckoutView.tsx` donde el alumno pone el código de su profesor (ej. `PROFE-MARIA`), recibe descuento y el profesor acumula comisión.
6. **Landings de Entrada Limpias (URLs por dolor):** Rutas ligeras (`/vacaciones-matematicas`, `/vacaciones-ciencias`, `/ingreso-universidad`) que muestran solo el mensaje que busca cada cliente y lo meten directo al onboarding del módulo correspondiente.

---

## 7. Roadmap de Implementación Atómico (6 Fases)

| Fase | Qué se construye | Impacto sobre lo que ya funciona |
| :---: | :--- | :--- |
| **Fase 1** | **Limpieza de Flashcards + Herramientas en Móvil:** Quitar flashcards del plan diario (`studyPlanOrchestrator.ts`, `DailyActivitiesTabView.tsx`) y moverlas a `STUDY_TOOLS_CATALOG` + botón de Herramientas en `MobileBottomNav.tsx`. | **Mejora inmediata** en ambos módulos, cero riesgo. |
| **Fase 2** | **Columna Vertebral SQL + Entitlements:** Migración aditiva (`materia_padre_id`, `tema_prerrequisito_id`, `nivel_escolar`, `campamentos_rutas`, `progreso_temas_usuario`, `usuario_modulos_acceso`) + consultas en árbol en `SupabaseQuestionRepository` + `FreemiumAccessService` por módulo. | **100% backward-compatible** con Admisión actual. |
| **Fase 3** | **Expansión de Fábricas Determinísticas (\$0 Tokens):** Agregar **Aritmética completa**, ampliar Geometría/Trigonometría, Física, Química, Biología escolar, Lenguaje y nuevas recetas en `svgDiagramResolver.ts`. | **Nulo** sobre preguntas existentes; multiplica el banco. |
| **Fase 4** | **Shell Dual por Compra + Motor Secuencial Móvil:** Aislamiento `CAMPAMENTOS` vs `INGRESO_UNIVERSITARIO`, Onboarding de puerta de entrada, Explorador de Escuelas estilo Platzi, Camino Secuencial vertical con Micro-Lección 60s y Prueba de Suficiencia ("Saltar tema"). | **Bajo** (aislado por módulo activo). |
| **Fase 5** | **Motor de Retención y Padres:** Gemelos infinitos en vivo en el cliente, Radiografía Diagnóstica de Ubicación, Reporte WhatsApp para padres y Certificado PDF con QR. | **Nulo** (módulos nuevos). |
| **Fase 6** | **Ventas, PWA y Crecimiento:** Planes QR de Campamentos (`planCatalogService.ts`), códigos de referido para profesores, landings enfocadas por URL y caché offline de la Misión del Día. | **Nulo**. |
