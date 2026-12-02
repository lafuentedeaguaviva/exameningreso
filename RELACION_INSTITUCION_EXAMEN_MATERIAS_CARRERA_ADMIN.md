# Arquitectura y Flujo de Unión: Institución ↔ Examen ↔ Materias ↔ Carrera

> **Propósito de este documento:** Explicar de forma clara y definitiva cómo se relacionan las tablas maestras en PostgreSQL ([01_ESTRUCTURA_SUPABASE_SELAH.sql](file:///d:/exameningreso/01_ESTRUCTURA_SUPABASE_SELAH.sql) y [02_SEMILLAS_CONFIGURACION_SELAH.sql](file:///d:/exameningreso/02_SEMILLAS_CONFIGURACION_SELAH.sql)) y cómo se conectan paso a paso desde el **Panel del Administrador** ([AdminDashboardView.tsx](file:///d:/exameningreso/src/components/admin/AdminDashboardView.tsx) y [AdminModals.tsx](file:///d:/exameningreso/src/components/admin/AdminModals.tsx)).

---

## 1. Principio Central: ¿Por qué Carrera NO se une directo a Materias?

En el sistema educativo superior de Bolivia, **las materias y sus porcentajes de evaluación pertenecen al Examen Oficial de Admisión (`public.examenes_admision`), no a una carrera aislada**:

1. **Exámenes Facultativos Compartidos:** En una misma facultad (por ejemplo, *Facultad de Ingeniería UMSA* o *FNI UTO*), carreras como *Ingeniería Civil*, *Ingeniería Industrial*, *Ingeniería Química* e *Ingeniería Electrónica* rinden **exactamente el mismo examen** con las mismas materias y ponderaciones.
2. **Exámenes Únicos Nacionales:** Las **27 ESFM y 21 Unidades Académicas (UA)** rinden un solo *Examen Único Nacional* del Ministerio de Educación (`exam-esfm-unico`). Del mismo modo, las **9 sedes departamentales de FATESCIPOL** comparten `exam-fatescipol`.
3. **Subsedes Provinciales (`SEDE_REGIONAL`):** Una carrera dictada en una subsede provincial (ej. *Enfermería en CRU Achacachi* o *Ingeniería en Sistemas en FINOR Montero*) pertenece físicamente a la **Subsede**, pero evalúa el examen oficial de su facultad o área académica.

**Ventaja arquitectónica:** Si una facultad o ministerio modifica la ponderación oficial de una materia (por ejemplo, *Matemáticas* sube de 45% a 50%), el administrador **edita una sola vez el Examen** y automáticamente todas las carreras de sede central y subsedes heredan el cambio sin duplicar registros ni provocar inconsistencias.

---

## 2. Diagrama Relacional en Base de Datos (El Triángulo Maestro)

```mermaid
erDiagram
    TIPOS_INSTITUCION ||--o{ INSTITUCIONES : "clasifica (tipo_institucion)"
    INSTITUCIONES ||--o{ INSTITUCIONES : "jerarquia (institucion_padre_id)"
    INSTITUCIONES ||--o{ EXAMENES_ADMISION : "organiza (institucion_id)"
    INSTITUCIONES ||--o{ CARRERAS_PROGRAMAS : "oferta en sede/facultad (institucion_id)"
    EXAMENES_ADMISION ||--o{ EXAMEN_MATERIAS : "compuesto por (examen_id)"
    MATERIAS ||--o{ EXAMEN_MATERIAS : "evaluada en (materia_id)"
    EXAMENES_ADMISION ||--o{ CARRERAS_PROGRAMAS : "evalua ingreso de (examen_admision_id)"
    MATERIAS ||--o{ TEMAS_MATERIA : "desglosa (materia_id)"
    TEMAS_MATERIA ||--o{ SUBTEMAS_MATERIA : "contiene (tema_id)"
    MATERIAS ||--o{ PREGUNTAS_BANCO_CANONICO : "nutre reactivos (materia_id)"
```

### Resumen exacto de llaves foráneas (`FK`)

| Tabla en Supabase | Llaves Foráneas (`FK`) | Rol exacto en la arquitectura |
| :--- | :--- | :--- |
| `public.tipos_institucion` | *(Ninguna — raíz)* | Define los 7 tipos válidos (`UNIVERSIDAD`, `FACULTAD`, `ESCUELA_NORMAL`, `SEDE_REGIONAL`, etc.). |
| `public.instituciones` | `tipo_institucion` → `tipos_institucion(id)`<br>`institucion_padre_id` → `instituciones(id)` | Representa el árbol institucional de 1, 2 o 3 niveles (`Universidad` → `Facultad` / `Subsede`, o `DGFM` → `ESFM` → `UA`). |
| `public.materias` | *(Ninguna — catálogo único)* | Lista canónica sin duplicados (`mat`, `fis`, `qui`, `bio`, `leng`, `his_bol`, `geo`, `psi`, `normativa_pedagogica`). |
| `public.examenes_admision` | `institucion_id` → `instituciones(id)` | Define el examen oficial real (modalidad, duración en minutos y total de preguntas). |
| `public.examen_materias` | `examen_id` → `examenes_admision(id)`<br>`materia_id` → `materias(id)` | **Puente Examen ↔ Materias:** asigna qué materias entran al examen, cuántas preguntas tiene cada una y su `%` (suma = `100%`). |
| `public.carreras_programas` | `institucion_id` → `instituciones(id)`<br>`examen_admision_id` → `examenes_admision(id)` | **Cierra la unión:** indica **dónde se estudia** la carrera (`institucion_id`) y **qué examen rinde** (`examen_admision_id`), heredando así todas sus materias y porcentajes. |

---

## 3. Cómo se unen paso a paso en el Panel del Administrador

El menú lateral izquierdo de la consola administrativa sigue estrictamente el orden de dependencias de PostgreSQL para evitar errores de llave foránea:

```mermaid
flowchart LR
    P1["Paso 1: Tipos de Institución"] --> P2["Paso 2: Instituciones (Padres, Facultades y Subsedes)"]
    P2 --> P3A["Paso 3A: Materias Canónicas"]
    P3A --> P3B["Paso 3B: Exámenes + Ponderación 100%"]
    P2 --> P4["Paso 4: Carreras y Programas"]
    P3B --> P4
    P3A --> P5["Paso 5: Temas, Subtemas y Preguntas"]
```

### Paso 1 — `Tipos de Institución` (`public.tipos_institucion`)
- Botón: **`+ Nuevo Tipo de Institución`**.
- Creas o verificas las categorías base (`UNIVERSIDAD`, `FACULTAD`, `ESCUELA_NORMAL`, `SEDE_REGIONAL`, `COLEGIO_MILITAR`, `ACADEMIA_POLICIAL`, `INSTITUTO_TECNICO`).

### Paso 2 — `Instituciones` (`public.instituciones`)
- Botón: **`+ Nueva Institución`**.
- Eliges si es:
  1. **🏛️ Institución Principal (Sin padre):** `institucion_padre_id = NULL` (ej. `UMSA`, `UTO`, `ANAPOL`, `COLMIL`, `ESFM`).
  2. **↳ Facultad / Sede / Dependencia:** seleccionas de qué institución depende (`institucion_padre_id`), permitiendo crear Facultades (`FACULTAD`), Normales (`ESCUELA_NORMAL`) o Subsedes (`SEDE_REGIONAL`, incluidas las Unidades Académicas `UA` hijas de una ESFM).

### Paso 3 — `Materias & Exámenes` (`materias` + `examenes_admision` + `examen_materias`)
Esta pestaña está dividida en dos bloques:
1. **Bloque Superior (`+ Nueva Materia`):** Registras las materias **una sola vez** para toda la plataforma (ej. `bio` = Biología, `qui` = Química, `mat` = Matemáticas). Aquí todavía no pertenecen a ninguna carrera.
2. **Bloque Inferior (`+ Nuevo Examen Oficial`):**
   - Seleccionas la **Institución / Facultad Organizadora** (`institucion_id`).
   - Defines modalidad (`PSA_DIRECTO`, `EXAMEN_UNICO_FACULTAD`, `EXAMEN_UNICO_NACIONAL`, etc.), duración y cantidad de preguntas.
   - **Aquí unes las Materias:** seleccionas del catálogo cada materia que entra en ese examen y defines su **porcentaje (`%`)** y **número de preguntas** hasta que el indicador muestre **`Suma: 100%`**.

### Paso 4 — `Carreras & Programas` (`public.carreras_programas`)
- Botón: **`+ Nueva Carrera`**.
- Aquí se unen la **Institución** y las **Materias (vía Examen)** mediante dos selectores:
  1. **`Facultad / Sede / Institución` (`institucion_id`):** Seleccionas la facultad, normal o subsede exacta donde se dicta la carrera.
  2. **`Examen de Admisión` (`examen_admision_id`):** Seleccionas el examen creado en el Paso 3.
- **Resultado inmediato:** Al guardar la carrera, su tarjeta muestra la sede/facultad donde se cursa, su puntaje de corte propio y la lista completa de **materias y porcentajes heredados automáticamente del examen vinculado**.

### Paso 5 — `Temas, Subtemas & Preguntas` (`temas_materia` → `subtemas_materia` → `preguntas_banco_canonico`)
- Los temas, subtemas y preguntas del banco oficial se vinculan a la **`materia_id`** canónica (y opcionalmente a `institucion_origen_id`).
- Cuando un estudiante postula a una **Carrera**, el simulador y el motor diagnóstico leen:
  `Carrera` → `examen_admision_id` → `examen_materias` (% por `materia_id`) → `preguntas_banco_canonico` de esas materias.

---

## 4. Ejemplos Reales Cargados en `02_SEMILLAS_CONFIGURACION_SELAH.sql`

### Caso A: Sede Central vs. Subsede Provincial en la UMSA
| Carrera | `institucion_id` (Dónde se estudia) | `examen_admision_id` (Qué examen da) | Puntaje Corte | Materias heredadas automáticamente |
| :--- | :--- | :--- | :---: | :--- |
| **Medicina** (`umsa-medicina`) | `umsa-fment` *(Facultad en La Paz)* | `exam-umsa-fment` | `89.50` | Biología `35%`, Química `30%`, Física `20%`, Lenguaje `15%` |
| **Enfermería (CRU Achacachi)** (`umsa-achacachi-enfermeria`) | `umsa-cru-achacachi` *(Subsede Regional)* | `exam-umsa-fment` | `58.00` | Biología `35%`, Química `30%`, Física `20%`, Lenguaje `15%` |

### Caso B: Jerarquía de 3 Niveles en Normales (DGFM → ESFM → Unidad Académica UA)
- **Nivel 1 (Matriz Nacional):** `esfm` (*Dirección General de Formación de Maestros*) → organiza el examen `exam-esfm-unico` (*Lenguaje 30%, Normativa/Ley 070 25%, Historia de Bolivia 25%, Matemáticas 20%*).
- **Nivel 2 (ESFM Departamental):** `esfm-simon-bolivar` (`institucion_padre_id = 'esfm'`) → dicta *Educación Primaria Comunitaria Vocacional* (`esfm-sb-primaria`, corte `76.00`) vinculada a `exam-esfm-unico`.
- **Nivel 3 (Subsede / Unidad Académica):** `ua-caranavi` (`institucion_padre_id = 'esfm-simon-bolivar'`, tipo `SEDE_REGIONAL`) → dicta *Educación Primaria (UA Caranavi)* (`ua-caranavi-primaria`, corte `70.00`) vinculada también a `exam-esfm-unico`.

---

## 5. Reglas de Oro para Administradores

1. **Nunca dupliques una materia por carrera o universidad:** *Matemáticas* (`mat`) se crea una sola vez en `public.materias`; lo que cambia entre facultades es su porcentaje en `public.examen_materias`.
2. **Verifica siempre el `100%` en cada Examen:** La suma de `ponderacion_porcentaje` en `public.examen_materias` para cada examen debe ser exactamente `100.00%`.
3. **Asigna la carrera al nodo más específico donde se estudia:** Si una carrera se cursa en una Facultad (`umsa-fni`) o en una Subsede (`uagrm-finor`, `ua-sacaba`, `fatescipol-el-alto`), su `institucion_id` debe apuntar a esa Facultad o Subsede específica, no solo a la universidad raíz.
