# PLAN MAESTRO: MÓDULO DE REFUERZO ESCOLAR Y UNIVERSITARIO
## Arquitectura Limpia, Unificada, Persistencia en BDD y Control Inteligente de Tokens

---

## 1. Principio Rector: Cero Enredos y Código Unificado
Para evitar duplicar código, tablas o crear un sistema disperso, el **Módulo de Refuerzo Escolar y Universitario** utiliza **exactamente la misma arquitectura** probada en COLMIL y ESFM:

1. **Mismo motor de Cápsulas Didácticas ("Aprende con Manzanas")**: 3 pasos (Analogía, Pizarra con Trampas y Práctica Activa).
2. **Misma tabla universal de progreso**: `academico_mision_progreso` (multitenant con `institucion_id = 'escolar'` o `'universitario'`).
3. **Mismo motor de Simulacros**: Exámenes bimestrales o parciales contrarreloj.
4. **Nuevo Componente Socrático: "SOS Tareas"**: Con **estrategia de bajo consumo de tokens** para no incurrir en gastos desmedidos de IA.

---

## 2. Los 3 Pilares del Módulo Escolar

En la pantalla del estudiante existirá un selector superior con 3 pestañas claras:

```
┌────────────────────────────────────────────────────────────────────────┐
│                   MÓDULO 01: REFUERZO ESCOLAR                          │
│          [Curso: 5° Secundaria]  [Materia: Matemáticas]                │
├─────────────────────┬───────────────────────────┬──────────────────────┤
│ 🎯 Pestaña 1:       │ ✍️ Pestaña 2:             │ 📝 Pestaña 3:        │
│ 30 Misiones         │ SOS Tareas                │ Simulacros           │
│ Didácticas          │ (Tutor Socrático)         │ Bimestrales          │
└─────────────────────┴───────────────────────────┴──────────────────────┘
```

---

## 3. Pestaña 1: Las 30 Misiones Escolares (Costo de IA: 0 TOKENS)

* **¿Cómo funciona?**
  Igual que en COLMIL/ESFM: catálogo precargado de 30 lecciones clave por materia (Álgebra, Física, Química, etc.) en `src/data/misionesDidacticasEscolar.js`.
* **Costo de Tokens de IA**: **$0.00 (Cero Tokens)**.
  - Al ser contenido estructurado en el frontend con gráficos SVG automáticos (`DiagramaDidactico`), no gasta ni una llamada a la API de IA.
* **Persistencia en Base de Datos**:
  - Se guarda automáticamente en la tabla que ya creamos:
    ```sql
    INSERT INTO academico_mision_progreso (usuario_id, institucion_id, mision_dia, ciclo)
    VALUES ('...', 'escolar', 1, 1);
    ```

---

## 4. Pestaña 2: SOS Tareas (Resolución Paso a Paso Inteligente)
Aquí es donde el alumno sube su tarea, documento o ejercicio cuando no sabe cómo resolverlo. Para responder con máxima precisión pedagógica según la disciplina, el submódulo se organiza en **modalidades de especialización técnica**:

### 4.1. Detalle de los Módulos de Especialización SOS (Colegio y Universidad)

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        MODALIDADES ESPECIALIZADAS EN SOS TAREAS                        │
├──────────────────────────────┬─────────────────────────────┬───────────────────────────┤
│ 🔬 1. STEM y Ciencias        │ 📚 2. Redacción y RAG       │ 💻 3. Computación y       │
│    Exactas                   │    Textual                  │    Sistemas (Técnicas)    │
│ • OCR matemático             │ • RAG + Procesador Docs     │ • Ofimática / Depuración  │
│ • Motor simbólico / pasos    │ • Extracción PDF (<= 5 pág) │ • Algoritmos / SQL / UML  │
│ • Gráficas 2D/3D interactivas│ • Citación APA 7ma / IEEE   │ • Explicación de sintaxis │
└──────────────────────────────┴─────────────────────────────┴───────────────────────────┘
```

#### Módulo 1: STEM y Ciencias Exactas
* **Tipo de Tarea**: Problemas de cálculo diferencial/integral, álgebra lineal, cinemática, dinámica, estequiometría, química orgánica, circuitos y balances contables.
* **Stack Tecnológico Sugerido**:
  - **OCR Matemático**: Visión multimodal (GPT-4o / DeepSeek VL) o Mathpix API para digitalizar fórmulas manuscritas desde el cuaderno o pizarrón.
  - **Motor Simbólico y Verificación**: SymPy / Wolfram API / DeepSeek con prompting algebraico formal para garantizar exactitud numérica.
  - **Visualización Gráfica**: Componentes interactivos basados en Plotly, Chart.js o SVG matemático interactivo (curvas 2D, parábolas, planos vectoriales 3D).
* **🎯 Qué busca el estudiante en un software**:
  1. **Explicación paso a paso**: Desglose algebraico exhaustivo sin saltarse pasos intermedios ni cambios de signo.
  2. **Visualización gráfica interactiva**: Curva o gráfico 2D/3D inmediato para visualizar la función o el fenómeno físico.
  3. **Verificación del resultado final**: Comprobación matemática destacada con unidades correctas y advertencia de la trampa típica donde reprueban en el examen.
  4. **Plantillas guiadas paso a paso**: Esquemas preestructurados (ej: Planteamiento ➔ Datos ➔ Ecuación ➔ Despeje ➔ Comprobación) que enseñan a ordenar el desarrollo.

#### Módulo 2: Redacción y Análisis Textual
* **Tipo de Tarea**: Ensayos argumentativos, resúmenes analíticos, fichas de lectura crítica, parafraseo académico y citación bibliográfica normalizada.
* **Stack Tecnológico Sugerido**:
  - **LLM con Arquitectura RAG**: Generación Aumentada por Recuperación utilizando embeddings locales/vectoriales (ChromaDB / Pinecone / Supabase pgvector).
  - **Procesador de Documentos**: Extractor optimizado de texto PDF y Word (pdfjs-dist / docx parser) con segmentación semántica (chunks).
  - **Reglas de Formateo**: Motor de normas de estilo APA (7ma edición) e IEEE.
* **🎯 Qué busca el estudiante en un software**:
  1. **Extracción de ideas clave de PDFs**: Ingesta y análisis de documentos de hasta 5 páginas por sesión, sintetizando tesis central, premisas y conclusiones.
  2. **Corrección de estilo**: Mejoras en claridad, vocabulario formal y eliminación de redundancias o muletillas.
  3. **Detección de coherencia argumentativa**: Análisis lógico entre premisas y conclusiones, alertando sobre contradicciones o falacias.
  4. **Formateador automático de citas**: Generación precisa de referencias bibliográficas y citas parentéticas en normas **APA (7ma edición)** e **IEEE**.
  5. **Plantillas guiadas de redacción**: Estructuras predefinidas para ensayos (Introducción con tesis, Argumentos con evidencia, Contraargumento y Conclusión).

#### Módulo 3: Tareas Técnicas y de Computación
* **Tipo de Tarea**: Presentes en ramas de Sistemas, Informática, Negocios, Contabilidad y Diseño.
  - **En Colegio**:
    - Manejo de hojas de cálculo (fórmulas lógicas, funciones `BUSCARV/VLOOKUP`, `SI/IF`, tablas dinámicas y gráficos).
    - Procesamiento de textos académicos y diapositivas de exposición.
  - **En Universidad**:
    - Tareas de programación (Python, Java, C++, JavaScript) y depuración de código.
    - Algoritmos, estructuras de datos y consultas SQL de base de datos.
    - Modelado de bases de datos (Entidad-Relación), diagramas UML (casos de uso, clases) o flujos de procesos (BPMN).
* **Stack Tecnológico Sugerido**:
  - **Analizador de Sintaxis / Linter AST**: Parser de código para tracing de errores.
  - **Generador de Diagramas**: Sintaxis Mermaid.js para renderizar diagramas de flujo, UML y esquemas de BD sin coste de imágenes pesadas.
  - **Motor de Consultas / Sandbox**: Ejecutor o simulador de salidas en consola y tablas relacionales.
* **🎯 Qué busca el estudiante en un software**:
  1. **Explicación de errores de sintaxis**: Por qué falló el código o la fórmula de Excel, explicado en lenguaje humano sin jerga incomprensible.
  2. **Documentación de funciones**: Comentarios claros línea por línea indicando qué entra, qué se transforma y qué retorna.
  3. **Generación de casos de prueba**: Tablas de entrada/salida esperada para validar que el algoritmo o consulta SQL funciona con casos borde (corner cases).
  4. **Plantillas guiadas de código y diagramas**: Patrones estándar de desarrollo y esqueletos de código limpios listos para rellenar.

---

### 4.2. Entradas Multimodales de Tarea y Formatos de Salida

El sistema permite al estudiante ingresar su problema en cualquier formato que tenga a mano, distinguiendo claramente cada tipo de archivo en la interfaz:

#### A. Entradas de Tarea Admitidas (Distinción Visual Automática)
1. **Texto Manual / Pegado**: Campo de texto para escribir el enunciado o pegar fragmentos de preguntas.
2. **Fotografía (JPG, PNG, WebP)**: Foto del cuaderno manuscrito, fotocopia o captura del pizarrón con previsualización inmediata.
3. **Documento PDF (`.pdf`)**: Extracción automática de texto página por página (hasta 5 páginas) con selector de hoja para resolver sólo el ejercicio de interés y no quemar tokens.
4. **Documento Word (`.docx`)**: Lectura de consignas o ensayos directo desde archivos Word de tareas escolares o universitarias.

#### B. Exportación de la Solución (Salida para el Estudiante)
* **Descarga en Word (`.docx`)**: Generación de un documento de Word limpio, estructurado y listo para imprimir o presentar como anexo.
* **Descarga / Impresión en PDF**: Exportación en formato hoja de examen / informe de estudio impecable con un solo clic.

#### C. Las 2 Capas Universales SIEMPRE ACTIVAS (Transversales a Todos los Módulos)
Sin importar si el alumno elige **STEM**, **Redacción** o **Computación**, la respuesta del tutor entrega **SIEMPRE Y EN CONJUNTO CON LAS DEMÁS OPCIONES**:

1. 🍎 **Explicación con Manzanas (SIEMPRE DISPONIBLE)**:
   - Una analogía visual y cotidiana (dinero, recetas, balanzas, carritos, cajas sorpresa o compras del mercado).
   - Desarma el misterio conceptual y asegura que el alumno entienda el principio intuitivo antes de enfrentarse a los pasos técnicos, fórmulas o líneas de código.
2. 📋 **Resumen Ejecutivo / Ficha de Estudio (SIEMPRE DISPONIBLE)**:
   - Síntesis de alto impacto en 3–5 viñetas con los puntos esenciales del problema o texto.
   - Ideal para repaso rápido antes del examen o como ficha nemotécnica.
3. 📝 **Procedimiento Limpio con Plantilla Guiada**: Explicación del porqué de cada paso sin saltos mágicos.
4. ⚠️ **La Trampa Común de Examen**: Alerta explícita sobre el error típico donde se reprueba.
5. 🎯 **Ejercicio Gemelo / Caso de Prueba**: Problema espejo para poner a prueba el entendimiento inmediatamente.

---

### 4.3. Estrategia Crucial: Control de Tokens y Costos de IA (Ahorro Inteligente)
El error típico es llamar a la IA para cada clic del estudiante, lo que gasta miles de tokens rápidamente. Aplicaremos una **estrategia de ahorro rigurosa**:

#### Capa A: Caché Global en Supabase por Hash (Ahorro del 60% al 80% de Tokens)
* Muchos estudiantes del mismo curso tienen **la misma tarea del colegio, la misma práctica de cálculo o el mismo PDF de lectura universitaria**.
* Cuando un alumno envía un ejercicio, consulta o PDF:
  - Se genera un hash determinista normalizado: `${modalidad}_${materia}_${hashTexto}`.
  - Se busca en `escolar_tareas_cache`. Si ya existe ➔ **Se entrega la solución instantánea con 0 tokens gastados**.
  - Si es nuevo ➔ Se ejecuta la IA **una sola vez**, se almacena en la caché compartida y queda lista para el resto de alumnos.

#### Capa B: Prompts Ultraconcisos y Formato JSON Estricto
* Prompts calibrados para no superar los 350-500 tokens de salida:
  ```json
  {
    "modalidad": "stem" | "redaccion" | "computacion",
    "tema": "Tema o algoritmo implicado",
    "resumenEjecutivo": "Síntesis en 3 a 5 viñetas clave del problema o lectura",
    "analogiaManzanas": "La intuición cotidiana explicada con manzanas",
    "pasosResolucion": [
      {"paso": 1, "titulo": "...", "explicacion": "...", "formula_o_codigo": "..."}
    ],
    "resultadoVerificado": "Resultado final o código depurado",
    "trampaOErrorComun": "Error típico donde la mayoría se equivoca",
    "ejercicioGemeloOCasosPrueba": "Problema similar o casos de prueba de validación"
  }
  ```
* Se prohiben respuestas con palabrería introductoria o saludos/despedidas para minimizar tokens al máximo.

#### Capa C: Segmentación y Límite de Ingesta (Protección contra PDFs Masivos)
* En documentos extensos (PDFs o Word), se procesan exclusivamente las páginas o párrafos seleccionados por el estudiante (máximo 3 a 5 páginas), evitando enviar documentos completos de 50 páginas al LLM.
*(Nota: El sistema de cobro o cuota mediante EduCoins se evaluará e integrará posteriormente según la definición de negocio).*

---

## 5. Diseño de Tablas en Base de Datos (Limpio y sin enredos)

Solo agregaremos **2 tablas muy sencillas** en Supabase para soportar todo esto:

### Tabla 1: `escolar_tareas_historial`
Guarda el cuaderno de tareas del estudiante para que pueda estudiar antes de sus exámenes:

```sql
CREATE TABLE IF NOT EXISTS public.escolar_tareas_historial (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  modalidad_sos TEXT NOT NULL DEFAULT 'stem', -- 'stem', 'redaccion', 'computacion'
  materia TEXT NOT NULL,                  -- 'Matemáticas', 'Física', 'Química', 'Programación', 'Lenguaje'
  curso TEXT NOT NULL,                    -- '5_secundaria', '1_universitario'
  enunciado_pregunta TEXT NOT NULL,       -- El texto del problema o ejercicio
  imagen_url TEXT,                        -- Si subió foto del cuaderno (opcional)
  solucion_json JSONB NOT NULL,           -- Pasos detallados generados
  guardado_favorito BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS: Cada alumno solo ve su historial
ALTER TABLE public.escolar_tareas_historial ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Alumnos ven sus propias tareas" 
ON public.escolar_tareas_historial FOR SELECT TO authenticated 
USING (auth.uid() = usuario_id);
```

### Tabla 2: `escolar_tareas_cache` (El escudo de ahorro de tokens)
Guarda ejercicios y documentos resueltos para no volver a gastar tokens si otro alumno consulta lo mismo:

```sql
CREATE TABLE IF NOT EXISTS public.escolar_tareas_cache (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hash_enunciado TEXT UNIQUE NOT NULL,    -- Hash MD5 del texto normalizado
  modalidad_sos TEXT NOT NULL DEFAULT 'stem', -- 'stem', 'redaccion', 'computacion'
  materia TEXT NOT NULL,
  enunciado_limpio TEXT NOT NULL,
  solucion_json JSONB NOT NULL,
  veces_consultada INT DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

## 6. Pestaña 3: Simulacros Bimestrales Escolares

* **¿Cómo funciona?**
  Utiliza el mismo componente de simulacro de la plataforma.
* **Formato**:
  - Evaluaciones de 15 a 20 preguntas seleccionadas por materia.
  - Calificación sobre 100 puntos (sistema escolar boliviano).
  - Al terminar, retroalimentación socrática inmediata: le dice qué tema debe repasar en sus misiones didácticas.

---

## 7. Escalabilidad a Nivel Universitario (UTO / UMSA / UAGRM)

El sistema está diseñado para que pasar a nivel universitario no requiera rehacer nada:
* En lugar de curso de colegio, el estudiante selecciona su facultad:
  - **FNI / Ingeniería**: Cálculo I, Álgebra Lineal, Física I, Química General.
  - **Medicina**: Biología Celular, Anatomía básica, Bioquímica.
  - **Económicas**: Matemáticas Financieras, Estadística, Microeconomía.
* La lógica de las misiones didácticas, la caché de tareas y la persistencia en BDD son **exactamente idénticas**.

---

## 8. Resumen de Ventajas de esta Arquitectura

| Aspecto | Solución Diseñada |
| :--- | :--- |
| **Complejidad de BDD** | **Mínima**. Reutiliza `academico_mision_progreso` y añade 2 tablas ligeras para tareas. |
| **Gasto en Tokens de IA** | **Ultra-optimizado**: Misiones didácticas gastan $0. Tareas usan caché global y JSON conciso. |
| **Experiencia de Usuario** | El estudiante no solo copia: aprende el porqué con manzanas y practica con un ejercicio gemelo. |
| **Multidispositivo** | Todo el progreso y el cuaderno de tareas resueltas está en Supabase accesible desde celular o laptop. |
