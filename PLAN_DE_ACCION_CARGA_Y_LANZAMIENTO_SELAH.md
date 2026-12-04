# Plan de Acción: Carga de Contenido y Lanzamiento de Selah (Bolivia)

Guía operativa paso a paso para poblar el banco de preguntas de **Selah** aprovechando las **5 Fábricas Determinísticas (`$0 tokens`)**, el escáner inteligente con **Ingesta Curricular IA** (`LaTeX` + `mhchem` + 21 recetas SVG) y la validación con estudiantes reales.

---

## Paso 1 · Activar toda la Nivelación Base (~20 min · `$0 tokens`)

Antes de escanear PDFs externos, genera una base sólida de nivelación que funcione de inmediato para **todas las carreras de Bolivia** (Medicina, Ingenierías, ESFM, ANAPOL, COLMIL):

- [ ] **7.5. Fábrica Mate + Mashal** (12 plantillas): generar **40–50 reactivos** (incluye Inecuaciones, Progresiones, Parábola SVG y Porcentajes ESFM/ANAPOL) y guardar en Supabase.
- [ ] **7.6. Fábrica Química + Mashal** (7 plantillas): generar **40–50 reactivos** (notación `\ce{...}`, Bohr SVG, ficha de elemento, gases y soluciones) y guardar en Supabase.
- [ ] **7.7. Fábrica Física + Mashal** (7 plantillas): generar **40–50 reactivos** ($g = 10\text{ m/s}^2$, vectores SVG, MRU/MRUV, caída libre, Newton, energía y Ley de Ohm) y guardar en Supabase.
- [ ] **7.8. Fábrica Lógica + Series** (7 plantillas): generar **40–50 reactivos** (series numéricas/alfanuméricas, analogías, dominó SVG, rotación SVG, silogismos, edades y regla inversa) y guardar en Supabase.
- [ ] **7.9. Fábrica Biología + ADN** (6 plantillas): generar **40–50 reactivos** (Punnett SVG, ADN → ARNm SVG, célula, mitosis/meiosis, corazón y bioenergética) y guardar en Supabase.
- [ ] Ir a **5. Temas, Subtemas y Banco de Reactivos**, filtrar por **`Observadas (Revisión)`**, verificar fórmulas y gráficos SVG en las tarjetas y hacer clic en **Aprobar** (asegurando uso pedagógico **`NIVELACION`**).

> **Meta del Paso 1:** ~200–250 preguntas de nivelación aprobadas y activas para todo el país en menos de media hora.

---

## Paso 2 · Elegir Solo 2 Áreas Prioritarias de Exámenes Oficiales

No cargar las 10 universidades a la vez. Priorizar por **demanda real** y **calidad de PDFs**:

1. **ESFM (Normales de Bolivia)**
   - Un solo examen nacional para los 9 departamentos.
   - Fuente oficial: `minedu.gob.bo` (Repositorio Oficial de Preguntas de la Prueba Académica).
2. **Medicina y/o Ingeniería (UMSA / UMSS / UAGRM / USFX)**
   - Comparten ~80% del temario en Matemáticas, Física, Química y Biología.
   - **Recomendación práctica:** empezar por PDFs de **USFX** (`admision.usfx.bo`) y **UAGRM** (`admisionweb.uagrm.edu.bo`), porque suelen traer texto seleccionable limpio para el escáner PDF.

### Fuentes Oficiales de PDFs en Bolivia
- **USFX (Sucre):** `admision.usfx.bo` (bancos oficiales en PDF por materia).
- **UMSS – FCyT (Cochabamba):** `sagaa.fcyt.umss.edu.bo` (exámenes pasados y programas analíticos).
- **UAGRM (Santa Cruz):** `admisionweb.uagrm.edu.bo` (guías y convocatorias PSA / CUP).
- **UMSA (La Paz):** portales facultativos (`ing.umsa.bo`, `fment.umsa.bo`, `fdcp.umsa.bo`).
- **ESFM / Normales:** `minedu.gob.bo`.
- **ANAPOL / UNIPOL:** `unipol.edu.bo`.

### Búsquedas Rápidas en Google para Descargar PDFs Limpios
```text
filetype:pdf "banco de preguntas" "USFX" admision
filetype:pdf "banco de preguntas" "UAGRM" PSA
filetype:pdf "prefacultativo" "UMSA" examen resuelto
filetype:pdf "examen de ingreso" "FCyT" "UMSS"
filetype:pdf "repositorio de preguntas" "ESFM" bolivia
```

---

## Paso 3 · Flujo de Escaneo y Curaduría en Lotes Cortos (30–50 preguntas)

- [ ] Subir **1 PDF de una sola materia** a la pestaña **7. Ingesta Curricular IA**.
- [ ] Ejecutar el pipeline de enriquecimiento con DeepSeek para:
  - Normalizar ecuaciones matemáticas/físicas (`$...$`) y fórmulas químicas (`$\ce{...}$`).
  - Asignar automáticamente gráficos SVG (`svg://...`) de Física, Química, Biología, Matemática o Lógica.
  - Completar los **6 campos del Método Mashal** y clasificar las trampas cognitivas de cada distractor.
- [ ] Sincronizar a Supabase y abrir **5. Temas, Subtemas y Banco de Reactivos**.
- [ ] Revisar cada tarjeta (ya muestra gráficos SVG y fórmulas renderizadas):
  - Si falta un gráfico o hay que ajustar un ángulo/valor, abrir **Corregir** y usar **`✨ Auto-detectar SVG`** o el **Constructor Visual de Gráficos SVG**.
  - Verificar que el uso pedagógico esté en **`EXAMEN_OFICIAL`** (o **`AMBOS`**) y el examen vinculado corresponda.
  - Aprobar las preguntas listas.

---

## Paso 4 · Validación Beta con 5–10 Estudiantes Reales (Antes de Escalar)

Apenas esté lista la **Nivelación completa + 1 o 2 exámenes oficiales aprobados**:

- [ ] Invitar a **5–10 postulantes reales** a probar la app desde su **celular con datos móviles** (Entel/Tigo/Viva).
- [ ] Verificar el recorrido completo:
  1. Registro y selección de carrera.
  2. Diagnóstico inicial y Plan Diario.
  3. Micro-sprints de Nivelación y Retos Mashal (fórmulas `\ce{...}` y gráficos SVG).
  4. **Tabla Periódica de Bolsillo + Entrenador Relámpago 5s** (disponible en estudio y oculta en Simulador Oficial).
  5. Simulador Oficial y Pantalla de Resultados.
- [ ] Recoger retroalimentación real (dónde se traban, velocidad de carga, claridad de explicaciones) y ajustar antes de cargar el resto de universidades.
