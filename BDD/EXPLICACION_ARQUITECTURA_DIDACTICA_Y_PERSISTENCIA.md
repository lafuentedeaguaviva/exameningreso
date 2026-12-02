# Arquitectura Integral del Módulo Académico: COLMIL y ESFM

Este documento describe con detalle técnico y pedagógico el funcionamiento del sistema de preparación vocacional (Colegio Militar del Ejército **COLMIL** y Escuelas Superiores de Formación de Maestros **ESFM**), explicando cómo conviven las **Cápsulas Didácticas**, los **Simulacros Oficiales** y la **Persistencia de Datos en Supabase**.

---

## 1. Visión General: Los Dos Pilares del Sistema

El sistema divide el aprendizaje del postulante en dos grandes capas complementarias:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        PLATAFORMA DEL ESTUDIANTE                       │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
         ┌──────────────────────────┴──────────────────────────┐
         ▼                                                     ▼
┌──────────────────────────────┐              ┌──────────────────────────────┐
│   PILAR 1: MISIONES          │              │   PILAR 2: SIMULACROS        │
│   DIDÁCTICAS (30 DÍAS)       │              │   Y EVALUACIONES             │
├──────────────────────────────┤              ├──────────────────────────────┤
│ • Aprende con Manzanas       │              │ • Reactivos Oficiales 1-916  │
│ • Diagramas SVG de figuras   │              │ • Examen contrarreloj        │
│ • Pizarra de trampas         │              │ • Detección de áreas débiles │
│ • Gamificación progresiva    │              │ • Calibración del estudiante │
└──────────────────────────────┘              └──────────────────────────────┘
```

---

## 2. Pilar 1: Cápsulas Didácticas ("Aprende con Manzanas")

Las cápsulas están diseñadas para que el cadete o postulante entienda conceptos difíciles en menos de 15 minutos sin memorización a ciegas.

### A. Estructura de cada Cápsula en 3 Pasos
Cada una de las 30 misiones contiene 3 fases didácticas fijas:

1. **Paso 1: El Secreto (Fácil) / Analogía Cotidiana**
   - Se explica el fenómeno con analogías de la vida real (ej. *"Un dado con un punto rojo"*, *"Una manzana lanzada en un tren"*, *"El sitio de Boquerón comparado con los 300 espartanos"*).
   - Contiene **"El Truco Clave"**: Una regla corta de descarte inmediato (ej. *"Identifica una marca asimétrica y síguela con el dedo"*).

2. **Paso 2: Pizarra con Trampas**
   - Muestra una pregunta típica de admisión.
   - Si la pregunta es de **Física**, **Matemáticas** o **Psicotécnico/Figuras**, se dibuja automáticamente un **diagrama interactivo en SVG**:
     - *Rotaciones Espaciales*: Muestra la flecha inicial con el punto rojo girando 90° en sentido horario.
     - *Series de Dominó*: Muestra las fichas reales demostrando que después del 6 viene el 0 (blanca).
     - *Vectores y Proyectiles*: Muestra las fuerzas coplanares y la trayectoria parabólica.
   - Desglosa las opciones con `esTrampa: true` y `esTrampa: false`, explicando exactamente por qué cada distractor es una trampa.

3. **Paso 3: Tu Turno (Práctica Activa)**
   - Una pregunta equivalente para que el estudiante aplique lo aprendido.
   - Cuenta con el botón **"¿Dudas? Dame una Pista Fácil (Salvavidas)"**.
   - Al responder correctamente, se activa el botón de **"Completar Misión"**.

---

## 3. ¿Cómo se Personalizan las Misiones para Cada Estudiante?

El sistema no presenta una ruta rígida e idéntica a todos los alumnos:

1. Cuando un estudiante rinde su evaluación diagnóstica o un simulacro, el motor analiza su rendimiento por áreas (*Psicotécnico y Figuras*, *Historia Militar*, *Física y Matemáticas*, *Lenguaje*).
2. El sistema identifica su **área más crítica** (la de menor porcentaje de aciertos).
3. Automáticamente, la **Misión 1 de su plan se recalibra**:
   - Si su debilidad fue Psicotécnico ➔ `Misión 1: Vence tu punto más débil (Psicotécnico y Figuras)`.
   - Si su debilidad fue Física ➔ `Misión 1: Vence tu punto más débil (Física y Vectores)`.
4. De esta manera, el estudiante comienza reforzando lo que realmente le cuesta antes de avanzar a temas más complejos.

---

## 4. Persistencia de Datos y Acceso Multidispositivo

Una duda frecuente es: *¿Qué pasa si el estudiante cierra sesión o abre la plataforma desde su celular?*

### A. Almacenamiento en Supabase (`academico_mision_progreso`)
Para evitar pérdida de datos, la plataforma utiliza una tabla única y optimizada en Supabase:

```sql
CREATE TABLE IF NOT EXISTS public.academico_mision_progreso (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  institucion_id TEXT NOT NULL DEFAULT 'militar', -- 'militar' o 'esfm'
  mision_dia INT NOT NULL,                        -- Día completado (1 al 30)
  ciclo INT NOT NULL DEFAULT 1,                   -- Ronda de entrenamiento
  completada BOOLEAN NOT NULL DEFAULT TRUE,
  fecha_completada TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_usuario_mision UNIQUE (usuario_id, institucion_id, ciclo, mision_dia)
);
```

### B. ¿Se guardan las 30 misiones o solo las completadas?
* **Solo se guardan las misiones completadas**:
  - Al iniciar un cadete, tiene **0 registros** (máxima ligereza y velocidad).
  - Al terminar la Misión 1, se inserta **1 fila**.
  - Si el estudiante abandona y vuelve días después, la plataforma consulta:
    ```sql
    SELECT mision_dia FROM academico_mision_progreso 
    WHERE usuario_id = '...' AND institucion_id = 'militar';
    ```
  - Si devuelve `[1, 2, 3]`:
    - Las misiones 1, 2 y 3 se dibujan con **Medalla Verde y Check** (Completadas).
    - La Misión 4 se dibuja **Desbloqueada** (Abierta con botón verde de inicio).
    - Las misiones 5 a 30 permanecen **Bloqueadas con Candado Gris**.

### C. ¿Cambia la Misión 4 al entrar por otro dispositivo?
* **No, la Misión 4 es determinista y no cambia.**
* El contenido de la Misión 4 (*Batalla de Boquerón* en COLMIL o *Lectura Crítica* en ESFM) forma parte del temario curricular establecido en el código frontend. Al abrir la app en su teléfono o laptop, encontrará exactamente la misma lección, con las mismas pistas y las mismas preguntas.

### D. Resiliencia Híbrida (Con y Sin Internet)
* Cada vez que se completa una misión, el sistema ejecuta dos acciones simultáneas:
  1. Guarda en `localStorage` del navegador para respuesta instantánea visual en pantalla.
  2. Envía un `upsert` a Supabase en segundo plano. Si el usuario pierde conexión momentáneamente, la app sigue funcionando y sincroniza en cuanto vuelve el internet.

---

## 5. Pilar 2: Banco de Simulacros (Reactivos 1 al 916)

Los simulacros evalúan al cadete en condiciones reales de examen (contrarreloj y bajo presión):

* **Ubicación**: En Supabase, en las tablas normalizadas `academico_pregunta`, `academico_opcion_respuesta` y `academico_guia_socratica`.
* **Archivos Fuente SQL**:
  - `parte_01_colmil_preguntas_1_a_160.sql`
  - `parte_02_colmil_preguntas_161_a_300.sql`
  - ... hasta la `parte_07_colmil_preguntas_901_a_916.sql`.
* **Manejo de Figuras en Simulacros**:
  - Las preguntas psicotécnicas de la base de datos están redactadas para evaluar la capacidad de cálculo y visión espacial mental (ej. giros angulares acumulados, secuencias cíclicas).
  - En las lecciones didácticas se apoya con el componente vectorial `DiagramaDidacticoMilitar.jsx` que genera dinámicamente las rotaciones y los bloques de dominó en pantalla.

---

## 6. Arquitectura Unificada: ESFM vs COLMIL

El sistema no genera código duplicado ni tablas independientes por institución. Ambos módulos se rigen bajo los mismos principios:

| Característica | Módulo Militar (COLMIL) | Módulo Normalista (ESFM) |
| :--- | :--- | :--- |
| **Institución ID** | `'militar'` | `'esfm'` |
| **Enfoque Temático** | Psicotécnico, Historia FFAA, Balística, Geografía | Comprensión Lectora, Razonamiento, Ley 070 |
| **Persistencia** | `academico_mision_progreso` | `academico_mision_progreso` |
| **Progreso Local** | `militar_misiones_completadas` | `esfm_misiones_completadas` |
| **Servicio de Conexión** | `diagnosticoService.js` | `diagnosticoService.js` |
| **Cápsula Didáctica** | `CapsulaAprendizajeDidactico.jsx` | `CapsulaAprendizajeDidactico.jsx` |

---

## 7. Flujo del Nuevo Ciclo / Rondas de Refuerzo

Cuando un estudiante llega a la Misión 30 y completa el 100% de la ruta:
1. El sistema despliega el **Trofeo de Convocatoria**.
2. Se habilita el botón: **"Generar Nuevo Ciclo de Refuerzo"**.
3. Al pulsarlo:
   - El ciclo avanza a `ciclo = 2`.
   - Se limpian los checks para que el estudiante pueda volver a rendir las misiones contrarreloj.
   - Las misiones reciben el distintivo *(Ronda 2 - Refuerzo de Velocidad)*.
   - Los datos del ciclo 1 quedan archivados en Supabase bajo `ciclo: 1`, y el nuevo ciclo se registra bajo `ciclo: 2`.
