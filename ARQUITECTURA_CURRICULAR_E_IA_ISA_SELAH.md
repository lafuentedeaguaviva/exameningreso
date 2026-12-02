# Arquitectura Curricular, Familias de Reactivos y Motor de IA Isa ($0 Tokens)

> **Documento Oficial del Ecosistema Selah Bolivia (v7.0.0 — Esquema Definitivo de 28 Tablas)**  
> **Ámbitos:** Universidades Públicas (CEUB: UMSA, UMSS, UAGRM, UTO, USFX, UATF, UAJMS, UPEA, UABJB, UAP + Subsedes Provinciales), Escuelas Superiores de Formación de Maestros (27 ESFM + 21 UA), Academia Nacional de Policías (ANAPOL + 9 FATESCIPOL) e Institutos Militares (FF.AA.).  
> **Fecha de Actualización:** 25 de Noviembre de 2026  
> **Estado:** 100% Implementado y Blindado en Base de Datos (`01_ESTRUCTURA_SUPABASE_SELAH.sql`), Manuales y Prompt Maestro.

---

## Índice del Documento

1. [Visión General y Reto Arquitectónico](#1-visión-general-y-reto-arquitectónico)
2. [Jerarquía Curricular de 3 Niveles](#2-jerarquía-curricular-de-3-niveles)
3. [Familias Conceptuales y Reactivos Gemelos (Unificación Total)](#3-familias-conceptuales-y-reactivos-gemelos-unificación-total)
4. [Motor de Consultas a Isa a Costo Cero ($0 USD en Tokens)](#4-motor-de-consultas-a-isa-a-costo-cero-0-usd-en-tokens)
5. [Diferenciación de Ámbitos: Convocatoria vs. Académico](#5-diferenciación-de-ámbitos-convocatoria-vs-académico)
6. [Efecto UX de IA Real (Simulación de Streaming sin Red)](#6-efecto-ux-de-ia-real-simulación-de-streaming-sin-red)
7. [Esquema DDL de las Tablas Implicadas (PostgreSQL / Supabase)](#7-esquema-ddl-de-las-tablas-implicadas-postgresql--supabase)
8. [Banco de Semillas Reales Registradas en el Sistema](#8-banco-de-semillas-reales-registradas-en-el-sistema)

---

## 1. Visión General y Reto Arquitectónico

En la preparación para los exámenes de admisión de Bolivia, las plataformas tradicionales cometen dos errores críticos de diseño:
1. **Curriculares:** Clasifican las preguntas únicamente por "Materia" (ej: *Química*) o "Tema General" (ej: *Estequiometría*), impidiendo saber exactamente en qué micro-habilidad falla el estudiante.
2. **Financieros y Tecnológicos en IA:** Envían cada duda del estudiante a APIs de modelos de lenguaje en la nube (como OpenAI o Google Gemini), lo que genera un gasto recurrente insostenible en tokens (\$USD), respuestas lentas (3 a 8 segundos) y peligro de **alucinaciones** (donde la IA inventa requisitos o fechas de exámenes bolivianos).

**La solución de Selah** combina una **desagregación curricular en 3 niveles**, **agrupación familiar de problemas** y una **base de conocimiento semántica pre-calculada de Isa** que ofrece atención inmediata, 100% certera y a **costo cero (\$0.00 USD)**.

---

## 2. Jerarquía Curricular de 3 Niveles

Para que el diagnóstico de brechas sea quirúrgico, el programa de cada asignatura se descompone en tres capas estrictamente normalizadas:

```mermaid
graph TD
    A["Nivel 1: public.materias<br/>(Ej: 'quimica', 'fisica', 'lenguaje')"] --> B["Nivel 2: public.temas_materia<br/>(Ej: 'Estequiometría y Leyes Ponderales')"]
    B --> C["Nivel 3: public.subtemas_materia<br/>(Ej: 'Reactivo Limitante y en Exceso')"]
    C --> D["Familias Conceptuales de Problemas<br/>(Patrón matemático / Trampa recurrente)"]
    D --> E["Reactivo Canónico Principal (Examen Real)"]
    D --> F["Reactivos Gemelos Isomórficos (Variantes 2..10)"]
```

### Tabla Comparativa de Responsabilidades

| Nivel | Tabla en Base de Datos | Ejemplo Real | Propósito en Selah |
| :--- | :--- | :--- | :--- |
| **Nivel 1: Materia** | `public.materias` | `quimica` | Ponderación macro en el examen de admisión (ej: 25% del puntaje). |
| **Nivel 2: Tema (Capítulo)** | `public.temas_materia` | `tema-qui-estequiometria` | Unidad didáctica oficial del programa analítico de la universidad. |
| **Nivel 3: Subtema (Microconcepto)** | `public.subtemas_materia` | `subtema-qui-reactivo-limitante` | **Unidad atómica de evaluación.** Permite al algoritmo diagnosticar: *"No repruebas toda la estequiometría, fallas específicamente en reactivo limitante"*. |

---

## 3. Familias Conceptuales y Reactivos Gemelos (Unificación Total)

### 3.1. ¿Por qué una pregunta socrática sirve para todo?
Una pregunta de alta calidad pedagógica (con enunciado riguroso, distractores trampa justificados, solución paso a paso y tip de examen) **no debe estar aislada en una tabla separada**.

En Selah, el banco de preguntas está **100% unificado**. Cualquier reactivo pertenece a una `familia_concepto_id` y puede ser utilizado por el motor en cualquiera de las siguientes modalidades:

```mermaid
flowchart LR
    FAM["Familia Conceptual<br/>(1 Principal + 4 Gemelos)"] --> SIM["Simulacros Oficiales<br/>(PSA / Prefacultativo)"]
    FAM --> RETO["Reto Socrático Diario<br/>(Entrenamiento de 5 Fases)"]
    FAM --> DIAG["Diagnóstico AGI 20%<br/>(Detección de Brecha Inicial)"]
    FAM --> MICRO["Micro-Simulacro Diario<br/>(10 preguntas del subtema)"]
    FAM --> TRAMPA["Cuaderno de Trampas<br/>(Repaso inteligente pre-examen)"]
```

### 3.2. Ventajas del Modelo Isomórfico (Gemelos)
1. **Exámenes Infinitos sin Trampa de Memoria:** Si un alumno toma 4 simulacros completos antes de su examen de la UMSA o ESFM, el generador toma variantes alternas de la misma familia. El alumno **no puede memorizarse que "la respuesta es la C"**, porque los números y el contexto narrativo han cambiado.
2. **Comprobación de Dominio Real:** Si el estudiante falla la pregunta principal en el reto socrático, el sistema no le da la misma pregunta. Le entrega el **Gemelo #1** para verificar si comprendió el principio; y luego el **Gemelo #2** sin pistas para validar su maestría imparable.

---

## 4. Motor de Consultas a Isa a Costo Cero ($0 USD en Tokens)

### 4.1. Filosofía: *Cache-First Semantic Knowledge Base*
El 90% a 95% de las dudas que tienen los postulantes en Bolivia son recurrentes:
* *¿Por qué no es la opción B?*
* *¿Cómo calculo fracciones rápido sin calculadora?*
* *¿Qué diferencia hay entre el PSA y el Prefacultativo?*
* *¿Qué pasa si me bloqueo mentalmente en el examen?*

En lugar de consultar a un modelo de IA en la nube en cada interacción, Selah almacena estas consultas pre-analizadas en la tabla **`public.consultas_frecuentes_tutor`**.

### 4.2. Beneficios Clave

```
┌────────────────────────────────────────────────────────────────────────┐
│  MÉTRICA                     LLM EN LA NUBE (API)   ISA EN SELAH (DB)  │
├────────────────────────────────────────────────────────────────────────┤
│  Costo por Consulta          $0.005 a $0.02 USD     $0.0000 USD (CERO) │
│  Tiempo de Respuesta         3,000 a 8,000 ms       < 5 ms             │
│  Riesgo de Alucinación       Medio / Alto           0% (Curado)        │
│  Disponibilidad Offline      Imposible (Requiere red) 100% Funcional   │
│  Calibración Boliviana       Genérica               100% Oficial       │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 5. Diferenciación de Ámbitos: Convocatoria vs. Académico

La tabla `consultas_frecuentes_tutor` cuenta con llaves foráneas flexibles y opcionales (`NULLABLE`) para servir con precisión a cualquier contexto:

### 5.1. Matriz de Relaciones

```mermaid
classDiagram
    class consultas_frecuentes_tutor {
        +TEXT id PK
        +TEXT institucion_id FK (NULLable)
        +TEXT examen_admision_id FK (NULLable)
        +TEXT carrera_id FK (NULLable)
        +TEXT materia_id FK (NULLable)
        +TEXT tema_id FK (NULLable)
        +TEXT subtema_id FK (NULLable)
        +TEXT pregunta_id FK (NULLable)
        +TEXT familia_concepto_id (Herencia gemelos)
        +CHAR opcion_trampa_letra ('A'..'E')
        +TEXT pregunta_frecuente
        +TEXT[] palabras_clave (GIN Index)
        +TEXT pista_socratica_sin_spoiler
        +JSONB pasos_guia_socratica
        +TEXT respuesta_isa_markdown
        +TEXT analogia_didactica
        +TEXT tip_oro_examen
        +TEXT categoria
        +INT veces_consultada
        +INT votos_util
    }
```

### 5.2. Los Tres Ámbitos de Consulta

#### Caso A: Dudas de Convocatoria y Requisitos de Admisión
* **Campos poblados:** `institucion_id` (ej: `'esfm'`, `'umsa'`), `examen_admision_id` (ej: `'exam-umsa-med-psa'`), `carrera_id` (opcional).
* **Campos en NULL:** `materia_id = NULL`, `tema_id = NULL`.
* **Ejemplo:** *"¿Dónde se compra el valorado para el examen de la ESFM?"* o *"¿Cuántas plazas hay para Medicina UMSA?"*.
* **Comportamiento en UI:** Cuando el estudiante navega en su carrera activa (*Medicina UMSA*), Isa le ofrece automáticamente estas respuestas sin mezclar temas de otras universidades.

#### Caso B: Dudas Académicas y Fórmulas
* **Campos poblados:** `materia_id` (ej: `'quimica'`), `tema_id`, `subtema_id`, `pregunta_id` (opcional si es sobre un reactivo específico).
* **Campos en NULL:** `institucion_id = NULL`, `carrera_id = NULL`.
* **Ejemplo:** *"¿Por qué se resta el reactivo limitante y no el reactivo en exceso?"*.
* **Comportamiento en UI:** Isa despliega la explicación socrática, el despeje en LaTeX y la analogía cotidiana (*Mashal*).

#### Caso C: Estrategia, Gestión del Tiempo y Bloqueo Mental
* **Campos poblados:** Únicamente el contenido pedagógico.
* **Campos en NULL:** `institucion_id = NULL`, `materia_id = NULL` (Aplica a cualquier postulante del país).
* **Ejemplo:** *"¿Qué hago si me da un ataque de pánico o bloqueo mental durante el examen?"* (Protocolo 4-4-4).

---

## 6. Efecto UX de IA Real (Simulación de Streaming sin Red)

Para que el estudiante perciba a Isa como una IA conversacional en vivo:

1. **Píldoras Rápidas de Pregunta (Chips):**
   Al fallar un reactivo o revisar la convocatoria, el sistema muestra botones inteligentes con las dudas más probables:
   * `[ 💬 "¿Por qué la trampa era la opción B?" ]`
   * `[ 💬 "¿Cómo opero esto en 30 segundos sin calculadora?" ]`
   * `[ 💬 "Ver analogía simple de la vida real" ]`
2. **Latencia Natural Simulada (1.0 a 1.2 segundos):**
   Se activa un indicador animado:
   $$\text{"Isa está analizando tu procedimiento..."}$$
   con 3 puntos oscilantes. Esto genera en el cerebro del estudiante la expectativa psicológica de una respuesta computada.
3. **Efecto Máquina de Escribir (Streaming Typewriter):**
   El texto pre-almacenado en Markdown/LaTeX se renderiza de forma progresiva (palabra por palabra a 25 ms por palabra). El usuario siente que Isa está escribiendo exclusivamente para él.

---

## 7. Esquema DDL Blindado de las Tablas Académicas, Libros e IA (v6.9.0)

El esquema completo se encuentra activo en [01_ESTRUCTURA_SUPABASE_SELAH.sql](file:///d:/exameningreso/01_ESTRUCTURA_SUPABASE_SELAH.sql):

```sql
-- ============================================================================
-- 10. TABLA: subtemas_materia (Microconceptos, Fórmulas Clave y Flashcards)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.subtemas_materia (
  id TEXT PRIMARY KEY,
  tema_id TEXT NOT NULL REFERENCES public.temas_materia(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  codigo_subtema TEXT,
  formula_o_resumen_latex TEXT,
  dato_flashcard_frente TEXT,
  dato_flashcard_reverso TEXT,
  orden INTEGER DEFAULT 1,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================================
-- 11. TABLA: libros_bibliografia_oficial (Textos Guía, Libros Base y Leyes)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.libros_bibliografia_oficial (
  id TEXT PRIMARY KEY,
  materia_id TEXT REFERENCES public.materias(id) ON DELETE SET NULL,
  institucion_id TEXT REFERENCES public.instituciones(id) ON DELETE SET NULL,
  examen_admision_id TEXT REFERENCES public.examenes_admision(id) ON DELETE SET NULL,
  titulo_libro TEXT NOT NULL,
  autor_o_editorial TEXT,
  edicion_anio TEXT,
  tipo_documento TEXT NOT NULL DEFAULT 'TEXTO_GUIA_OFICIAL' CHECK (tipo_documento IN (
    'TEXTO_GUIA_OFICIAL', 'LIBRO_BASE', 'NORMA_LEGAL', 'COMPENDIO_EXAMENES'
  )),
  pdf_url TEXT,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================================
-- 12. TABLA: lecturas_base (Artículos y Textos Largos Compartidos)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.lecturas_base (
  id TEXT PRIMARY KEY,
  materia_id TEXT NOT NULL REFERENCES public.materias(id) ON DELETE CASCADE,
  tema_id TEXT REFERENCES public.temas_materia(id) ON DELETE SET NULL,
  subtema_id TEXT REFERENCES public.subtemas_materia(id) ON DELETE SET NULL,
  institucion_id TEXT REFERENCES public.instituciones(id) ON DELETE SET NULL,
  libro_id TEXT REFERENCES public.libros_bibliografia_oficial(id) ON DELETE SET NULL,
  titulo TEXT NOT NULL,
  contenido_markdown TEXT NOT NULL,
  autor_o_fuente TEXT,
  pagina_referencia TEXT,
  tiempo_lectura_segundos INTEGER NOT NULL DEFAULT 180,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================================
-- 13. TABLA: preguntas_banco_canonico (Banco Unificado + Página de Libro + Estadísticas)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.preguntas_banco_canonico (
  id TEXT PRIMARY KEY,
  materia_id TEXT NOT NULL REFERENCES public.materias(id) ON DELETE CASCADE,
  tema_id TEXT REFERENCES public.temas_materia(id) ON DELETE SET NULL,
  subtema_id TEXT REFERENCES public.subtemas_materia(id) ON DELETE SET NULL,
  lectura_id TEXT REFERENCES public.lecturas_base(id) ON DELETE SET NULL,
  libro_id TEXT REFERENCES public.libros_bibliografia_oficial(id) ON DELETE SET NULL,
  familia_concepto_id TEXT,
  es_pregunta_principal BOOLEAN NOT NULL DEFAULT true,
  variante_num INTEGER NOT NULL DEFAULT 1 CHECK (variante_num BETWEEN 1 AND 10),
  institucion_origen_id TEXT,
  gestion_examen_origen TEXT,
  fuente_bibliografica TEXT,
  pagina_referencia TEXT,
  cita_norma_legal TEXT,
  dificultad INTEGER NOT NULL DEFAULT 3 CHECK (dificultad BETWEEN 1 AND 5),
  tiempo_estimado_segundos INTEGER NOT NULL DEFAULT 90,
  pregunta_latex TEXT NOT NULL,
  imagen_url TEXT,
  analisis_trampa TEXT,
  solucion_paso_a_paso TEXT,
  tip_examen TEXT,
  analogia_mashal TEXT,
  regla_de_oro TEXT,
  pista_salvavidas TEXT,
  veces_respondida INTEGER NOT NULL DEFAULT 0,
  veces_acertada INTEGER NOT NULL DEFAULT 0,
  estado TEXT NOT NULL DEFAULT 'APROBADA' CHECK (estado IN ('BORRADOR', 'REVISION', 'APROBADA', 'OBSOLETA')),
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================================
-- 14. TABLA: opciones_pregunta (Bolsa Dinámica de Distractores con Tipo de Error)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.opciones_pregunta (
  id TEXT PRIMARY KEY,
  pregunta_id TEXT NOT NULL REFERENCES public.preguntas_banco_canonico(id) ON DELETE CASCADE,
  letra VARCHAR(4) NOT NULL, -- 'A'..'E' o 'D1'..'D20' para rotación de distractores
  texto_latex TEXT NOT NULL,
  imagen_url TEXT,
  es_correcta BOOLEAN NOT NULL DEFAULT false,
  tipo_trampa_cognitiva TEXT,
  explicacion_latex TEXT,
  veces_elegida INTEGER NOT NULL DEFAULT 0,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_pregunta_letra UNIQUE (pregunta_id, letra)
);

-- ============================================================================
-- 22. TABLA: consultas_frecuentes_tutor (Base Semántica de Isa IA a $0 Tokens)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.consultas_frecuentes_tutor (
  id TEXT PRIMARY KEY,
  institucion_id TEXT REFERENCES public.instituciones(id) ON DELETE CASCADE,
  examen_admision_id TEXT REFERENCES public.examenes_admision(id) ON DELETE CASCADE,
  carrera_id TEXT REFERENCES public.carreras_programas(id) ON DELETE CASCADE,
  materia_id TEXT REFERENCES public.materias(id) ON DELETE CASCADE,
  tema_id TEXT REFERENCES public.temas_materia(id) ON DELETE SET NULL,
  subtema_id TEXT REFERENCES public.subtemas_materia(id) ON DELETE SET NULL,
  pregunta_id TEXT REFERENCES public.preguntas_banco_canonico(id) ON DELETE SET NULL,
  familia_concepto_id TEXT,
  opcion_trampa_letra CHAR(1) CHECK (opcion_trampa_letra IN ('A', 'B', 'C', 'D', 'E')),
  pregunta_frecuente TEXT NOT NULL,
  palabras_clave TEXT[] DEFAULT '{}',
  pista_socratica_sin_spoiler TEXT,
  pasos_guia_socratica JSONB NOT NULL DEFAULT '[]'::jsonb,
  respuesta_isa_markdown TEXT NOT NULL,
  analogia_didactica TEXT,
  tip_oro_examen TEXT,
  categoria TEXT NOT NULL DEFAULT 'ACADEMICA' CHECK (categoria IN (
    'ACADEMICA',
    'TRAMPA_DISTRACTOR',
    'ESTRATEGIA_TIEMPO',
    'CONVOCATORIA_ADMISION',
    'BLOQUEO_SOCIOEMOCIONAL',
    'METODO_ESTUDIO'
  )),
  veces_consultada INTEGER NOT NULL DEFAULT 0,
  votos_util INTEGER NOT NULL DEFAULT 0,
  orden INTEGER DEFAULT 1,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================================
-- 23. TABLA: buzon_dudas_pendientes_ia (Flywheel de Mejora Continua de Isa)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.buzon_dudas_pendientes_ia (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID REFERENCES public.perfiles_usuario(id) ON DELETE SET NULL,
  institucion_id TEXT REFERENCES public.instituciones(id) ON DELETE SET NULL,
  carrera_id TEXT REFERENCES public.carreras_programas(id) ON DELETE SET NULL,
  materia_id TEXT REFERENCES public.materias(id) ON DELETE SET NULL,
  tema_id TEXT REFERENCES public.temas_materia(id) ON DELETE SET NULL,
  subtema_id TEXT REFERENCES public.subtemas_materia(id) ON DELETE SET NULL,
  pregunta_id TEXT REFERENCES public.preguntas_banco_canonico(id) ON DELETE SET NULL,
  familia_concepto_id TEXT,
  texto_consulta_estudiante TEXT NOT NULL,
  contexto_pantalla TEXT,
  frecuencia_reportada INTEGER NOT NULL DEFAULT 1,
  estado TEXT NOT NULL DEFAULT 'PENDIENTE' CHECK (estado IN ('PENDIENTE', 'CURADA_PUBLICADA', 'DESCARTADA')),
  faq_creada_id TEXT REFERENCES public.consultas_frecuentes_tutor(id) ON DELETE SET NULL,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  ultima_aparicion TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Índices de Alto Rendimiento (incluye GIN sobre palabras_clave)
CREATE INDEX IF NOT EXISTS idx_consultas_tutor_familia ON public.consultas_frecuentes_tutor(familia_concepto_id);
CREATE INDEX IF NOT EXISTS idx_consultas_tutor_palabras_gin ON public.consultas_frecuentes_tutor USING GIN (palabras_clave);
CREATE INDEX IF NOT EXISTS idx_buzon_dudas_estado ON public.buzon_dudas_pendientes_ia(estado, frecuencia_reportada DESC);
```

---

## 8. Banco de Semillas Reales Registradas en el Sistema

En [02_SEMILLAS_CONFIGURACION_SELAH.sql](file:///d:/exameningreso/02_SEMILLAS_CONFIGURACION_SELAH.sql#L330-L420) se encuentran insertadas las siguientes respuestas canónicas de Isa:

### Semilla 1: Admisión ESFM Plurinacional
* **ID:** `faq-conv-esfm-inscripcion-01`
* **Institución:** `esfm` | **Examen:** `exam-esfm-unico` | **Materia:** `NULL`
* **Pregunta:** *"¿Qué requisitos y pasos debo cumplir para inscribirme al examen de admisión de las ESFM?"*
* **Respuesta de Isa:** Explicación secuencial de los 4 pasos del Ministerio: 1) Depósito en Banco Unión, 2) Registro en plataforma DGFM, 3) Selección definitiva de especialidad y sede, 4) Boleta de habilitación impresa y C.I. original.
* **Tip de Isa:** *"Conserva siempre dos fotocopias de tu voucher bancario; el papel térmico suele borrarse antes del examen."*

### Semilla 2: Admisión Medicina UMSA (PSA vs. Prefacultativo)
* **ID:** `faq-conv-umsa-med-01`
* **Institución:** `umsa` | **Examen:** `exam-umsa-med-psa` | **Carrera:** `umsa-med-medicina` | **Materia:** `NULL`
* **Pregunta:** *"¿Qué diferencia hay entre postular por PSA o por Prefacultativo en Medicina UMSA?"*
* **Respuesta de Isa:** Análisis comparativo de ritmo: PSA como prueba directa de una sola jornada (72 segundos por pregunta) vs. Prefacultativo como curso semestral acumulativo. Puntaje histórico de corte: 75 a 80 puntos.

### Semilla 3: Desmontando la Trampa de Extrapolación (Lenguaje)
* **ID:** `faq-len-inferencia-01`
* **Materia:** `lenguaje` | **Institución:** `NULL`
* **Pregunta:** *"¿Cómo diferencio una inferencia válida de una extrapolación en comprensión lectora?"*
* **Respuesta de Isa:** Diferenciación entre consecuencia necesaria del texto vs. suposiciones subjetivas del postulante.
* **Analogía:** *"Eres un detective en un juicio: el juez solo acepta pruebas que estén en el expediente escrito; tus sospechas no cuentan."*

### Semilla 4: Operaciones sin Calculadora (Física y Matemáticas)
* **ID:** `faq-mat-calculadora-01`
* **Materia:** `matematicas` | **Institución:** `NULL`
* **Pregunta:** *"¿Se puede usar calculadora en el examen y cómo opero fracciones rápido?"*
* **Respuesta de Isa:** Prohibición estricta de calculadora científica en facultades públicas de Bolivia y técnica de simplificación cruzada previa antes de multiplicar.

### Semilla 5: Protocolo de Emergencia ante Bloqueo Mental (Psicotécnico)
* **ID:** `faq-adm-bloqueo-01`
* **Institución:** `NULL` | **Materia:** `NULL` (Aplica a nivel nacional)
* **Pregunta:** *"¿Qué debo hacer si entro en pánico o me bloqueo mentalmente durante el examen?"*
* **Respuesta de Isa:** Protocolo fisiológico 4-4-4 (bajar cortisol) + Salto táctico a materia fuerte para reactivar dopamina.

---

## 9. Conclusión y Estado del Arte en Selah (v7.0.0 — 28 Tablas Maestras)

Con este diseño arquitectónico blindado:
1. **La base de datos consolidó 28 tablas maestras** en [01_ESTRUCTURA_SUPABASE_SELAH.sql](file:///d:/exameningreso/01_ESTRUCTURA_SUPABASE_SELAH.sql) (incluyendo `tipos_institucion`, `libros_bibliografia_oficial`, `lecturas_base`, `buzon_dudas_pendientes_ia`, `sos_tareas_cache`, `sos_tareas_historial`, `eventos_simulacro_competitivo` y `participaciones_simulacro_competitivo`, y eliminando cualquier columna de reporte a terceros/padres).
2. **Isa IA guía tanto ANTES de responder (`pista_socratica_sin_spoiler` + `pasos_guia_socratica`) como DESPUÉS de responder (`respuesta_isa_markdown` + `opcion_trampa_letra`), heredando respuestas en todos los ejercicios gemelos vía `familia_concepto_id` a \$0 USD en tokens.**
3. **Aprendizaje continuo y herramientas tácticas offline:** Cualquier duda inédita cae en `buzon_dudas_pendientes_ia` para curaduría desde el Panel Administrador, mientras las tablas curriculares alimentan directamente las **Flashcards Relámpago (5s)**, el **Formulario Oficial de Bolsillo (PDF)**, la **Hoja Óptica OMR Imprimible**, el **Análisis de Fatiga cada 10 min**, el **Simulacro de Revancha** y la **Narración en Voz (`es-BO`)**.
