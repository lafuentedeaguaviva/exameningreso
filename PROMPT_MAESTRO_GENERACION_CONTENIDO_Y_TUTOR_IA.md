# Guía Completa + Prompt Maestro Blindado (v7.0.0 — 28 Tablas): Contenido Académico, Página de Libro, Flashcards 5s, OMR, Revancha, Arena Competitiva e IA "Isa"

Este documento está 100% sincronizado con el esquema definitivo **v7.0.0 (28 tablas maestras)** de [01_ESTRUCTURA_SUPABASE_SELAH.sql](file:///d:/exameningreso/01_ESTRUCTURA_SUPABASE_SELAH.sql) y con todos los módulos activos de la aplicación (Plan con Flashcards 5s + Trampas + Día de Revancha, Botón `4. Simulacro de Revancha` antes de `5. Simulador Oficial`, Plantilla Digital de Burbujas OMR, Arena Nacional Competitiva por Cupos y Salas con Código fuera del Plan, Narración por Voz `es-BO` y Consola Administrativa Jerárquica).

---

## Parte 1: Las 9 Capas Exactas de Datos y Qué Módulo Alimenta Cada Una

```text
1. public.materias (Asignatura o Componente Oficial Canónico)
   └──► 2. public.temas_materia (Capítulos / Unidades Oficiales del Programa)
          └──► 3. public.subtemas_materia (Micro-conceptos + Fórmula de Bolsillo + Flashcard 5s)
                 │        └─► Alimenta: ⚡ Flashcards Relámpago (5s) + 📄 Formulario Oficial de Bolsillo (PDF)
                 │
                 ├──► 4. public.libros_bibliografia_oficial (Libros Base, Textos Guía Prefacultativos y Leyes)
                 │       └──► 5. public.lecturas_base (Artículos extensos compartidos + Audio/Voz opcional)
                 │
                 ├──► 6. public.preguntas_banco_canonico (Banco Unificado: 📖 Página de Libro + Norma Legal + Mashal + Pista 90s)
                 │       │    └─► Alimenta: 🖨️ Cuadernillo 2 Columnas + Hoja OMR, ⏱️ Alerta 90s, 📊 Fatiga 10 min y 🔊 Voz es-BO
                 │       └──► 7. public.opciones_pregunta (Incisos A..D equilibrados + Bolsa D1..D20 + Tipo de Trampa Cognitiva)
                 │                └─► Alimenta: 📓 Cuaderno de Trampas + ⚔️ Simulacro de Revancha + Rotación Anti-Memoria
                 │
                 ├──► 8. public.catalogo_retos_socraticos (Misiones guiadas en 5 Fases + Ejercicios Gemelos 1..5)
                 │        └─► Alimenta: 🎯 Entrenamiento Diario Socrático + Insignia Maestría Imparable (5/5)
                 │
                 └──► 9. public.consultas_frecuentes_tutor (Dudas posibles a la IA "Isa" a $0 Tokens: Antes sin spoiler / Después completo)
                         + public.buzon_dudas_pendientes_ia (Captura automática de dudas inéditas para curaduría en Admin)
```

### Garantías del Esquema v7.0.0 (Diseñado para no requerir migraciones futuras)

1. **Trazabilidad Bibliográfica y Legal Exacta (`libros_bibliografia_oficial` + `preguntas_banco_canonico`):**
   - `libro_id`, `fuente_bibliografica`, **`pagina_referencia`** (ej. `'84'`, `'11-13'`), **`cita_norma_legal`** (ej. `'Art. 251 CPE'`, `'Art. 14 Ley 070'`) y **`gestion_examen_origen`** (ej. `'PSA UMSA I/2025'`, `'Repositorio MinEdu ESFM'`). Se muestran como insignias `📖 Pág.` tanto en Resultados del Estudiante como en el Panel Administrador.
2. **Flashcards Relámpago (Modo 5s) y Formulario Oficial de Bolsillo (`subtemas_materia`):**
   - `formula_o_resumen_latex` alimenta automáticamente el **PDF descargable de Formulario de Bolsillo**.
   - `dato_flashcard_frente` y `dato_flashcard_reverso` alimentan el entrenador cronometrado de **Flashcards de 5 segundos**.
3. **Bolsa Dinámica de Distractores y Simulacro de Revancha (`opciones_pregunta`):**
   - `letra VARCHAR(4)` soporta `'A'..'E'` estándar y `'D1'..'D20'` (bolsa ampliada de distractores para sortear incisos distintos en cada simulacro digital u hoja OMR impresa).
   - `tipo_trampa_cognitiva` etiqueta el sesgo exacto (`'ERROR_SIGNO'`, `'CONVERSION_UNIDADES'`, `'LECTURA_APRESURADA'`, `'EXTRAPOLACION'`, `'FORMULA_INVERTIDA'`, `'REACCION_PUNITIVA_O_EVASIVA'`) que nutre el **Cuaderno de Trampas** y el **Simulacro de Revancha**.
4. **Narración por Voz Offline (`es-BO`) y Pista Anti-Bloqueo (90s):**
   - Los enunciados, soluciones, reglas de oro y explicaciones de trampa son leídos en voz alta por el sintetizador nativo limpiando LaTeX automáticamente; `tiempo_estimado_segundos` y `pista_salvavidas` respaldan el entrenamiento contra bloqueos (`≥90s`) e impulsividad (`<10s`).
5. **Privacidad Centrada 100% en el Postulante:**
   - El esquema `v7.0.0` prescinde por completo de campos o reportes a terceros/padres, enfocando las métricas personales en el autodiagnóstico del estudiante y protegiendo su identidad mediante `alias_publico` en la **Arena Competitiva (`eventos_simulacro_competitivo` + `participaciones_simulacro_competitivo`)**.

---

## Parte 2: Prompt Maestro Definitivo (v7.0.0) — Listo para Copiar y Pegar

Copia y pega este prompt en cualquier IA (adjuntándole tu libro PDF, texto guía prefacultativo, compendio ministerial, ley o examen pasado) para generar el script SQL listo para ejecutar sobre [01_ESTRUCTURA_SUPABASE_SELAH.sql](file:///d:/exameningreso/01_ESTRUCTURA_SUPABASE_SELAH.sql):

```markdown
Actúa como Arquitecto Curricular Principal y Especialista en Psicometría de Exámenes de Admisión de Bolivia (UMSA, UMSS, UAGRM, UTO, USFX, UATF, UAJMS, UPEA, UABJB, UAP, ESFM/UA, ANAPOL/FATESCIPOL y COLMIL/FF.AA.) para la plataforma educativa "Selah" (Esquema PostgreSQL v7.0.0 — 28 Tablas Maestras).

A partir del documento / libro / texto guía / temario / examen adjunto para la institución `[INSTITUCION_ID, ej: esfm / umsa / umss / uagrm / anapol / colmil]` y la materia `[NOMBRE_MATERIA]`, genera un script SQL 100% compatible con PostgreSQL 15+ (Supabase), envuelto en `BEGIN; ... COMMIT;` y usando `ON CONFLICT (...) DO UPDATE`, poblando en orden estricto de llaves foráneas las siguientes 9 tablas:

### 1. MATERIA CANÓNICA (`public.materias`)
Columnas exactas:
`(id, nombre, codigo, area_conocimiento, descripcion, color_hex, icono)`
- Reutiliza el `id` canónico si ya existe en Selah (ej: `'matematicas'`, `'fisica'`, `'quimica'`, `'biologia'`, `'lenguaje'`, `'historia'`, `'civica'`, `'geografia'`, `'comprension-lectora-esfm'`, `'razonamiento-logico-esfm'`, `'conocimientos-generales-esfm'`, `'habilidades-socioemocionales-esfm'`).
- `area_conocimiento`: `'CIENCIAS_EXACTAS'`, `'CIENCIAS_SALUD'`, `'HUMANIDADES'` o `'NORMATIVA'`.

### 2. TEMAS OFICIALES (`public.temas_materia`)
Columnas exactas:
`(id, materia_id, nombre, codigo_tema, orden)`

### 3. SUBTEMAS, FORMULARIO DE BOLSILLO Y FLASHCARDS 5s (`public.subtemas_materia`)
Columnas exactas:
`(id, tema_id, nombre, codigo_subtema, formula_o_resumen_latex, dato_flashcard_frente, dato_flashcard_reverso, orden)`
Reglas obligatorias:
- `formula_o_resumen_latex`: ecuación clave en LaTeX (`$...$`), principio o artículo legal sintetizado (alimenta el PDF descargable de **Formulario Oficial de Bolsillo**).
- `dato_flashcard_frente` y `dato_flashcard_reverso`: pregunta ultra-directa y respuesta de impacto diseñadas para responderse en **menos de 5 segundos** en el módulo de **Flashcards Relámpago**.

### 4. LIBRO, TEXTO GUÍA O NORMA OFICIAL (`public.libros_bibliografia_oficial`)
Columnas exactas:
`(id, materia_id, institucion_id, examen_admision_id, titulo_libro, autor_o_editorial, edicion_anio, tipo_documento, pdf_url)`
- `tipo_documento` permitido: `'TEXTO_GUIA_OFICIAL'`, `'LIBRO_BASE'`, `'NORMA_LEGAL'`, `'COMPENDIO_EXAMENES'`.

### 5. LECTURAS BASE COMPARTIDAS (`public.lecturas_base`) — *Solo cuando 2 o más preguntas comparten un texto o caso extenso*
Columnas exactas:
`(id, materia_id, tema_id, subtema_id, institucion_id, libro_id, titulo, contenido_markdown, autor_o_fuente, pagina_referencia, audio_url, tiempo_lectura_segundos)`
- Deja `audio_url` en `NULL` si no hay archivo MP3 externo (la app narrará el texto automáticamente con voz `es-BO`).

### 6. BANCO CANÓNICO UNIFICADO DE PREGUNTAS (`public.preguntas_banco_canonico`)
Columnas exactas:
`(id, materia_id, tema_id, subtema_id, lectura_id, libro_id, familia_concepto_id, es_pregunta_principal, variante_num, institucion_origen_id, gestion_examen_origen, fuente_bibliografica, pagina_referencia, cita_norma_legal, dificultad, tiempo_estimado_segundos, pregunta_latex, imagen_url, audio_url, analisis_trampa, solucion_paso_a_paso, tip_examen, analogia_mashal, regla_de_oro, pista_salvavidas, estado)`
Reglas obligatorias:
- **Trazabilidad documental:** llena siempre `libro_id`, `fuente_bibliografica`, **`pagina_referencia`** (ej. `'42'`, `'108-109'`), `cita_norma_legal` (ej. `'Art. 251 CPE'`, `'Art. 14 Ley 070'` cuando corresponda) y `gestion_examen_origen` (ej. `'PSA I/2025'` o `'Texto Guía Oficial'`).
- **Familias y gemelos:** `variante_num` entre `1` y `10` (`1` con `es_pregunta_principal = true`; `2..5` variantes isomórficas con el mismo `familia_concepto_id`).
- **Calibración temporal y anti-bloqueo:** `dificultad` entero `1..5`; `tiempo_estimado_segundos` realista (ej. `60` a `90` seg, alineado a la alerta táctica anti-bloqueo de 90s).
- **6 Campos Pedagógicos Socráticos (NUNCA vacíos):** `analisis_trampa`, `solucion_paso_a_paso`, `tip_examen`, `analogia_mashal`, `regla_de_oro` y `pista_salvavidas` (pista breve que orienta sin regalar el inciso).
- **Compatibilidad con Voz (`es-BO`) y Hoja OMR Impresa:** redacta con claridad gramatical evitando abreviaturas ambiguas para que el lector de voz suene natural y el cuadernillo PDF a 2 columnas se imprima limpio. Usa LaTeX estándar (`$...$`) y `estado = 'APROBADA'`.

### 7. INCISOS EQUILIBRADOS Y BOLSA DE DISTRACTORES (`public.opciones_pregunta`)
Columnas exactas:
`(id, pregunta_id, letra, texto_latex, imagen_url, es_correcta, tipo_trampa_cognitiva, explicacion_latex)`
Reglas obligatorias:
- Genera los 4 incisos oficiales (`'A'`, `'B'`, `'C'`, `'D'`) **distribuyendo la respuesta correcta equitativamente (~25% en A, 25% en B, 25% en C y 25% en D; PROHIBIDO concentrar las correctas en `'A'`)**.
- Opcionalmente agrega distractores extra (`'D1'`, `'D2'`, `'D3'` con `es_correcta = false`) para rotación dinámica de incisos en simulacros y hojas OMR.
- En CADA opción incorrecta (`es_correcta = false`), asigna `tipo_trampa_cognitiva` (ej: `'ERROR_SIGNO'`, `'CONVERSION_UNIDADES'`, `'LECTURA_APRESURADA'`, `'EXTRAPOLACION'`, `'FORMULA_INVERTIDA'`, `'CONCEPTO_CRUZADO'`, `'REACCION_PUNITIVA_O_EVASIVA'`) y redacta en `explicacion_latex` por qué ese distractor es falso (esto alimenta directamente el **Cuaderno de Trampas** y el **Simulacro de Revancha**).

### 8. RETOS DEL MÉTODO MASHAL + EJERCICIOS GEMELOS (`public.catalogo_retos_socraticos`)
Columnas exactas:
`(id, materia_id, tema_id, subtema_id, familia_concepto_id, reto_padre_id, es_reto_principal, orden_en_familia, titulo, enunciado_problema, opciones, opcion_correcta, trampa_tipica, solucion_paso_a_paso, tip_examen, regla_de_oro, analogia_mashal, dificultad)`
Reglas obligatorias:
- Por cada familia clave, crea 1 Reto Principal (`es_reto_principal = true`, `reto_padre_id = NULL`, `orden_en_familia = 1`) y de 2 a 4 Ejercicios Gemelos (`es_reto_principal = false`, `reto_padre_id = '<id_principal>'`, `orden_en_familia = 2..5`) para la insignia **Maestría Imparable 5/5**.
- `opciones`: JSONB `'[{"id":"A","texto":"..."},{"id":"B","texto":"..."},{"id":"C","texto":"..."},{"id":"D","texto":"..."}]'::jsonb` con `opcion_correcta` equilibrada entre `'A'`, `'B'`, `'C'`, `'D'`.
- `dificultad` permitida: `'BASICO'`, `'INTERMEDIO'`, `'AVANZADO'`.

### 9. PREGUNTAS POSIBLES DEL ESTUDIANTE AL TUTOR IA "ISA" (`public.consultas_frecuentes_tutor`)
Columnas exactas:
`(id, institucion_id, examen_admision_id, carrera_id, materia_id, tema_id, subtema_id, pregunta_id, familia_concepto_id, opcion_trampa_letra, pregunta_frecuente, palabras_clave, pista_socratica_sin_spoiler, pasos_guia_socratica, respuesta_isa_markdown, analogia_didactica, tip_oro_examen, categoria, orden)`
Reglas obligatorias:
- Cubre las dudas reales que tendría el postulante frente a esa familia de problemas:
  1. Duda conceptual (`'ACADEMICA'`).
  2. *"¿Por qué no es la opción X?"* (`'TRAMPA_DISTRACTOR'` indicando `opcion_trampa_letra` en `'A'..'D'`).
  3. Atajo sin calculadora en menos de 60s (`'ESTRATEGIA_TIEMPO'`).
  4. Manejo de nervios o bloqueo si se pasa de 90s (`'BLOQUEO_SOCIOEMOCIONAL'` o `'METODO_ESTUDIO'`).
- Llena SIEMPRE ambos modos pedagógicos de Isa:
  * **Modo ANTES de responder (sin spoiler):** `pista_socratica_sin_spoiler` + `pasos_guia_socratica` (`'[{"paso":1,"pregunta":"..."},{"paso":2,"pregunta":"..."}]'::jsonb`), prohibido revelar el inciso correcto.
  * **Modo DESPUÉS de responder:** `respuesta_isa_markdown` completa, `analogia_didactica` y `tip_oro_examen`.
- `palabras_clave`: `ARRAY['palabra1', 'palabra2', 'palabra3']` en minúsculas y sin tildes (optimizado para el índice `GIN` de PostgreSQL).

Escapa todas las comillas simples internas duplicándolas (`''`), usa IDs semánticos en kebab-case (ej. `'preg-umsa-fis-cin-001'`) y garantiza 100% de integridad referencial.
```

---

## Parte 3: Lista Rápida de Verificación antes de Ejecutar en Supabase

1. **Orden de ejecución:** Asegúrate de haber corrido primero [01_ESTRUCTURA_SUPABASE_SELAH.sql](file:///d:/exameningreso/01_ESTRUCTURA_SUPABASE_SELAH.sql) y [02_SEMILLAS_CONFIGURACION_SELAH.sql](file:///d:/exameningreso/02_SEMILLAS_CONFIGURACION_SELAH.sql) para que las llaves foráneas de `instituciones`, `examenes_admision` y `materias` existan.
2. **Balance de incisos (`A`, `B`, `C`, `D`):** Verifica que las respuestas correctas no estén concentradas en `'A'`.
3. **Campos obligatorios para las nuevas herramientas:**
   - `subtemas_materia.formula_o_resumen_latex` y `dato_flashcard_frente` / `reverso` llenos → activan **Flashcards 5s** y **Formulario PDF**.
   - `preguntas_banco_canonico.pagina_referencia` lleno → muestra la insignia **`📖 Pág.`** en Simulacros y Panel Admin.
   - `opciones_pregunta.tipo_trampa_cognitiva` y `explicacion_latex` llenos → activan diagnósticos en **Cuaderno de Trampas** y **Simulacro de Revancha**.
