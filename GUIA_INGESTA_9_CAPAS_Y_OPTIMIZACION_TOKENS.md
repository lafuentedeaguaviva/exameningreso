# Guía Operativa: Ingesta Completa (9 Capas), Material Oficial y Optimización Anti-Cortes de Tokens — Selah

Este documento resume la arquitectura implementada en el módulo de **Ingesta Curricular con DeepSeek**, el botón de **Material Oficial** para el postulante y las estrategias de **ahorro de tokens y prevención de cortes** para generar contenido masivo de forma segura.

---

## 1. Flujo Completo de las 9 Capas en Supabase

Al ejecutar el flujo de Ingesta del Administrador y exportar el script `INGESTA_*.sql` (o sincronizar directo con Supabase), el sistema puebla en orden estricto de llaves foráneas las **9 capas** del esquema `v7.0.0`:

| Capa | Tabla en Supabase | Origen / Cómo se genera |
| :---: | :--- | :--- |
| **1** | `public.materias` | Mapeo de materias en el **Paso 2** |
| **2** | `public.temas_materia` | Árbol curricular en el **Paso 3** |
| **3** | `public.subtemas_materia` | Subtemas + `formula_o_resumen_latex` + Flashcards 5s (`dato_flashcard_frente` / `reverso`) |
| **4** | `public.libros_bibliografia_oficial` | Ficha de **Material Oficial** en el **Paso 1** (solo si el documento es oficial) |
| **5** | `public.lecturas_base` | Textos de comprensión con `contenido_markdown`, `libro_id`, `autor_o_fuente` y `pagina_referencia` |
| **6** | `public.preguntas_banco_canonico` | Preguntas con `libro_id`, `lectura_id`, `familia_concepto_id`, `analisis_trampa`, `solucion_paso_a_paso`, `tip_examen`, `analogia_mashal`, `regla_de_oro` y `pista_salvavidas` |
| **7** | `public.opciones_pregunta` | Incisos `A..D` balanceados con `tipo_trampa_cognitiva` y `explicacion_latex` |
| **8** | `public.catalogo_retos_socraticos` | Botón dedicado **Generar Retos Socráticos** en el **Paso 4** (Reto Principal + 1 a 4 Gemelos por familia) |
| **9** | `public.consultas_frecuentes_tutor` | Botón dedicado **Generar Consultas Frecuentes** en el **Paso 4** (Dudas de Isa + Modo Guía sin spoiler) |

---

## 2. Reglas de Bibliografía y Botón "Material Oficial"

### A. En el Panel Administrador (Paso 1 — `OfficialBookMetadataCard.tsx`)
Al cargar un PDF, CSV o texto guía, el administrador responde:
1. **¿El libro o documento cargado es Material Oficial?**
   - **Sí, es Oficial:** Se solicitan **Nombre del Libro**, **Autor / Editorial**, **Año / Edición**, **Tipo de Documento** (`TEXTO_GUIA_OFICIAL`, `LIBRO_BASE`, `NORMA_LEGAL`, `COMPENDIO_EXAMENES`) y enlace PDF opcional.
   - **No (Solo carpeta interna):** No se crea registro en `libros_bibliografia_oficial` ni se expone al estudiante; el material se archiva únicamente junto con los scripts SQL dentro de la carpeta del lote (`sql_ingestas/<carpeta>/`).
2. **¿Mostrar este libro en el nuevo botón "Material Oficial" del estudiante?**
   - **Activado (`mostrar_como_material_oficial = true`):** El libro aparece en el botón **Material Oficial** dentro del espacio de trabajo de la carrera.
   - **Desactivado (`mostrar_como_material_oficial = false`):** Queda registrado como referencia interna y resguardado en la carpeta del lote sin exponerse públicamente en el botón del estudiante.

### B. Columnas en `public.libros_bibliografia_oficial`
En `01_ESTRUCTURA_SUPABASE_SELAH.sql` (y automáticamente con `ALTER TABLE ... ADD COLUMN IF NOT EXISTS` dentro de cada `INGESTA_*.sql`):
- `es_oficial BOOLEAN NOT NULL DEFAULT true`
- `mostrar_como_material_oficial BOOLEAN NOT NULL DEFAULT false`
- `carpeta_respaldo TEXT`

### C. Lecturas Base (`public.lecturas_base`) y Vista del Postulante
- En el **cajón de Lecturas Base del Admin** y en el nuevo modal **`Material Oficial`** del postulante (`OfficialMaterialModal.tsx`), cada lectura muestra:
  1. Su **contenido completo** (`contenido_markdown`) con opción de expandir/contraer.
  2. Su **referencia bibliográfica oficial** vinculada vía `libro_id` (`Título del Libro — Autor/Editorial (Año) • Pág. X`).

---

## 3. Botones Dedicados en el Administrador (Paso 4)

En el **Paso 4 (`PedagogicalGeneratorsPanel.tsx`)** existen dos generadores independientes con barra de progreso, pausa inmediata y recuperación de checkpoints:

1. **Botón `Generar Retos Socráticos` (`catalogo_retos_socraticos`):**
   - Permite elegir cuántos ejercicios gemelos generar por familia (`1`, `2`, `3` o `4`, hasta completar `5/5`).
   - Respeta la materia activa si tienes una pestaña de materia seleccionada.
   - Ordena automáticamente los retos principales (`es_reto_principal = true`) antes de los gemelos (`reto_padre_id`) para garantizar integridad referencial en SQL y Supabase.

2. **Botón `Generar Consultas Frecuentes` (`consultas_frecuentes_tutor`):**
   - Genera **3 consultas por familia conceptual** optimizadas para responder a **\$0 tokens** en tiempo de ejecución:
     1. **`ACADEMICA`**: duda conceptual + **Modo Guía Socrática sin spoiler** (`pista_socratica_sin_spoiler` + `pasos_guia_socratica`) + `respuesta_isa_markdown`.
     2. **`TRAMPA_DISTRACTOR`**: *"¿Por qué no es la opción X?"* vinculada a `opcion_trampa_letra`.
     3. **`ESTRATEGIA_TIEMPO`**: atajo mental para resolver en `< 60` segundos sin bloqueo.

---

## 4. Arquitectura de Optimización de Tokens y Blindaje Anti-Cortes

Implementada en `src/domain/services/pedagogicalBatchGeneratorService.ts`:

| Mecanismo | Cómo funciona | Beneficio directo |
| :--- | :--- | :--- |
| **Deduplicación por Familia Conceptual** | Agrupa preguntas por `familia_concepto_id` / `subtema_id` antes de invocar a DeepSeek (ej. 107 preguntas → ~20 familias). | **65% – 80% menos tokens** |
| **Reutilización a \$0 Tokens** | El Reto Principal (`orden_en_familia = 1`) y variantes ya existentes en el lote se construyen localmente sin llamar a la API. | **~520 tokens ahorrados por familia** |
| **Claves JSON Minificadas + Rehidratación Local** | DeepSeek devuelve claves compactas (`t`, `q`, `o`, `ok`, `ps`, `pg`, `r`) y TypeScript rehidrata los IDs, llaves foráneas y metadatos. | **35% – 40% menos tokens de salida** |
| **Micro-lotes de 1 Familia (`json_object`)** | Cada llamada procesa máximo 1 familia (y máx. 2 gemelos por request, `max_tokens: 1600–1650`) con `response_format: { type: 'json_object' }`. | **Elimina cortes por límite de longitud** |
| **Rescatador de JSON Truncado (`extractAndRepairJson`)** | Si una respuesta llega incompleta, extrae y conserva cada objeto `{...}` íntegro en lugar de descartar el lote. | **Resiliencia ante respuestas parciales** |
| **Checkpoints Automáticos (`localStorage`) + Pausa Real (`useRef`)** | Guarda el avance tras **cada familia**. Si pausas, recargas o se cae la red, aparece **Recuperar Checkpoint** y continúa exactamente donde quedó. | **0 tokens perdidos ante cortes** |
| **Reintentos con Backoff Exponencial + Timeout 55s** | Ante HTTP `429` (límite de tasa) o `5xx`, reintenta hasta 3 veces (`1.2s → 2.4s → 4.8s`) antes de aplicar fallback seguro. | **Estabilidad en cargas extensas** |

---

## 5. Protocolo Recomendado para Cargar Libros Extensos

1. **Paso 1:** Sube el PDF/CSV y completa la tarjeta de **Material Oficial** (define si es oficial y si se mostrará en el botón del estudiante).
2. **Pasos 2 y 3:** Aprueba materias, temas y subtemas.
3. **Paso 4 (Materia por Materia):**
   - Selecciona una **pestaña de materia** en lugar de procesar todo el libro en un solo bloque gigante.
   - Ejecuta primero **Enriquecer solo esta Materia** (lotes de 3 preguntas con pausa segura).
   - Presiona **`Generar Retos Socráticos`** empezando con **2 gemelos por familia** (Total 3 por familia). Si la materia tiene alto peso en el examen (ej. 35%–40%), puedes subir después a **4 gemelos** y el sistema solo generará los 2 faltantes sin gastar de nuevo en los primeros.
   - Presiona **`Generar Consultas Frecuentes`** para poblar el cerebro de Isa a \$0 tokens en runtime.
4. **Paso 5:** Descarga **`INGESTA_*.sql`** y **`ROLLBACK_*.sql`** (o sincroniza directamente a Supabase). Ambos scripts incluyen las **9 capas completas** en orden estricto de llaves foráneas.

---

## 6. Archivos Clave de Referencia

- Esquema de Base de Datos: `01_ESTRUCTURA_SUPABASE_SELAH.sql`
- Tipos de Ingesta Pedagógica: `src/types/ingestionPedagogy.ts`
- Motor Anti-Cortes y Optimizador de Tokens: `src/domain/services/pedagogicalBatchGeneratorService.ts`
- Servicio Principal de Ingesta SQL / Supabase: `src/domain/services/deepseekIngestionService.ts`
- Lectura en Vivo de Material Oficial: `src/domain/services/officialMaterialService.ts`
- Ficha Admin de Libro Oficial: `src/components/admin/OfficialBookMetadataCard.tsx`
- Panel Admin de Generadores Independientes: `src/components/admin/PedagogicalGeneratorsPanel.tsx`
- Vista Admin Principal de Ingesta: `src/components/admin/DeepSeekIngestionSection.tsx`
- Botón y Modal de Material Oficial del Estudiante: `src/components/catalog/CareerDetailWorkspaceView.tsx` y `src/components/catalog/OfficialMaterialModal.tsx`
