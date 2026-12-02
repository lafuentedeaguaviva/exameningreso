-- ============================================================================
-- SELAH SUPABASE: RAZONAMIENTO LÓGICO MATEMÁTICO (ESFM)
-- Código de Materia: 'mat' | Total Reactivos: 141
-- ============================================================================

BEGIN;

-- 1. SUBTEMAS DE RAZONAMIENTO LÓGICO MATEMÁTICO (ESFM)
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-mat-1', 'mat', 'Identificación de Patrones', 'T1', 1)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-mat-2', 'mat', 'Misión Didáctica: Misión 11: Secuencias Numéricas y Patrones Ocultos', 'T2', 2)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-mat-3', 'mat', 'Misión Didáctica: Misión 13: Conjuntos y el "Al Menos Uno"', 'T3', 3)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-mat-4', 'mat', 'Misión Didáctica: Misión 16: Razones y Proporciones Rápidas', 'T4', 4)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-mat-5', 'mat', 'Misión Didáctica: Misión 26: Desafío de Lógica Condicional (Si P entonces Q)', 'T5', 5)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-mat-6', 'mat', 'Misión Didáctica: Misión 28: Silogismos Disyuntivos (O esto o aquello)', 'T6', 6)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-mat-7', 'mat', 'Misión Didáctica: Misión 2: La Fila del Cine (Ordenamiento Lineal)', 'T7', 7)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-mat-8', 'mat', 'Misión Didáctica: Misión 5: Silogismos sin Fórmulas Raras', 'T8', 8)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-mat-9', 'mat', 'Misión Didáctica: Misión 8: Analogías Verbales en Parejas', 'T9', 9)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-mat-10', 'mat', 'Razonamiento Lógico Matemático', 'T10', 10)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-mat-11', 'mat', 'Razonamiento Lógico y Numérico', 'T11', 11)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-mat-12', 'mat', 'Resolución de Problemas Matemáticos', 'T12', 12)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;

-- 2. PREGUNTAS Y OPCIONES (141 reactivos)
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-001', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observa la siguiente serie numérica: 2, 5, 9, 14, 20, ¿cuál es el número que sigue?', 'Para hallar el patrón, calculamos las diferencias entre términos consecutivos: 5-2 = 3, 9-5 = 4, 14-9 = 5, 20-14 = 6. Las diferencias aumentan en una unidad cada paso (3, 4, 5, 6). Por lo tanto, la siguiente diferencia debe ser 7. Sumando 7 al último término de la serie (20) obtenemos 20 + 7 = 27. Así, el número que sigue es 27.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-001-opt-a', 'RL-PAT-001', 'A', '27', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-001-opt-b', 'RL-PAT-001', 'B', '26', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-001-opt-c', 'RL-PAT-001', 'C', '28', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-001-opt-d', 'RL-PAT-001', 'D', '25', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-002', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una fila de baldosas, cada una tiene el doble de puntos que la anterior. Si la primera baldosa tiene 3 puntos, ¿cuántos puntos tendrá la quinta baldosa?', 'La secuencia sigue una regla de multiplicar por 2 en cada paso: 3, 6 (3×2), 12 (6×2), 24 (12×2), 48 (24×2). Por lo tanto, la quinta baldosa tendrá 48 puntos. Reconocer que cada término es el doble del anterior permite determinar rápidamente el siguiente valor sin necesidad de cálculos complejos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-002-opt-a', 'RL-PAT-002', 'A', '48', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-002-opt-b', 'RL-PAT-002', 'B', '24', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-002-opt-c', 'RL-PAT-002', 'C', '32', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-002-opt-d', 'RL-PAT-002', 'D', '96', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-003', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observa la siguiente serie de números: 2, 4, 8, 16, __. ¿Cuál número completa correctamente la secuencia?', 'Cada número de la serie se obtiene multiplicando el anterior por 2: 2×2=4, 4×2=8, 8×2=16. Por lo tanto, el siguiente término es 16×2=32. La opción correcta es 32, ya que mantiene la regularidad de dobles sucesivos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-003-opt-a', 'RL-PAT-003', 'A', '32', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-003-opt-b', 'RL-PAT-003', 'B', '24', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-003-opt-c', 'RL-PAT-003', 'C', '28', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-003-opt-d', 'RL-PAT-003', 'D', '30', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-004', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observa la siguiente sucesión numérica: 3, 6, 12, 24, __. ¿Cuál es el número que continúa la serie?', 'Cada número de la sucesión se obtiene multiplicando el anterior por 2: 3 × 2 = 6, 6 × 2 = 12, 12 × 2 = 24. Siguiendo la misma regla, el siguiente término es 24 × 2 = 48. Por lo tanto, la respuesta correcta es 48. Esta lógica muestra la capacidad de identificar el patrón de duplicación y generalizarlo para predecir el próximo elemento de la serie.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-004-opt-a', 'RL-PAT-004', 'A', '48', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-004-opt-b', 'RL-PAT-004', 'B', '36', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-004-opt-c', 'RL-PAT-004', 'C', '42', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-004-opt-d', 'RL-PAT-004', 'D', '52', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-009', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observa la siguiente serie numérica: 2, 5, 8, 11, … ¿Cuál es el número que sigue en la secuencia?', 'La serie aumenta en 3 unidades en cada paso: 2 + 3 = 5, 5 + 3 = 8, 8 + 3 = 11. Por lo tanto, el próximo término se obtiene sumando 3 al último número: 11 + 3 = 14. Esta regla de adición constante permite generalizar el patrón y predecir cualquier término futuro de la secuencia.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-009-opt-a', 'RL-PAT-009', 'A', '14', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-009-opt-b', 'RL-PAT-009', 'B', '13', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-009-opt-c', 'RL-PAT-009', 'C', '15', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-009-opt-d', 'RL-PAT-009', 'D', '16', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-010', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observe la siguiente serie de números: 2, 5, 10, 17, 26, __. ¿Cuál es el número que completa la secuencia?', 'Cada término de la serie se obtiene al elevar al número de posición (comenzando en 1) al cuadrado y sumarle 1: 1²+1=2, 2²+1=5, 3²+1=10, 4²+1=17, 5²+1=26. Siguiendo la misma regla, el sexto término será 6²+1=36+1=37. Por lo tanto, la respuesta correcta es 37.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-010-opt-a', 'RL-PAT-010', 'A', '37', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-010-opt-b', 'RL-PAT-010', 'B', '35', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-010-opt-c', 'RL-PAT-010', 'C', '36', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-010-opt-d', 'RL-PAT-010', 'D', '39', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-011', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una serie que indica cuántos libros lee un estudiante cada mes, los valores son: 2, 5, 10, 17, 26, … ¿Cuál será la cantidad de libros que leerá en el sexto mes?', 'Observando la sucesión 2, 5, 10, 17, 26 podemos buscar la regla que genera cada término. Restando los números consecutivos obtenemos: 5-2 = 3, 10-5 = 5, 17-10 = 7, 26-17 = 9. Los incrementos forman la secuencia de los números impares 3, 5, 7, 9, que a su vez corresponde a (2n+1). O bien cada término puede expresarse como n²+1: para n=6 es 6²+1 = 37.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-011-opt-a', 'RL-PAT-011', 'A', '37', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-011-opt-b', 'RL-PAT-011', 'B', '35', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-011-opt-c', 'RL-PAT-011', 'C', '36', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-011-opt-d', 'RL-PAT-011', 'D', '39', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-013', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Una estudiante registró la cantidad de libros que lee cada mes durante varios meses: 2, 5, 10, 17, 26, … ¿Cuántos libros debería leer el mes siguiente si mantiene el mismo patrón?', 'Para hallar el patrón, observamos las diferencias entre números consecutivos: 5-2 = 3, 10-5 = 5, 17-10 = 7, 26-17 = 9. Las diferencias forman la serie de números impares crecientes (3, 5, 7, 9…). El siguiente número impar es 11, por lo que la diferencia esperada es 11. Sumando esta diferencia al último término conocido: 26 + 11 = 37 libros.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-013-opt-a', 'RL-PAT-013', 'A', '37', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-013-opt-b', 'RL-PAT-013', 'B', '36', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-013-opt-c', 'RL-PAT-013', 'C', '35', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-013-opt-d', 'RL-PAT-013', 'D', '38', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-016', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una actividad de matemática, el profesor muestra una serie de números escritos en la pizarra: 3, 6, 11, 18, 27, … ¿Cuál es el siguiente número que completa la secuencia?', 'Para identificar la regla, observemos las diferencias entre términos consecutivos: 6-3 = 3, 11-6 = 5, 18-11 = 7, 27-18 = 9. Las diferencias forman la secuencia 3, 5, 7, 9, que aumenta en 2 cada paso. El siguiente incremento será 11. Entonces, el próximo número será 27 + 11 = 38.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-016-opt-a', 'RL-PAT-016', 'A', '38', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-016-opt-b', 'RL-PAT-016', 'B', '36', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-016-opt-c', 'RL-PAT-016', 'C', '39', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-016-opt-d', 'RL-PAT-016', 'D', '37', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-017', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'La sucesión de números empieza así: 2, 6, 12, 20. Cada término se obtiene sumando al anterior un número que aumenta en 2 unidades respecto al incremento anterior (4, 6, 8, …). ¿Cuál es el siguiente número de la serie?', 'Observemos los aumentos entre los números: 6-2 = 4, 12-6 = 6, 20-12 = 8. Los incrementos forman la secuencia 4, 6, 8, …, es decir, aumentan en 2 cada paso. El próximo incremento será 8 + 2 = 10. Sumando este incremento al último término conocido (20) obtenemos 20 + 10 = 30.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-017-opt-a', 'RL-PAT-017', 'A', '30', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-017-opt-b', 'RL-PAT-017', 'B', '28', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-017-opt-c', 'RL-PAT-017', 'C', '32', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-017-opt-d', 'RL-PAT-017', 'D', '26', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-018', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observa la siguiente serie numérica: 2, 6, 12, 20, __. ¿Cuál es el número que completa correctamente la serie?', 'Para identificar el patrón, analizamos la relación entre términos consecutivos: 2 → 6 (+4), 6 → 12 (+6), 12 → 20 (+8). El incremento sigue la sucesión 4, 6, 8, …, es decir, 2 unidades más cada vez. El siguiente incremento será +10, por lo que 20 + 10 = 30. Así, el número que completa la serie es 30.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-018-opt-a', 'RL-PAT-018', 'A', '30', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-018-opt-b', 'RL-PAT-018', 'B', '28', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-018-opt-c', 'RL-PAT-018', 'C', '32', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-018-opt-d', 'RL-PAT-018', 'D', '24', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-019', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observa la siguiente sucesión de números: 2, 6, 12, 20, … ¿Cuál es el próximo número de la serie?', 'La serie se construye sumando sucesivamente números pares crecientes: 2 (+4) = 6, 6 (+6) = 12, 12 (+8) = 20. Los incrementos forman la sucesión 4, 6, 8,…, que aumenta en 2 cada paso. El siguiente incremento será 10, por lo que se suma a 20: 20 + 10 = 30.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-019-opt-a', 'RL-PAT-019', 'A', '30', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-019-opt-b', 'RL-PAT-019', 'B', '28', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-019-opt-c', 'RL-PAT-019', 'C', '32', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-019-opt-d', 'RL-PAT-019', 'D', '34', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-020', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una escuela, la cantidad de libros que se entregan a la biblioteca cada lunes forma la serie 5, 9, 13, 17,… ¿Cuál será el número de libros que se entregarán el lunes siguiente?', 'Observemos la secuencia: 5, 9, 13, 17. Cada término aumenta en 4 respecto al anterior (9-5 = 4, 13-9 = 4, 17-13 = 4). Este es un patrón aritmético con diferencia constante de 4. Para obtener el siguiente término, sumamos 4 al último número conocido: 17 + 4 = 21 libros.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-020-opt-a', 'RL-PAT-020', 'A', '21', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-020-opt-b', 'RL-PAT-020', 'B', '20', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-020-opt-c', 'RL-PAT-020', 'C', '22', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-020-opt-d', 'RL-PAT-020', 'D', '23', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-021', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una actividad escolar se entregan trofeos a los equipos cada 5 minutos, iniciando a las 00:00 min. Si los premios se entregaron a los minutos 5, 10, 15 y 20, ¿cuál será el minuto en que se entregará el siguiente trofeo?', 'Los minutos en los que se entregan los trofeos forman una secuencia aritmética donde cada término se incrementa en 5 minutos respecto al anterior: 5, 10, 15, 20, … Para hallar el siguiente término, se suma nuevamente 5 al último valor (20 + 5 = 25). Por lo tanto, el próximo trofeo se entregará al minuto 25.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-021-opt-a', 'RL-PAT-021', 'A', '25', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-021-opt-b', 'RL-PAT-021', 'B', '30', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-021-opt-c', 'RL-PAT-021', 'C', '24', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-021-opt-d', 'RL-PAT-021', 'D', '22', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-022', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una biblioteca, se colocan los libros en estanterías siguiendo el siguiente patrón de cantidad de libros por fila: 2, 5, 8, 11. ¿Cuántos libros deberá haber en la quinta fila para mantener el mismo patrón?', 'La secuencia muestra que a cada fila se le suma 3 libros respecto a la fila anterior (2 → 5 (+3), 5 → 8 (+3), 8 → 11 (+3)). Manteniendo ese incremento, a la cuarta fila (11 libros) se le añaden 3 libros, lo que da 14 libros en la quinta fila. Por lo tanto, la respuesta correcta es 14.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-022-opt-a', 'RL-PAT-022', 'A', '14', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-022-opt-b', 'RL-PAT-022', 'B', '13', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-022-opt-c', 'RL-PAT-022', 'C', '15', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-022-opt-d', 'RL-PAT-022', 'D', '16', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-023', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observa la siguiente sucesión numérica: 5, 9, 17, 33, ___. ¿Cuál es el número que continúa la serie?', 'Para determinar el patrón, analizamos cómo se obtiene cada término a partir del anterior: 9 = 5 × 2 - 1; 17 = 9 × 2 - 1; 33 = 17 × 2 - 1. En cada paso el número se multiplica por 2 y luego se le resta 1. Aplicando el mismo razonamiento al último término conocido: 33 × 2 - 1 = 66 - 1 = 65.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-023-opt-a', 'RL-PAT-023', 'A', '65', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-023-opt-b', 'RL-PAT-023', 'B', '64', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-023-opt-c', 'RL-PAT-023', 'C', '66', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-023-opt-d', 'RL-PAT-023', 'D', '49', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-026', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una serie se presentan los siguientes números: 2, 6, 12, 20, … ¿Cuál es el número que sigue en la secuencia?', 'Observemos la relación entre los términos consecutivos. Cada número se puede expresar como n·(n+1), donde n es la posición del término en la serie (comenzando en n=1): 1·2 = 2, 2·3 = 6, 3·4 = 12, 4·5 = 20. Para el quinto término, n=5, por lo que 5·6 = 30. Por lo tanto, la respuesta correcta es 30.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-026-opt-a', 'RL-PAT-026', 'A', '30', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-026-opt-b', 'RL-PAT-026', 'B', '28', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-026-opt-c', 'RL-PAT-026', 'C', '32', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-026-opt-d', 'RL-PAT-026', 'D', '24', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-027', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En el concurso de matemática de la escuela, el número de participantes que califican a la siguiente ronda ha sido el siguiente en los últimos cinco años: 4, 7, 11, 16, 22. ¿Cuántos participantes se espera que haya en la próxima ronda?', 'Para encontrar el número que seguirá en la serie, observamos las diferencias entre términos consecutivos: 7-4 = 3, 11-7 = 4, 16-11 = 5, 22-16 = 6. Cada diferencia aumenta en una unidad. Si la tendencia continúa, la próxima diferencia será 7. Sumando 7 al último término conocido (22) obtenemos 22 + 7 = 29.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-027-opt-a', 'RL-PAT-027', 'A', '29', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-027-opt-b', 'RL-PAT-027', 'B', '28', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-027-opt-c', 'RL-PAT-027', 'C', '30', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-027-opt-d', 'RL-PAT-027', 'D', '27', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-028', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observa la siguiente serie de números: 2, 5, 10, 17, 26, … ¿Cuál es el próximo número que sigue en la secuencia?', 'Para hallar el patrón, calculamos las diferencias entre términos consecutivos: 5-2 = 3, 10-5 = 5, 17-10 = 7, 26-17 = 9. Estas diferencias forman la sucesión 3, 5, 7, 9, que aumenta en 2 unidades cada paso. La siguiente diferencia, por lo tanto, será 11. Sumando 11 al último término conocido (26) obtenemos 26 + 11 = 37.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-028-opt-a', 'RL-PAT-028', 'A', '37', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-028-opt-b', 'RL-PAT-028', 'B', '35', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-028-opt-c', 'RL-PAT-028', 'C', '36', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-028-opt-d', 'RL-PAT-028', 'D', '39', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-029', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observa la siguiente serie numérica: 5, 10, 20, 40, __. ¿Cuál es el número que completa la serie?', 'Cada número de la serie se obtiene multiplicando el anterior por 2 (5×2=10, 10×2=20, 20×2=40). Para continuar el patrón, se vuelve a multiplicar 40 por 2, lo que da 80. Por lo tanto, la respuesta correcta es 80.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-029-opt-a', 'RL-PAT-029', 'A', '80', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-029-opt-b', 'RL-PAT-029', 'B', '60', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-029-opt-c', 'RL-PAT-029', 'C', '70', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-029-opt-d', 'RL-PAT-029', 'D', '100', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-030', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una fila de ladrillos se pinta siguiendo la secuencia de colores: rojo, verde, azul, rojo, verde, azul, … ¿De qué color será el ladrillo número 15?', 'La secuencia dada tiene un ciclo de tres colores: rojo → verde → azul → (repite). Para determinar el color del ladrillo número 15, dividimos 15 entre la longitud del ciclo (3). 15 ÷ 3 = 5 con resto 0, lo que indica que el ladrillo corresponde a la tercera posición del ciclo. La tercera posición es ''azul''. Por lo tanto, el ladrillo 15 será azul.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-030-opt-a', 'RL-PAT-030', 'A', 'Azul', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-030-opt-b', 'RL-PAT-030', 'B', 'Rojo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-030-opt-c', 'RL-PAT-030', 'C', 'Verde', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-030-opt-d', 'RL-PAT-030', 'D', 'Amarillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-031', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Una serie de números se forma añadiendo 3 al número anterior. Si el primer número de la serie es 5, ¿cuál será el cuarto número?', 'La secuencia parte de 5 y cada término se obtiene sumando 3 al anterior: 1° término = 5; 2° término = 5 + 3 = 8; 3° término = 8 + 3 = 11; 4° término = 11 + 3 = 14. La respuesta correcta es 14.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-031-opt-a', 'RL-PAT-031', 'A', '14', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-031-opt-b', 'RL-PAT-031', 'B', '11', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-031-opt-c', 'RL-PAT-031', 'C', '17', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-031-opt-d', 'RL-PAT-031', 'D', '12', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-032', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observa la siguiente serie de números: 2, 5, 10, 17, __. ¿Cuál es el número que completa la serie?', 'Para encontrar el siguiente número de la serie, se analizan las diferencias entre términos consecutivos: 5-2 = 3, 10-5 = 5, 17-10 = 7. Las diferencias forman la secuencia de números impares 3, 5, 7, que aumenta en 2 cada vez. La siguiente diferencia será 9. Sumando 9 al último término conocido (17) obtenemos 17 + 9 = 26.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-032-opt-a', 'RL-PAT-032', 'A', '26', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-032-opt-b', 'RL-PAT-032', 'B', '24', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-032-opt-c', 'RL-PAT-032', 'C', '25', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-032-opt-d', 'RL-PAT-032', 'D', '27', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-033', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una biblioteca escolar, los libros de la serie "Descubriendo la Ciencia" se organizan siguiendo una regla: cada nuevo libro tiene 15 páginas más que el anterior. Si el primer libro tiene 8 páginas, ¿cuántas páginas tendrá el quinto libro de la serie?', 'La secuencia aritmética parte de 8 y aumenta en 15 páginas en cada nuevo libro: 1° = 8, 2° = 8 + 15 = 23, 3° = 23 + 15 = 38, 4° = 38 + 15 = 53, 5° = 53 + 15 = 68 páginas. Mediante la fórmula general an = a1 + (n-1)d: a5 = 8 + 4×15 = 8 + 60 = 68.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-033-opt-a', 'RL-PAT-033', 'A', '68', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-033-opt-b', 'RL-PAT-033', 'B', '65', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-033-opt-c', 'RL-PAT-033', 'C', '75', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-033-opt-d', 'RL-PAT-033', 'D', '83', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-036', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una serie numérica aparecen los siguientes valores: 2, 5, 9, 14, 20. Cada término se obtiene sumando al anterior un número que aumenta en una unidad respecto al incremento anterior. ¿Cuál es el próximo número de la serie?', 'Para encontrar el patrón, observemos los incrementos entre los números consecutivos: 5-2 = 3, 9-5 = 4, 14-9 = 5, 20-14 = 6. Los incrementos forman la sucesión 3, 4, 5, 6, es decir, aumentan en una unidad cada vez. Por lo tanto, el siguiente incremento debe ser 7. Sumando 7 al último término conocido (20) obtenemos 20 + 7 = 27.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-036-opt-a', 'RL-PAT-036', 'A', '27', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-036-opt-b', 'RL-PAT-036', 'B', '26', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-036-opt-c', 'RL-PAT-036', 'C', '28', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-036-opt-d', 'RL-PAT-036', 'D', '25', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-038', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observa la siguiente serie numérica: 3, 8, 15, 24, 35, … ¿Cuál es el número que sigue en la secuencia?', 'Para determinar el patrón, calculamos las diferencias entre términos consecutivos: 8-3 = 5, 15-8 = 7, 24-15 = 9, 35-24 = 11. Las diferencias forman una sucesión de números impares que aumenta de a 2 (5, 7, 9, 11…). Siguiendo la regla, la próxima diferencia debe ser 13. Sumando 13 al último término conocido (35) obtenemos 35 + 13 = 48.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-038-opt-a', 'RL-PAT-038', 'A', '48', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-038-opt-b', 'RL-PAT-038', 'B', '46', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-038-opt-c', 'RL-PAT-038', 'C', '50', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-038-opt-d', 'RL-PAT-038', 'D', '44', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-039', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una serie de fichas numeradas que sigue el patrón de sumar al número anterior la sucesiva cantidad de unidades, la sucesión es: 2, 6, 12, 20, 30, … ¿Cuál es el siguiente número de la serie?', 'Los términos de la sucesión se obtienen sumando al número anterior un incremento que aumenta en una unidad cada paso: 2 = 1·2, 6 = 2·3, 12 = 3·4, 20 = 4·5, 30 = 5·6. En general, el n-ésimo término está dado por n·(n+1). Para n = 6 el término es 6·7 = 42. Por lo tanto, el número que sigue en la serie es 42.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-039-opt-a', 'RL-PAT-039', 'A', '42', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-039-opt-b', 'RL-PAT-039', 'B', '40', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-039-opt-c', 'RL-PAT-039', 'C', '44', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-039-opt-d', 'RL-PAT-039', 'D', '36', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-040', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observa las dos series siguientes: Serie numérica: 2, 5, 8, 11, … Serie de letras: A, C, E, G, … ¿Cuál es el siguiente término de cada serie, respectivamente?', 'En la serie numérica cada término se obtiene sumando 3 al anterior (2 + 3 = 5, 5 + 3 = 8, 8 + 3 = 11), dando 11 + 3 = 14. En la serie de letras se avanza dos posiciones en el alfabeto: A → C (salta B), C → E (salta D), E → G (salta F), por lo que tras G viene I (saltando H). Así, el par correcto es ''14 e I''.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-040-opt-a', 'RL-PAT-040', 'A', '14 e I', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-040-opt-b', 'RL-PAT-040', 'B', '13 e H', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-040-opt-c', 'RL-PAT-040', 'C', '14 y J', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-040-opt-d', 'RL-PAT-040', 'D', '15 e I', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-046', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una serie de fichas, la primera muestra un círculo rojo, la segunda un cuadrado rojo, la tercera un cuadrado azul y la cuarta un triángulo azul. Según el patrón observado, ¿qué figura y color aparecerá en la quinta ficha?', 'El patrón de la serie alterna el cambio de una sola característica en cada paso: primero se cambia la forma manteniendo el color (círculo rojo → cuadrado rojo), luego se cambia el color manteniendo la forma (cuadrado rojo → cuadrado azul) y nuevamente se cambia la forma manteniendo el color (cuadrado azul → triángulo azul). Por lo tanto, el próximo paso debe cambiar nuevamente solo el color, manteniendo la forma del triángulo. El color que sigue es rojo (rojo, rojo, azul, azul...). Así, la quinta ficha será un triángulo rojo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-046-opt-a', 'RL-PAT-046', 'A', 'Triángulo rojo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-046-opt-b', 'RL-PAT-046', 'B', 'Círculo azul', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-046-opt-c', 'RL-PAT-046', 'C', 'Triángulo azul', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-046-opt-d', 'RL-PAT-046', 'D', 'Cuadrado rojo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-047', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observa las dos filas de fichas coloreadas: Fila 1: rojo, azul, rojo, azul… Fila 2: rojo, rojo, azul, azul, rojo, rojo… ¿Cuál de las siguientes afirmaciones describe correctamente la relación entre los patrones de colores de ambas filas?', 'En la Fila 1 el color cambia en cada posición: rojo, azul, rojo, azul…, por lo que cada color aparece una sola vez antes de alternarse. En la Fila 2, cada color se mantiene durante dos posiciones consecutivas antes de pasar al otro: rojo, rojo, azul, azul, rojo, rojo…, lo que indica una repetición de dos unidades. Por tanto, la afirmación correcta es que el segundo patrón repite cada color dos veces antes de cambiar.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-047-opt-a', 'RL-PAT-047', 'A', 'El segundo patrón repite cada color dos veces antes de cambiar, mientras el primero cambia en cada posición', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-047-opt-b', 'RL-PAT-047', 'B', 'Ambos patrones cambian con la misma periodicidad pero con colores invertidos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-047-opt-c', 'RL-PAT-047', 'C', 'El primer patrón tiene mayor período que el segundo patrón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-047-opt-d', 'RL-PAT-047', 'D', 'Ambos patrones son aperiódicos e irregulares', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-048', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En la lista de números presentada a continuación, 3, 5, 12, 14, 27, 29, …, ¿cuál es el número que debería aparecer a continuación?', 'Observando la sucesión se nota que los términos en posiciones impares y pares siguen patrones independientes. Posiciones impares (1, 3, 5, …): 3, 12, 27 … La diferencia entre ellos es 9 (12-3) y 15 (27-12). Estas diferencias aumentan en 6 unidades. Por tanto, la próxima diferencia será 21 (15+6), por lo que el siguiente término impar será 27 + 21 = 48. Como se pide el término en la posición 7 (impar), el valor correcto es 48.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-048-opt-a', 'RL-PAT-048', 'A', '48', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-048-opt-b', 'RL-PAT-048', 'B', '50', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-048-opt-c', 'RL-PAT-048', 'C', '42', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-048-opt-d', 'RL-PAT-048', 'D', '45', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-049', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una escuela, la cantidad de estudiantes que se inscriben en el programa de lectura cada año ha sido: 3, 7, 15, 31, … ¿Cuál es el número que sigue en la serie?', 'Observando la serie 3, 7, 15, 31, se puede notar que cada término se obtiene multiplicando el anterior por 2 y sumándole 1: 3×2+1=7, 7×2+1=15, 15×2+1=31. Aplicando la misma regla al último número conocido, 31×2+1 = 62+1 = 63. Por lo tanto, el número que continúa la secuencia es 63.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-049-opt-a', 'RL-PAT-049', 'A', '63', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-049-opt-b', 'RL-PAT-049', 'B', '62', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-049-opt-c', 'RL-PAT-049', 'C', '65', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-049-opt-d', 'RL-PAT-049', 'D', '59', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-050', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una escuela rural se registró el número de estudiantes que se graduaron en los últimos años consecutivos: 45, 54, 63, ?, 81. ¿Cuál es el número que completa la secuencia?', 'Observando la secuencia 45, 54, 63, ?, 81, notamos que cada número aumenta en 9 respecto al anterior (54-45 = 9, 63-54 = 9). Por lo tanto, el patrón es una suma constante de 9. Aplicando el mismo incremento al número 63 obtenemos 63 + 9 = 72. Continuando, 72 + 9 = 81 confirma la consistencia del patrón.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-050-opt-a', 'RL-PAT-050', 'A', '72', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-050-opt-b', 'RL-PAT-050', 'B', '70', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-050-opt-c', 'RL-PAT-050', 'C', '74', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-050-opt-d', 'RL-PAT-050', 'D', '69', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-051', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una fila de fichas, la primera muestra 2 puntos, la segunda 5 puntos, la tercera 12 puntos y la cuarta 27 puntos. ¿Cuántos puntos tendrá la quinta ficha?', 'Observemos las diferencias entre términos consecutivos: 5-2 = 3, 12-5 = 7 y 27-12 = 15. Estas diferencias forman la sucesión 3, 7, 15. Cada diferencia se obtiene multiplicando la anterior por 2 y sumando 1 (3×2+1 = 7, 7×2+1 = 15). Siguiendo la misma regla, la próxima diferencia será 15×2+1 = 31. Sumando esta diferencia al último término conocido: 27 + 31 = 58.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-051-opt-a', 'RL-PAT-051', 'A', '58', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-051-opt-b', 'RL-PAT-051', 'B', '54', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-051-opt-c', 'RL-PAT-051', 'C', '52', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-051-opt-d', 'RL-PAT-051', 'D', '60', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-053', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una hoja de trabajo se presentan dos filas de números. La fila A muestra: 2, 4, 8, 16, … y la fila B muestra: 3, 6, 12, 24, …. ¿Cuál de las siguientes afirmaciones describe correctamente la relación entre los valores de la fila B y los de la fila A?', 'Observemos cada posición de las dos filas. En la primera posición, 2 (fila A) pasa a 3 (fila B); 3 ÷ 2 = 1.5. En la segunda posición, 4 pasa a 6; 6 ÷ 4 = 1.5. Lo mismo ocurre con 8 → 12 y 16 → 24. En todos los casos, el número de la fila B es 1,5 veces (o 3/2) el número correspondiente de la fila A.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-053-opt-a', 'RL-PAT-053', 'A', 'Los valores de la fila B son 1,5 veces los valores correspondientes de la fila A', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-053-opt-b', 'RL-PAT-053', 'B', 'Los valores de la fila B son siempre una unidad mayor que los de la fila A', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-053-opt-c', 'RL-PAT-053', 'C', 'Los valores de la fila B duplican a los de la fila A', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-053-opt-d', 'RL-PAT-053', 'D', 'No existe una relación constante entre ambas filas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-057', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observa la siguiente serie de números: 4, 14, 34, 74, ¿Cuál es el siguiente número que completa la secuencia?', 'Para encontrar el patrón, observemos cómo pasa de un término al siguiente: 4 × 2 + 6 = 14; 14 × 2 + 6 = 34; 34 × 2 + 6 = 74. En cada paso el número anterior se multiplica por 2 y luego se le suma 6. Aplicando la misma regla al último término conocido (74): 74 × 2 + 6 = 148 + 6 = 154.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-057-opt-a', 'RL-PAT-057', 'A', '154', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-057-opt-b', 'RL-PAT-057', 'B', '148', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-057-opt-c', 'RL-PAT-057', 'C', '150', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-057-opt-d', 'RL-PAT-057', 'D', '160', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-058', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una escuela se organizan grupos de estudiantes para una actividad extracurricular siguiendo la siguiente sucesión de números que indica la cantidad de estudiantes en cada grupo: 5, 9, 15, 23, … ¿Cuántos estudiantes integrarán el quinto grupo?', 'Para identificar el patrón, observemos las diferencias entre términos consecutivos: 9-5 = 4, 15-9 = 6, 23-15 = 8. Las diferencias aumentan en 2 cada vez (4, 6, 8, …), lo que indica que la sucesión sigue la regla de sumar números pares crecientes. La siguiente diferencia será 10, por lo que al quinto término se le suma 10 al cuarto: 23 + 10 = 33.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-058-opt-a', 'RL-PAT-058', 'A', '33', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-058-opt-b', 'RL-PAT-058', 'B', '31', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-058-opt-c', 'RL-PAT-058', 'C', '35', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-058-opt-d', 'RL-PAT-058', 'D', '32', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-059', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En el patio escolar, la primera fila sigue el orden: rojo, azul, rojo, azul… y la segunda fila lleva puntos: 2, 4, 6, 8… Al comparar ambas filas, ¿cuál afirmación es correcta?', 'La fila 1 muestra un patrón periódico de período 2: rojo-azul-rojo-azul…, por lo que la secuencia regresa al mismo color cada dos baldosas. En cambio, la fila 2 sigue una progresión aritmética (2, 4, 6, 8,…), que no vuelve a un valor anterior; cada elemento es mayor que el anterior y no hay repetición. Por ello, la afirmación correcta es que la primera fila tiene repetición cada dos posiciones y la segunda aumenta continuamente.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-059-opt-a', 'RL-PAT-059', 'A', 'La primera fila tiene una repetición cada dos posiciones y la segunda fila no repite valores, aumentando continuamente', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-059-opt-b', 'RL-PAT-059', 'B', 'Ambas filas presentan patrones cíclicos finitos que regresan al punto inicial', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-059-opt-c', 'RL-PAT-059', 'C', 'La segunda fila es periódica mientras la primera es monótona creciente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-059-opt-d', 'RL-PAT-059', 'D', 'Ninguna de las dos filas presenta una regularidad predecible', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-060', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una feria, los puestos siguen la regla: el primer puesto vende 2 manzanas, el segundo 6, el tercero 12 y el cuarto 20. ¿Cuántas manzanas venderá el sexto puesto?', 'Los números forman la sucesión 2, 6, 12, 20,… Observando la relación entre el número de posición (n) y el valor, se nota que cada término corresponde a n × (n + 1). Para n=1: 1×2=2; n=2: 2×3=6; n=3: 3×4=12; n=4: 4×5=20. Aplicando la misma fórmula al sexto puesto (n=6) obtenemos 6×7=42.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-060-opt-a', 'RL-PAT-060', 'A', '42', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-060-opt-b', 'RL-PAT-060', 'B', '40', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-060-opt-c', 'RL-PAT-060', 'C', '48', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-060-opt-d', 'RL-PAT-060', 'D', '36', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-062', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una fila de bloques, la altura duplica la del anterior (1 cm, 2 cm, 4 cm, 8 cm, …) y el color alterna entre rojo y azul, comenzando con rojo. ¿Cuál será la altura y color del siguiente bloque?', 'El patrón de altura es una progresión geométrica donde cada término se multiplica por 2: 1 cm → 2 cm → 4 cm → 8 cm. El siguiente término es 8 cm × 2 = 16 cm. El patrón de color es una alternancia simple: rojo, azul, rojo, azul… Como el último bloque mencionado es azul (4° posición), el próximo (5° posición) debe ser rojo. La respuesta correcta es 16 cm y color rojo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-062-opt-a', 'RL-PAT-062', 'A', '16 cm y color rojo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-062-opt-b', 'RL-PAT-062', 'B', '16 cm y color azul', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-062-opt-c', 'RL-PAT-062', 'C', '12 cm y color rojo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-062-opt-d', 'RL-PAT-062', 'D', '14 cm y color azul', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-067', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una tabla de notas de una clase, el profesor observa que la puntuación sigue la secuencia: 4, 10, 22, 46, __. ¿Cuál es el número que completa la serie?', 'Para hallar el número que completa la serie identificamos la regla: 4·2+2 = 10, 10·2+2 = 22, 22·2+2 = 46. En cada paso se multiplica por 2 y luego se le suma 2. Aplicando la misma operación al último término conocido: 46·2+2 = 92+2 = 94.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-067-opt-a', 'RL-PAT-067', 'A', '94', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-067-opt-b', 'RL-PAT-067', 'B', '92', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-067-opt-c', 'RL-PAT-067', 'C', '96', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-067-opt-d', 'RL-PAT-067', 'D', '90', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-072', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observa las siguientes dos series numéricas: Serie I: 5, 9, 13, 17, 21, … Serie II: 2, 6, 12, 20, 30, … ¿Cuál de las dos series sigue un patrón de suma constante entre términos?', 'La Serie I (5, 9, 13, 17, 21, …) presenta una diferencia constante de 4 entre cada término (9-5 = 4, 13-9 = 4, etc.). Esto indica que es una progresión aritmética con suma constante. En cambio, la Serie II muestra diferencias crecientes (4, 6, 8, 10, …), correspondiendo a una sucesión cuadrática. Por lo tanto, solo la Serie I cumple la condición.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-072-opt-a', 'RL-PAT-072', 'A', 'Solo la Serie I', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-072-opt-b', 'RL-PAT-072', 'B', 'Solo la Serie II', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-072-opt-c', 'RL-PAT-072', 'C', 'Ambas series', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-072-opt-d', 'RL-PAT-072', 'D', 'Ninguna de las dos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-075', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observa la siguiente sucesión de números naturales: 2, 6, 12, 20, 30, … ¿Cuál es el siguiente término de la serie?', 'Cada término de la sucesión sigue la fórmula n·(n+1), donde n representa la posición del término empezando en 1: 1·2 = 2, 2·3 = 6, 3·4 = 12, 4·5 = 20, 5·6 = 30. Para el sexto término, n = 6, por lo que 6·7 = 42. Por lo tanto, el número que sigue la serie es 42.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-075-opt-a', 'RL-PAT-075', 'A', '42', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-075-opt-b', 'RL-PAT-075', 'B', '40', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-075-opt-c', 'RL-PAT-075', 'C', '44', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-075-opt-d', 'RL-PAT-075', 'D', '36', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-083', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En una fila de fichas se repite el siguiente patrón de símbolos: cuadrado, círculo, triángulo, cuadrado, círculo, triángulo, … Si la secuencia continúa, ¿qué símbolo ocupará la posición número 10?', 'El patrón se compone de una secuencia cíclica de tres símbolos: cuadrado → círculo → triángulo. Cada tres posiciones la secuencia se repite. Para hallar el elemento en la posición 10 se divide 10 entre 3, obteniendo 3 períodos completos (9 posiciones) y un residuo de 1. El residuo indica que la posición 10 corresponde al primer elemento del ciclo, que es el ''cuadrado''.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-083-opt-a', 'RL-PAT-083', 'A', 'Cuadrado', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-083-opt-b', 'RL-PAT-083', 'B', 'Círculo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-083-opt-c', 'RL-PAT-083', 'C', 'Triángulo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-083-opt-d', 'RL-PAT-083', 'D', 'Rombo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-084', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En la siguiente serie de números: 2, 4, 7, 11, 16, …, ¿cuál es el número que continúa la secuencia?', 'Para hallar el patrón, observamos cómo aumentan los números: de 2 a 4 (+2), de 4 a 7 (+3), de 7 a 11 (+4), de 11 a 16 (+5). Los incrementos forman la sucesión 2, 3, 4, 5…, incrementando en una unidad cada paso. Por lo tanto, el siguiente incremento debe ser 6. Sumando 6 al último término (16) obtenemos 22.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-084-opt-a', 'RL-PAT-084', 'A', '22', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-084-opt-b', 'RL-PAT-084', 'B', '21', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-084-opt-c', 'RL-PAT-084', 'C', '23', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-084-opt-d', 'RL-PAT-084', 'D', '20', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-089', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Un profesor de matemática registra la cantidad de problemas resueltos en cada sesión: 5, 7, 10, 15, 23, 36. Si la tendencia continúa, ¿cuántos problemas se resolverán en la séptima sesión?', 'Observando la serie 5, 7, 10, 15, 23, 36, notamos que la diferencia entre términos sucesivos forma la sucesión 2, 3, 5, 8, 13. Estas diferencias corresponden a los números de Fibonacci. Para continuar el patrón, la siguiente diferencia debe ser el próximo número de Fibonacci, que es 21 (13+8). Sumando esta diferencia al último término de la serie: 36 + 21 = 57 problemas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-089-opt-a', 'RL-PAT-089', 'A', '57', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-089-opt-b', 'RL-PAT-089', 'B', '55', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-089-opt-c', 'RL-PAT-089', 'C', '52', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-089-opt-d', 'RL-PAT-089', 'D', '59', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-091', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'Observa la siguiente sucesión de letras del alfabeto: A, C, F, J, O, __. ¿Cuál es la letra que completa la serie?', 'Convertimos cada letra a su posición numérica en el alfabeto: A=1, C=3 (+2), F=6 (+3), J=10 (+4), O=15 (+5). Los incrementos aumentan de forma constante en una unidad (+2, +3, +4, +5). Por lo tanto, el siguiente incremento debe ser +6. Sumando 6 a la posición de ''O'' (15) obtenemos 21, que corresponde a la letra ''U''.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-091-opt-a', 'RL-PAT-091', 'A', 'U', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-091-opt-b', 'RL-PAT-091', 'B', 'T', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-091-opt-c', 'RL-PAT-091', 'C', 'V', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-091-opt-d', 'RL-PAT-091', 'D', 'S', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-PAT-094', 'mat', 'tema-esfm-mat-1', 'esfm-bolivia', 3, 90, 'En un diseño de mosaico, los motivos siguen la sucesión: círculo, triángulo, cuadrado, círculo, triángulo, ¿qué figura debe aparecer en la sexta posición?', 'El patrón observado es una secuencia cíclica de tres figuras que se repiten en el mismo orden: círculo → triángulo → cuadrado → círculo → triángulo → … Por lo tanto, después del segundo triángulo, la figura que corresponde según la regla es el cuadrado, completando la tercera posición del segundo ciclo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-094-opt-a', 'RL-PAT-094', 'A', 'Cuadrado', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-094-opt-b', 'RL-PAT-094', 'B', 'Círculo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-094-opt-c', 'RL-PAT-094', 'C', 'Triángulo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-PAT-094-opt-d', 'RL-PAT-094', 'D', 'Rombo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-099', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'En una escuela se van a empaquetar 48 lápices en paquetes iguales, sin que sobre ninguno. ¿Cuál es la mayor cantidad posible de lápices que puede contener cada paquete si debe haber más de un paquete?', 'Para que los 48 lápices se repartan en paquetes iguales sin que sobre ninguno, la cantidad de lápices por paquete debe ser un divisor de 48. Los divisores de 48 son 1, 2, 3, 4, 6, 8, 12, 16, 24 y 48. Como se busca la mayor cantidad posible pero menor que el total para formar paquetes, el divisor máximo es 24, formándose exactamente 2 paquetes.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-099-opt-a', 'RL-RLM-099', 'A', '24', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-099-opt-b', 'RL-RLM-099', 'B', '16', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-099-opt-c', 'RL-RLM-099', 'C', '12', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-099-opt-d', 'RL-RLM-099', 'D', '18', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-100', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Una maestra dispone 48 fichas para repartir entre 6 grupos, de forma que cada grupo reciba la misma cantidad de fichas y esa cantidad sea múltiplo de 4. ¿Cuántas fichas recibe cada grupo?', 'Para que cada grupo reciba la misma cantidad de fichas, dividimos el total de fichas entre el número de grupos: 48 ÷ 6 = 8. Además, 8 es múltiplo de 4 (8 = 4 × 2), cumpliendo la condición adicional. Por lo tanto, cada grupo debe recibir 8 fichas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-100-opt-a', 'RL-RLM-100', 'A', '8', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-100-opt-b', 'RL-RLM-100', 'B', '12', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-100-opt-c', 'RL-RLM-100', 'C', '6', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-100-opt-d', 'RL-RLM-100', 'D', '4', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-101', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'En una fila se colocan fichas de colores siguiendo el patrón: rojo, azul, verde, rojo, azul, verde, … ¿Cuál será el color de la ficha que ocupa el lugar número 20?', 'El patrón de colores se repite cada tres fichas: rojo → azul → verde. Para determinar el color de la posición 20, dividimos 20 entre 3. El cociente es 6 y el residuo es 2 (20 = 3·6 + 2). El residuo indica la posición dentro del ciclo: 1 corresponde a rojo, 2 a azul y 3 (o residuo 0) a verde. Al ser el residuo 2, la ficha número 20 es azul.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-101-opt-a', 'RL-RLM-101', 'A', 'Azul', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-101-opt-b', 'RL-RLM-101', 'B', 'Rojo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-101-opt-c', 'RL-RLM-101', 'C', 'Verde', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-101-opt-d', 'RL-RLM-101', 'D', 'Amarillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-103', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'En una granja, el número de gallinas es el doble del número de conejos. Si el total de animales (gallinas y conejos) es 30, ¿cuántos conejos hay en la granja?', 'Sea C el número de conejos. Entonces el número de gallinas es 2C. El total de animales es C + 2C = 3C = 30. Por lo tanto, C = 30 / 3 = 10. Así, hay 10 conejos en la granja.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-103-opt-a', 'RL-RLM-103', 'A', '10', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-103-opt-b', 'RL-RLM-103', 'B', '15', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-103-opt-c', 'RL-RLM-103', 'C', '20', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-103-opt-d', 'RL-RLM-103', 'D', '12', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-104', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'En un concurso de matemática se forman equipos de tres estudiantes cuya suma de notas sea al menos 20. Las puntuaciones son: Ana 8, Luis 7, Carla 6, Pedro 5, Marta 4 y José 3. ¿Cuál grupo cumple la condición?', 'Para verificar cada alternativa se suma la puntuación de los tres estudiantes indicados. Sólo el grupo ''Ana + Luis + Carla'' produce una suma de 8 + 7 + 6 = 21, que es mayor o igual a 20. Las demás combinaciones dan 18, 17 y 13 respectivamente, por debajo del umbral establecido.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-104-opt-a', 'RL-RLM-104', 'A', 'Ana, Luis y Carla', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-104-opt-b', 'RL-RLM-104', 'B', 'Luis, Carla y Pedro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-104-opt-c', 'RL-RLM-104', 'C', 'Ana, Pedro y Marta', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-104-opt-d', 'RL-RLM-104', 'D', 'Carla, Marta y José', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-105', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Una biblioteca escolar cuenta con 84 libros idénticos que se organizarán en estanterías. Cada estantería debe contener el mismo número de libros, dicho número tiene que ser múltiplo de 3 y no puede superar los 12 libros por estantería. ¿Cuál es la menor cantidad posible de estanterías que se necesitan para alojar todos los libros?', 'Para minimizar la cantidad de estanterías se debe maximizar el número de libros por estantería, cumpliendo que sea divisor de 84, múltiplo de 3 y ≤ 12. Los múltiplos de 3 menores o iguales a 12 son 3, 6 y 12. Dividiendo 84 entre cada uno da: 84/3 = 28, 84/6 = 14 y 84/12 = 7. El menor número de estanterías corresponde a usar 12 libros por estantería, lo que da 7 estanterías.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-105-opt-a', 'RL-RLM-105', 'A', '7', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-105-opt-b', 'RL-RLM-105', 'B', '14', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-105-opt-c', 'RL-RLM-105', 'C', '28', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-105-opt-d', 'RL-RLM-105', 'D', '9', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-113', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'En una escuela se van a colocar 96 sillas en filas iguales. El director desea que haya al menos 8 filas y que cada fila contenga el mismo número de sillas. ¿Cuál es la mayor cantidad posible de sillas por fila?', 'Para que todas las filas tengan el mismo número de sillas, el total de sillas (96) debe dividirse exactamente entre el número de filas. Como se requiere al menos 8 filas, para maximizar las sillas por fila se debe tomar el menor número de filas permitido, que es 8. Dividiendo 96 ÷ 8 obtenemos 12 sillas por fila.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-113-opt-a', 'RL-RLM-113', 'A', '12', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-113-opt-b', 'RL-RLM-113', 'B', '8', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-113-opt-c', 'RL-RLM-113', 'C', '16', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-113-opt-d', 'RL-RLM-113', 'D', '6', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-116', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Una escuela necesita asignar a cada uno de sus 5 salones un docente diferente de entre 5 docentes disponibles, de modo que un docente solo pueda estar en un salón. ¿Qué método de razonamiento lógico-matemático se emplea y cuántas asignaciones existen?', 'Para contar cuántas formas distintas existen de asignar 5 docentes a 5 salones sin repetición, se multiplica el número de opciones de cada paso: 5 × 4 × 3 × 2 × 1 = 120. Este razonamiento corresponde al principio de multiplicación, que establece que si una tarea se puede realizar en etapas consecutivas con m, n... maneras, el total es su producto.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-116-opt-a', 'RL-RLM-116', 'A', 'Principio de multiplicación (5! = 120 asignaciones)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-116-opt-b', 'RL-RLM-116', 'B', 'Principio de adición (5 + 4 + 3 + 2 + 1 = 15 asignaciones)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-116-opt-c', 'RL-RLM-116', 'C', 'Regla de inclusión-exclusión (25 asignaciones)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-116-opt-d', 'RL-RLM-116', 'D', 'Razonamiento inductivo sin solución exacta', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-117', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'En una clase se sabe que: ''Si un estudiante aprueba la prueba, entonces estudió al menos 3 horas''. Carlos estudió 4 horas. ¿Cuál de las siguientes afirmaciones se puede afirmar con certeza?', 'La premisa ''Si aprueba, entonces estudió ≥3 horas'' (P → Q) solo asegura que aprobar implica haber estudiado al menos 3 horas; no garantiza que estudiar ≥3 horas asegure aprobar (afirmación del consecuente). Por lo tanto, no se sabe si aprobó o reprobó. La única verdad garantizada es la relación condicional: ''Si Carlos aprobó, estudió al menos 3 horas''.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-117-opt-a', 'RL-RLM-117', 'A', 'Si Carlos aprobó, estudió al menos 3 horas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-117-opt-b', 'RL-RLM-117', 'B', 'Carlos aprobó necesariamente la prueba', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-117-opt-c', 'RL-RLM-117', 'C', 'Carlos reprobó la prueba', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-117-opt-d', 'RL-RLM-117', 'D', 'Ningún estudiante que estudie 4 horas puede reprobar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-122', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'En una escuela se afirma que: 1) Todos los libros son objetos y 2) Todos los objetos son cosas. Con base en esas premisas, ¿cuál de las siguientes afirmaciones es necesariamente verdadera?', 'Las premisas indican una cadena de inclusión: ''Todos los libros son objetos'' (A ⊂ B) y ''Todos los objetos son cosas'' (B ⊂ C). En lógica, la inclusión de conjuntos es transitiva; por lo tanto, se deduce necesariamente que todos los libros son cosas (A ⊂ C).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-122-opt-a', 'RL-RLM-122', 'A', 'Todos los libros son cosas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-122-opt-b', 'RL-RLM-122', 'B', 'Todas las cosas son libros', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-122-opt-c', 'RL-RLM-122', 'C', 'Algunos objetos no son cosas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-122-opt-d', 'RL-RLM-122', 'D', 'Ningún libro es una cosa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-124', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'En una tabla, los valores de A son 2, 5, 8 y los de B son 5, 12, 19. ¿Cuál debe ser el valor de B cuando A = 11?', 'Los incrementos de A son de 3 unidades y los de B son de 7 unidades, lo que define una relación lineal de pendiente m = 7/3. La regla general es B = (7A + 1)/3. Para A = 11: B = (7×11 + 1)/3 = 78/3 = 26. Por lo tanto, el valor correcto de B es 26.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-124-opt-a', 'RL-RLM-124', 'A', '26', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-124-opt-b', 'RL-RLM-124', 'B', '24', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-124-opt-c', 'RL-RLM-124', 'C', '28', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-124-opt-d', 'RL-RLM-124', 'D', '25', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-126', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Se establecen las siguientes reglas: ''Todos los estudiantes que aprueban el examen final tienen al menos 80% de asistencia''. María aprobó el examen final. Carlos tiene 78% de asistencia. ¿Cuál afirmación se deduce lógicamente?', 'La premisa establece una condición necesaria: aprobar implica asistencia ≥ 80%. Dado que María aprobó, se deduce directamente por modus ponens que María tiene al menos 80% de asistencia. No se puede afirmar con certeza la situación de Carlos respecto a la suficiencia.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-126-opt-a', 'RL-RLM-126', 'A', 'María tiene al menos 80% de asistencia', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-126-opt-b', 'RL-RLM-126', 'B', 'Carlos aprobó el examen final', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-126-opt-c', 'RL-RLM-126', 'C', 'Todos los estudiantes con 80% de asistencia aprueban el examen', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-126-opt-d', 'RL-RLM-126', 'D', 'Carlos reprobó obligatoriamente el examen', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-127', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Tres docentes (Sofia, Bruno y Carla) supervisan un examen en turnos de mañana y tarde. Condiciones: (1) Si Sofia supervisa en la mañana, Bruno supervisa en la tarde; (2) Carla no supervisa el mismo turno que Bruno; (3) Exactamente dos docentes supervisan en la mañana. ¿Cuál afirmación es correcta?', 'Si Sofia está en la mañana, (1) obliga a que Bruno esté en la tarde. Para cumplir (3) (dos en la mañana), Carla debe estar en la mañana. Carla en la mañana y Bruno en la tarde cumple (2) (no comparten turno). Por lo tanto, la combinación consistente es Sofia y Carla en la mañana, y Bruno en la tarde.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-127-opt-a', 'RL-RLM-127', 'A', 'Sofia y Carla supervisan el turno de mañana, y Bruno supervisa en la tarde', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-127-opt-b', 'RL-RLM-127', 'B', 'Bruno y Carla supervisan en la mañana', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-127-opt-c', 'RL-RLM-127', 'C', 'Sofia supervisa en la tarde', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-127-opt-d', 'RL-RLM-127', 'D', 'Bruno supervisa en la mañana', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-128', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Una maestra reparte a 12 alumnos en tres grupos. Cada grupo debe contener un número distinto de estudiantes y los tamaños no pueden ser números consecutivos. ¿Cuál opción cumple todas las condiciones?', 'Requisitos: suma = 12, números distintos y no consecutivos. La opción B (5+4+3) falla porque 5 y 4 son consecutivos. Las opciones C y D fallan porque repiten números (2 y 2; 3 y 3). La opción A (7+4+1=12) tiene números todos distintos y diferencias de 3, 3 y 6, ninguna consecutiva. Por lo tanto, 7, 4 y 1 es la única válida.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-128-opt-a', 'RL-RLM-128', 'A', '7, 4 y 1 estudiante', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-128-opt-b', 'RL-RLM-128', 'B', '5, 4 y 3 estudiantes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-128-opt-c', 'RL-RLM-128', 'C', '8, 2 y 2 estudiantes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-128-opt-d', 'RL-RLM-128', 'D', '6, 3 y 3 estudiantes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-129', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'En una biblioteca hay tres categorías de libros: A (4 volúmenes), B (3 volúmenes) y C (2 volúmenes). Total de libros: 210. Total de volúmenes: 720. Además, los libros de A son el triple que los de C. ¿Cuántos libros pertenecen a la categoría B?', 'Ecuaciones: 1) a + b + c = 210; 2) 4a + 3b + 2c = 720; 3) a = 3c. Sustituyendo a=3c en (1): b + 4c = 210 → b = 210 - 4c. Sustituyendo en (2): 4(3c) + 3(210 - 4c) + 2c = 720 → 12c + 630 - 12c + 2c = 720 → 2c = 90 → c = 45. Luego a = 135 y b = 210 - 4(45) = 210 - 180 = 30 libros.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-129-opt-a', 'RL-RLM-129', 'A', '30', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-129-opt-b', 'RL-RLM-129', 'B', '45', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-129-opt-c', 'RL-RLM-129', 'C', '135', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-129-opt-d', 'RL-RLM-129', 'D', '25', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-131', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Se sabe que: ''Todos los alumnos del club de ciencias obtienen más de 80 en matemática''. Carlos participa en el club de ciencias. María no participa en el club. ¿Qué se deduce necesariamente?', 'De la premisa universal ''club de ciencias → calificación > 80'' y sabiendo que Carlos pertenece al club, se deduce por modus ponens que su calificación es mayor a 80. De María no se puede deducir nada sobre su calificación porque la regla no afirma que solo los del club obtengan >80.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-131-opt-a', 'RL-RLM-131', 'A', 'Carlos obtuvo una calificación mayor a 80 en matemática', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-131-opt-b', 'RL-RLM-131', 'B', 'María obtuvo una calificación menor o igual a 80', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-131-opt-c', 'RL-RLM-131', 'C', 'María obtuvo una calificación mayor a 80', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-131-opt-d', 'RL-RLM-131', 'D', 'Carlos y María obtuvieron notas idénticas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-132', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'En una escuela se cumple que todos los profesores poseen título universitario. Además, María es profesora de historia. Según estas premisas, ¿cuál de las siguientes afirmaciones es necesariamente verdadera?', 'Las premisas establecen: ''ser profesor → poseer título universitario''. Siendo María profesora, necesariamente debe poseer título universitario por deducción directa (modus ponens). Las demás opciones invierten el condicional o afirman datos no respaldados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-132-opt-a', 'RL-RLM-132', 'A', 'María posee título universitario', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-132-opt-b', 'RL-RLM-132', 'B', 'María es estudiante universitaria', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-132-opt-c', 'RL-RLM-132', 'C', 'Todos los profesionales con título universitario son profesores', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-132-opt-d', 'RL-RLM-132', 'D', 'María no posee título universitario', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-134', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Se establecen los enunciados: 1) Si un docente usa recursos digitales, integra tecnología. 2) Todos los docentes que integran tecnología logran mayor compromiso estudiantil. 3) Algunos docentes que usan recursos digitales son novatos. ¿Cuál conclusión es válida?', 'De (3) existen docentes novatos que usan recursos digitales. Por (1), esos docentes integran tecnología. Por (2), todo docente que integra tecnología logra mayor compromiso estudiantil. Por lo tanto, esa porción de docentes novatos logra mayor compromiso estudiantil (''Algunos docentes novatos logran mayor compromiso estudiantil'').', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-134-opt-a', 'RL-RLM-134', 'A', 'Algunos docentes novatos logran mayor compromiso estudiantil', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-134-opt-b', 'RL-RLM-134', 'B', 'Ningún docente novato integra tecnología', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-134-opt-c', 'RL-RLM-134', 'C', 'Todos los docentes novatos usan recursos digitales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-134-opt-d', 'RL-RLM-134', 'D', 'El compromiso estudiantil solo se logra con docentes experimentados', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-135', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Un maestro tiene tres cajas con bolitas. La caja A tiene el doble que la caja B. La caja C tiene 5 bolitas menos que la caja A. Si en total hay 35 bolitas, ¿cuántas hay en la caja B?', 'Sea x el número de bolitas en B. Entonces A = 2x y C = 2x - 5. Sumando: x + 2x + (2x - 5) = 35 → 5x - 5 = 35 → 5x = 40 → x = 8 bolitas en la caja B.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-135-opt-a', 'RL-RLM-135', 'A', '8', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-135-opt-b', 'RL-RLM-135', 'B', '16', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-135-opt-c', 'RL-RLM-135', 'C', '11', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-135-opt-d', 'RL-RLM-135', 'D', '10', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-139', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'En una escuela se sientan 156 alumnos en filas y columnas formando un rectángulo completo. El director quiere que las filas superen a las columnas y que la diferencia sea la menor posible. ¿Cuál es la distribución?', 'El producto filas × columnas debe ser 156. Factores con filas > columnas: (156,1), (78,2), (52,3), (39,4), (26,6), (13,12). La diferencia absoluta f - c es: 155, 76, 49, 35, 20 y 1. La mínima diferencia es 1, correspondiente a 13 filas y 12 columnas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-139-opt-a', 'RL-RLM-139', 'A', '13 filas y 12 columnas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-139-opt-b', 'RL-RLM-139', 'B', '26 filas y 6 columnas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-139-opt-c', 'RL-RLM-139', 'C', '39 filas y 4 columnas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-139-opt-d', 'RL-RLM-139', 'D', '52 filas y 3 columnas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-141', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Se programan tres materias: Lectura, Matemática y Educación Física. Reglas: Lectura se imparte antes que Educación Física; Matemática no puede ser la primera materia. ¿Cuál orden cumple todas las condiciones?', 'Lectura debe preceder a Educación Física (posiciones 1-2 o 1-3). Matemática no puede ir en primer lugar. La secuencia Lectura (1°) – Matemática (2°) – Educación Física (3°) cumple que Lectura está antes de Educación Física y Matemática está en segundo lugar (no en el primero).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-141-opt-a', 'RL-RLM-141', 'A', 'Lectura – Matemática – Educación Física', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-141-opt-b', 'RL-RLM-141', 'B', 'Matemática – Lectura – Educación Física', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-141-opt-c', 'RL-RLM-141', 'C', 'Educación Física – Lectura – Matemática', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-141-opt-d', 'RL-RLM-141', 'D', 'Educación Física – Matemática – Lectura', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-144', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Se conocen los datos: 1) Si una clase tiene más de 30 estudiantes, el profesor necesita asistencia adicional. 2) La clase de Matemática tiene 32 estudiantes. 3) Historia tiene menos de 30 estudiantes. ¿Cuál afirmación se deduce?', 'La implicación p → q indica que tener >30 alumnos implica requerir asistencia. Matemática tiene 32 estudiantes (>30), por lo que por modus ponens su profesor necesita asistencia adicional. Para Historia, al tener <30 no se activa el antecedente y no puede inferirse nada sobre su necesidad.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-144-opt-a', 'RL-RLM-144', 'A', 'El profesor de la clase de Matemática necesita asistencia adicional', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-144-opt-b', 'RL-RLM-144', 'B', 'El profesor de la clase de Historia no necesita asistencia adicional', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-144-opt-c', 'RL-RLM-144', 'C', 'Ningún profesor de la escuela necesita asistencia', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-144-opt-d', 'RL-RLM-144', 'D', 'Ambos profesores necesitan asistencia adicional', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-145', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Se indica: ''Si un número es múltiplo de 6, entonces es divisible por 3''. Además se afirma que ''84 es múltiplo de 6''. ¿Cuál afirmación es necesariamente verdadera?', 'Implicación A → B: ''múltiplo de 6 → divisible por 3''. Como 84 cumple A, por la regla lógica de implicación verdadera, B debe cumplirse necesariamente: 84 es divisible por 3.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-145-opt-a', 'RL-RLM-145', 'A', '84 es divisible por 3', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-145-opt-b', 'RL-RLM-145', 'B', '84 no es divisible por 3', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-145-opt-c', 'RL-RLM-145', 'C', 'Todos los números divisibles por 3 son múltiplos de 6', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-145-opt-d', 'RL-RLM-145', 'D', '84 solo es divisible por 6', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-146', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Reglas: 1) Si el docente utiliza la pizarra digital, entonces la clase se programa en la mañana. 2) La clase no está programada en la mañana. ¿Qué afirmación se deduce lógicamente?', 'Condicional P → Q: P = ''usa pizarra digital'', Q = ''clase en la mañana''. La segunda premisa afirma ¬Q (no es en la mañana). Por modus tollens (P → Q y ¬Q ⟹ ¬P), concluimos que P es falso: el docente no utiliza la pizarra digital.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-146-opt-a', 'RL-RLM-146', 'A', 'El docente no utiliza la pizarra digital', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-146-opt-b', 'RL-RLM-146', 'B', 'El docente utiliza la pizarra digital en la tarde', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-146-opt-c', 'RL-RLM-146', 'C', 'La clase fue cancelada', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-146-opt-d', 'RL-RLM-146', 'D', 'Todos los docentes utilizan la pizarra digital', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-148', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'El presupuesto para compra de libros es el doble del asignado a laboratorio. Si la suma de ambos es de 9 000 dólares, ¿cuál es el presupuesto destinado a los libros?', 'Sea B el presupuesto de laboratorio. Libros = 2B. Suma: B + 2B = 3B = 9 000 dólares → B = 3 000. Presupuesto para libros: 2 × 3 000 = 6 000 dólares.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-148-opt-a', 'RL-RLM-148', 'A', '6 000 dólares', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-148-opt-b', 'RL-RLM-148', 'B', '3 000 dólares', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-148-opt-c', 'RL-RLM-148', 'C', '4 500 dólares', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-148-opt-d', 'RL-RLM-148', 'D', '5 000 dólares', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-154', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Hechos: (1) Si la clase tiene proyecto, todos los alumnos entregan la tarea. (2) Hoy no todos los alumnos entregaron la tarea. (3) La clase tiene proyecto o tiene examen final. ¿Qué afirmación es necesariamente verdadera?', 'P → T (proyecto → entregan). ¬T (no todos entregan). Por modus tollens, ¬P (no hay proyecto). La disyunción establece P ∨ E (proyecto o examen final). Al ser ¬P verdadero, por silogismo disyuntivo se deduce necesariamente E: la clase tiene examen final.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-154-opt-a', 'RL-RLM-154', 'A', 'La clase tiene examen final', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-154-opt-b', 'RL-RLM-154', 'B', 'La clase tiene proyecto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-154-opt-c', 'RL-RLM-154', 'C', 'Todos los alumnos reprobaron', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-154-opt-d', 'RL-RLM-154', 'D', 'No habrá examen final', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-158', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Condiciones: (1) Ciencias se imparte antes del almuerzo; (2) Arte se imparte después del almuerzo; (3) Matemática se imparte entre Ciencias y Arte. ¿Cuál afirmación es necesariamente verdadera?', 'Ciencias precede al almuerzo y Arte es posterior. Matemática se ubica entre Ciencias y Arte (Ciencias < Matemática < Arte). Por tanto, la única relación universalmente garantizada es que la clase de Arte se imparte después de la clase de Matemática.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-158-opt-a', 'RL-RLM-158', 'A', 'La clase de Arte se imparte después de la clase de Matemática', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-158-opt-b', 'RL-RLM-158', 'B', 'La clase de Matemática se imparte antes del almuerzo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-158-opt-c', 'RL-RLM-158', 'C', 'La clase de Ciencias se imparte después del almuerzo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-158-opt-d', 'RL-RLM-158', 'D', 'Matemática y Ciencias se imparten al mismo tiempo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-162', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Equipos X, Y y Z en tres rondas: Primera, Segunda y Final. Se sabe que: X ganó la Primera; el ganador de la Segunda no fue X; el ganador de la Final fue el mismo que el de la Segunda. ¿Qué afirmación es necesariamente verdadera?', 'El ganador de la Segunda ronda fue Y o Z (distinto de X). Como el ganador de la Final es idéntico al ganador de la Segunda ronda, el ganador de la Final forzosamente fue Y o Z. Por ende, la afirmación necesariamente verdadera es que el equipo X no ganó la Final.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-162-opt-a', 'RL-RLM-162', 'A', 'El equipo X no ganó la Final', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-162-opt-b', 'RL-RLM-162', 'B', 'El equipo Y ganó la Final', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-162-opt-c', 'RL-RLM-162', 'C', 'El equipo Z ganó la Segunda ronda', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-162-opt-d', 'RL-RLM-162', 'D', 'El equipo X ganó la Segunda ronda', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-164', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Dos estudiantes resuelven 3x - 5 = 16. Estudiante 1: 3x = 16 + 5 = 21 → x = 7. Estudiante 2: 3x = 16 - 5 = 11 → x ≈ 3,67. ¿Cuál resultado es consistente con la ecuación original?', 'Sustituyendo x = 7 en 3x - 5: 3(7) - 5 = 21 - 5 = 16, lo que satisface exactamente la igualdad. En cambio, sustituyendo 3,67 da 3(3.67) - 5 ≈ 6 ≠ 16. Por tanto, solo el procedimiento del primer estudiante es consistente.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-164-opt-a', 'RL-RLM-164', 'A', 'El resultado del primer estudiante (x = 7)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-164-opt-b', 'RL-RLM-164', 'B', 'El resultado del segundo estudiante (x ≈ 3,67)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-164-opt-c', 'RL-RLM-164', 'C', 'Ambos resultados son consistentes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-164-opt-d', 'RL-RLM-164', 'D', 'Ninguno de los dos resultados es consistente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-166', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'La suma de dos números es 48 y el mayor es el doble del menor. Un estudiante plantea x + 2x = 48, obtiene 3x = 48 → x = 16 y concluye que los números son 16 y 32. ¿Cuál afirmación sobre el procedimiento es correcta?', 'El estudiante definió x como el menor y 2x como el mayor. La suma x + 2x = 48 simplifica a 3x = 48, lo que da x = 16. El número mayor es 2·16 = 32. Comprobación: 16 + 32 = 48 y 32 = 2·16. El procedimiento es completamente lógico y la solución consistente.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-166-opt-a', 'RL-RLM-166', 'A', 'El procedimiento es lógico, las operaciones son correctas y la solución es consistente', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-166-opt-b', 'RL-RLM-166', 'B', 'El planteamiento debió ser 2x - x = 48', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-166-opt-c', 'RL-RLM-166', 'C', 'La solución es errónea porque 16 + 32 no da 48', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-166-opt-d', 'RL-RLM-166', 'D', 'El número mayor debió calcularse como 48 - 16 = 30', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-170', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Reglas: 1) Todas las clases de matemática son obligatorias. 2) Sólo los estudiantes que aprueban matemática pueden inscribirse en Física. 3) Carolina está inscrita en Física. ¿Qué afirmación es necesariamente verdadera?', 'La regla 2 fija como condición previa indispensable haber aprobado matemática para poder inscribirse en Física. Como Carolina está efectivamente inscrita en Física (premisa 3), necesariamente debió haber aprobado la clase de matemática.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-170-opt-a', 'RL-RLM-170', 'A', 'Carolina aprobó la clase de matemática', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-170-opt-b', 'RL-RLM-170', 'B', 'Carolina ya aprobó la clase de Física', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-170-opt-c', 'RL-RLM-170', 'C', 'Carolina obtuvo una calificación excelente en matemática', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-170-opt-d', 'RL-RLM-170', 'D', 'Carolina es estudiante del último año', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-176', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Premisas: Cada estudiante del club de robótica estudia Ciencias. Todo estudiante que estudia Ciencias aprueba el examen final. María es miembro del club de robótica. ¿Qué afirmación es necesariamente verdadera?', 'Por modus ponens encadenado: María en robótica → estudia Ciencias → aprueba el examen final. Por tanto, se concluye necesariamente que María aprueba el examen final de la asignatura.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-176-opt-a', 'RL-RLM-176', 'A', 'María aprueba el examen final de la asignatura', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-176-opt-b', 'RL-RLM-176', 'B', 'María reprueba el examen final', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-176-opt-c', 'RL-RLM-176', 'C', 'María es la presidenta del club de robótica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-176-opt-d', 'RL-RLM-176', 'D', 'Todos los que aprueban Ciencias están en robótica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-178', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Al resolver 4x - 5 = 3x + 7 se proponen varios pasos. ¿Cuál enunciado corresponde a un paso que NO mantiene la consistencia del procedimiento?', 'El primer paso correcto es restar 3x (x - 5 = 7). El segundo es sumar 5 (x = 12). Multiplicar arbitrariamente ambos lados por 2 altera la forma simplificada de la ecuación sin justificación ni necesidad para aislar la variable, rompiendo la consistencia del despeje.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-178-opt-a', 'RL-RLM-178', 'A', 'Multiplicar arbitrariamente ambos lados por 2', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-178-opt-b', 'RL-RLM-178', 'B', 'Restar 3x a ambos lados obteniendo x - 5 = 7', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-178-opt-c', 'RL-RLM-178', 'C', 'Sumar 5 a ambos lados obteniendo x = 12', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-178-opt-d', 'RL-RLM-178', 'D', 'Dividir ambos lados entre 1', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-179', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Hechos: 1) Si matemática se imparte en la mañana, ciencias se imparte en la tarde. 2) Ciencias no se imparte en la tarde. 3) Matemática se imparte en la mañana o en la tarde, pero no ambas. ¿Qué afirmación es necesariamente verdadera?', 'De M_mañana → C_tarde y sabiendo ¬C_tarde, por modus tollens se obtiene ¬M_mañana (matemática no es en la mañana). Como la premisa 3 indica disyunción exclusiva (mañana o tarde), al descartarse la mañana la única alternativa es que matemática se imparte en la tarde.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-179-opt-a', 'RL-RLM-179', 'A', 'La clase de matemática se imparte en la tarde', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-179-opt-b', 'RL-RLM-179', 'B', 'La clase de matemática se imparte en la mañana', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-179-opt-c', 'RL-RLM-179', 'C', 'La clase de ciencias se imparte en la mañana', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-179-opt-d', 'RL-RLM-179', 'D', 'Ninguna clase se imparte hoy', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-184', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Reglas: 1) Si aprueba Matemática, aprueba Ciencia. 2) Si aprueba Ciencia, es elegible para robótica. 3) Juan no es elegible para robótica. ¿Cuál afirmación se deduce lógicamente?', 'Por contrarrecíproca de la regla 2: no elegible para robótica → no aprueba Ciencia. Por contrarrecíproca de la regla 1: no aprueba Ciencia → no aprueba Matemática. Dado que Juan no es elegible para robótica, se concluye con certeza lógica que Juan no aprueba Matemática.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-184-opt-a', 'RL-RLM-184', 'A', 'Juan no aprueba Matemática', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-184-opt-b', 'RL-RLM-184', 'B', 'Juan aprueba Matemática', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-184-opt-c', 'RL-RLM-184', 'C', 'Juan aprueba Ciencia pero no robótica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-184-opt-d', 'RL-RLM-184', 'D', 'Juan es elegible para el club de física', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-189', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'En robótica, cada movimiento dura la suma de los dos anteriores a partir del tercero. Si el primer movimiento dura 7 s y el segundo 10 s, ¿cuál es la duración del quinto movimiento?', 'Movimientos: 1° = 7 s; 2° = 10 s; 3° = 7 + 10 = 17 s; 4° = 10 + 17 = 27 s; 5° = 17 + 27 = 44 s. Por lo tanto, el quinto movimiento dura exactamente 44 segundos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-189-opt-a', 'RL-RLM-189', 'A', '44 s', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-189-opt-b', 'RL-RLM-189', 'B', '37 s', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-189-opt-c', 'RL-RLM-189', 'C', '27 s', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-189-opt-d', 'RL-RLM-189', 'D', '54 s', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-190', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'En una escuela se inscriben 120 estudiantes para un examen y los aprobados son el doble de los reprobados. ¿Cuál procedimiento permite determinar cuántos aprobaron?', 'Para que sea consistente, sea x reprobados y 2x aprobados. El total es x + 2x = 3x = 120 → x = 40. Los aprobados son 2(40) = 80 estudiantes.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-190-opt-a', 'RL-RLM-190', 'A', 'Plantear x + 2x = 120 → 3x = 120 → x = 40 reprobados, por lo que aprobaron 2(40) = 80', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-190-opt-b', 'RL-RLM-190', 'B', 'Dividir 120 entre 2 directamente dando 60 aprobados', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-190-opt-c', 'RL-RLM-190', 'C', 'Restar 120 - 40 = 80 sin plantear variable', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-190-opt-d', 'RL-RLM-190', 'D', 'Plantear 2x - x = 120', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-195', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, 'Un estudiante resuelve (x+4)/(x-1) = 2 multiplicando por (x-1): x+4 = 2x-2 → x = 6. ¿Cuál afirmación describe la consistencia de su solución?', 'El dominio exige x ≠ 1. Al multiplicar por (x-1) se obtiene x+4 = 2x - 2, despejando x = 6. Sustituyendo: (6+4)/(6-1) = 10/5 = 2. Como satisface la igualdad y x = 6 ≠ 1, la solución es totalmente consistente y válida.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-195-opt-a', 'RL-RLM-195', 'A', 'La solución x = 6 es consistente porque satisface la igualdad y no viola la restricción de dominio x ≠ 1', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-195-opt-b', 'RL-RLM-195', 'B', 'La solución es inconsistente porque genera indeterminación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-195-opt-c', 'RL-RLM-195', 'C', 'El resultado debió ser x = -6', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-195-opt-d', 'RL-RLM-195', 'D', 'No existe solución en los números reales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RLM-196', 'mat', 'tema-esfm-mat-10', 'esfm-bolivia', 3, 90, '144 estudiantes se dividen en grupos de 6. Luego cada grupo se reparte en 3 subgrupos iguales. Finalmente se agrupan 4 subgrupos entre sí. ¿Cuántos estudiantes compondrán cada nueva unidad?', 'Cada grupo de 6 se divide en 3 subgrupos: 6 ÷ 3 = 2 estudiantes por subgrupo. Al juntar 4 subgrupos para una nueva unidad: 4 × 2 = 8 estudiantes por nueva unidad.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-196-opt-a', 'RL-RLM-196', 'A', '8 estudiantes', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-196-opt-b', 'RL-RLM-196', 'B', '12 estudiantes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-196-opt-c', 'RL-RLM-196', 'C', '6 estudiantes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RLM-196-opt-d', 'RL-RLM-196', 'D', '10 estudiantes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-199', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'Una caja contiene lápices rojos y azules. En total hay 18 lápices y el número de lápices rojos es el doble del de azules. ¿Cuántos lápices azules hay en la caja?', 'Sea B la cantidad de lápices azules y 2B los rojos. La suma B + 2B = 18 → 3B = 18 → B = 6. Hay 6 lápices azules en la caja.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-199-opt-a', 'RL-RPM-199', 'A', '6', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-199-opt-b', 'RL-RPM-199', 'B', '12', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-199-opt-c', 'RL-RPM-199', 'C', '9', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-199-opt-d', 'RL-RPM-199', 'D', '4', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-200', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'Miguel compra 5 paquetes de 8 galletas cada uno y reparte el total equitativamente entre sus 4 amigos. ¿Cuántas galletas recibe cada amigo?', 'Total de galletas: 5 paquetes × 8 = 40 galletas. Reparto entre 4 amigos: 40 ÷ 4 = 10 galletas por amigo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-200-opt-a', 'RL-RPM-200', 'A', '10', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-200-opt-b', 'RL-RPM-200', 'B', '8', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-200-opt-c', 'RL-RPM-200', 'C', '12', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-200-opt-d', 'RL-RPM-200', 'D', '15', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-201', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'Una escuela necesita comprar lápices. Cada paquete contiene 8 lápices y la escuela compra 12 paquetes. ¿Cuántos lápices tendrá en total?', 'Multiplicación directa de la cantidad de paquetes por unidades por paquete: 12 × 8 = 96 lápices en total.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-201-opt-a', 'RL-RPM-201', 'A', '96', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-201-opt-b', 'RL-RPM-201', 'B', '84', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-201-opt-c', 'RL-RPM-201', 'C', '90', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-201-opt-d', 'RL-RPM-201', 'D', '108', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-202', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'En una feria de ciencias cada puesto vende 12 paquetes de boletos. Si al final del día se vendieron 144 boletos, ¿cuántos puestos participaron en la venta?', 'División de la cantidad total vendida entre la capacidad por puesto: 144 ÷ 12 = 12 puestos participaron en la venta.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-202-opt-a', 'RL-RPM-202', 'A', '12', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-202-opt-b', 'RL-RPM-202', 'B', '10', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-202-opt-c', 'RL-RPM-202', 'C', '14', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-202-opt-d', 'RL-RPM-202', 'D', '16', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-203', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'En una granja hay gallinas y ovejas. En total hay 34 animales y 98 patas. ¿Cuántas ovejas hay en la granja?', 'Ecuaciones: g + o = 34 y 2g + 4o = 98. Dividiendo la segunda entre 2: g + 2o = 49. Restando la primera: (g + 2o) - (g + o) = 49 - 34 → o = 15 ovejas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-203-opt-a', 'RL-RPM-203', 'A', '15', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-203-opt-b', 'RL-RPM-203', 'B', '19', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-203-opt-c', 'RL-RPM-203', 'C', '14', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-203-opt-d', 'RL-RPM-203', 'D', '18', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-204', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'En una escuela se organizarán equipos de fútbol de 5 jugadores cada uno. Si 48 estudiantes desean participar, ¿cuál es el número máximo de equipos completos que se pueden formar?', 'División entera: 48 ÷ 5 = 9 con residuo 3. El cociente entero representa la cantidad máxima de equipos completos que se pueden formar (9 equipos de 5 = 45 alumnos, quedando 3 sin equipo completo).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-204-opt-a', 'RL-RPM-204', 'A', '9', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-204-opt-b', 'RL-RPM-204', 'B', '10', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-204-opt-c', 'RL-RPM-204', 'C', '8', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-204-opt-d', 'RL-RPM-204', 'D', '7', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-205', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'En la feria escolar se venden paquetes de cuadernos; cada paquete contiene 8 cuadernos y cuesta Bs 12. Si la escuela necesita exactamente 56 cuadernos, ¿cuántos paquetes deberá adquirir?', 'División de los cuadernos requeridos entre los que contiene cada paquete: 56 ÷ 8 = 7 paquetes.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-205-opt-a', 'RL-RPM-205', 'A', '7', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-205-opt-b', 'RL-RPM-205', 'B', '6', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-205-opt-c', 'RL-RPM-205', 'C', '8', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-205-opt-d', 'RL-RPM-205', 'D', '9', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-206', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'Un agricultor recolectó 48 tomates y decide repartirlos en 6 cestas, colocando la misma cantidad en cada una. ¿Cuántos tomates colocará en cada cesta?', 'División directa de 48 tomates entre 6 cestas: 48 ÷ 6 = 8 tomates por cesta.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-206-opt-a', 'RL-RPM-206', 'A', '8', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-206-opt-b', 'RL-RPM-206', 'B', '7', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-206-opt-c', 'RL-RPM-206', 'C', '9', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-206-opt-d', 'RL-RPM-206', 'D', '6', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-208', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, '30 estudiantes necesitan 3 cuadernos cada uno. Si los cuadernos se venden en paquetes de 5, ¿cuántos paquetes exactos se deben adquirir?', 'Total de cuadernos: 30 × 3 = 90 cuadernos. Paquetes requeridos: 90 ÷ 5 = 18 paquetes exactos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-208-opt-a', 'RL-RPM-208', 'A', '18', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-208-opt-b', 'RL-RPM-208', 'B', '16', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-208-opt-c', 'RL-RPM-208', 'C', '20', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-208-opt-d', 'RL-RPM-208', 'D', '15', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-209', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'En una excursión escolar se reparten uniformemente 48 botellas de agua entre 8 grupos de estudiantes. ¿Cuántas botellas recibirá cada grupo?', 'Reparto uniforme: 48 ÷ 8 = 6 botellas por grupo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-209-opt-a', 'RL-RPM-209', 'A', '6', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-209-opt-b', 'RL-RPM-209', 'B', '8', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-209-opt-c', 'RL-RPM-209', 'C', '7', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-209-opt-d', 'RL-RPM-209', 'D', '5', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-212', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'Una escuela adquiere 3 paquetes de 12 cuadernos y 4 paquetes de 15 cuadernos. ¿Cuántos cuadernos adquiere en total?', 'Primer lote: 3 × 12 = 36 cuadernos. Segundo lote: 4 × 15 = 60 cuadernos. Total: 36 + 60 = 96 cuadernos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-212-opt-a', 'RL-RPM-212', 'A', '96', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-212-opt-b', 'RL-RPM-212', 'B', '90', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-212-opt-c', 'RL-RPM-212', 'C', '100', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-212-opt-d', 'RL-RPM-212', 'D', '84', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-213', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'Cada puesto tiene 8 manzanas. Si hay 5 puestos y se venden 30 manzanas, ¿cuántas manzanas quedan sin vender?', 'Total disponible: 5 × 8 = 40 manzanas. Restando las vendidas: 40 - 30 = 10 manzanas quedan sin vender.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-213-opt-a', 'RL-RPM-213', 'A', '10', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-213-opt-b', 'RL-RPM-213', 'B', '8', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-213-opt-c', 'RL-RPM-213', 'C', '12', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-213-opt-d', 'RL-RPM-213', 'D', '15', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-214', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'María tiene Bs 15. Cada cuaderno cuesta Bs 2 y cada lápiz Bs 0,5. Si compra 4 cuadernos, ¿cuántos lápices podrá adquirir con el dinero que le queda?', 'Gasto en cuadernos: 4 × 2 = Bs 8. Dinero restante: 15 - 8 = Bs 7. Lápices adquiribles: 7 ÷ 0,5 = 14 lápices.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-214-opt-a', 'RL-RPM-214', 'A', '14', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-214-opt-b', 'RL-RPM-214', 'B', '12', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-214-opt-c', 'RL-RPM-214', 'C', '10', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-214-opt-d', 'RL-RPM-214', 'D', '15', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-215', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'En una escuela cada equipo de fútbol tiene 2 defensas y 3 delanteros. Si se forman 4 equipos completos, ¿cuántos delanteros participan en total?', 'Cada equipo requiere 3 delanteros. Con 4 equipos formados: 3 × 4 = 12 delanteros en total.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-215-opt-a', 'RL-RPM-215', 'A', '12', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-215-opt-b', 'RL-RPM-215', 'B', '8', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-215-opt-c', 'RL-RPM-215', 'C', '10', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-215-opt-d', 'RL-RPM-215', 'D', '15', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-216', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'Una profesora compra tres paquetes idénticos de marcadores con un total de 84 marcadores. ¿Cuántos marcadores contiene cada paquete?', 'División exacta: 84 ÷ 3 = 28 marcadores por paquete.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-216-opt-a', 'RL-RPM-216', 'A', '28', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-216-opt-b', 'RL-RPM-216', 'B', '26', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-216-opt-c', 'RL-RPM-216', 'C', '24', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-216-opt-d', 'RL-RPM-216', 'D', '30', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-223', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, '180 libros se organizan en estanterías con capacidad de 15 libros cada una. ¿Cuántas estanterías completas se necesitan?', 'División exacta: 180 ÷ 15 = 12 estanterías completas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-223-opt-a', 'RL-RPM-223', 'A', '12', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-223-opt-b', 'RL-RPM-223', 'B', '10', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-223-opt-c', 'RL-RPM-223', 'C', '14', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-223-opt-d', 'RL-RPM-223', 'D', '15', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-224', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'Una escuela adquirió 48 cuadernos y decide repartirlos equitativamente entre sus 6 clases. ¿Cuántos cuadernos corresponden a cada clase?', 'División exacta: 48 ÷ 6 = 8 cuadernos por clase.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-224-opt-a', 'RL-RPM-224', 'A', '8', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-224-opt-b', 'RL-RPM-224', 'B', '12', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-224-opt-c', 'RL-RPM-224', 'C', '6', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-224-opt-d', 'RL-RPM-224', 'D', '9', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-225', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'En una clase de 20 estudiantes, la suma total de las calificaciones en el examen fue de 1560 puntos. ¿Cuál es el promedio de notas de la clase?', 'El promedio aritmético se obtiene dividiendo la suma total entre el número de estudiantes: 1560 ÷ 20 = 78 puntos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-225-opt-a', 'RL-RPM-225', 'A', '78', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-225-opt-b', 'RL-RPM-225', 'B', '76', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-225-opt-c', 'RL-RPM-225', 'C', '80', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-225-opt-d', 'RL-RPM-225', 'D', '75', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-234', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'En un aula de 26 estudiantes se organizan equipos de 4 integrantes. ¿Cuál es la conclusión correcta sobre los equipos completos y los que quedan sin equipo?', 'División entera: 26 ÷ 4 = 6 con residuo 2 (6 × 4 = 24 estudiantes agrupados; 26 - 24 = 2 estudiantes sin equipo de 4 integrantes).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-234-opt-a', 'RL-RPM-234', 'A', 'Se forman 6 equipos completos y quedan 2 estudiantes sin equipo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-234-opt-b', 'RL-RPM-234', 'B', 'Se forman 6 equipos completos y queda 1 estudiante', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-234-opt-c', 'RL-RPM-234', 'C', 'Se forman 7 equipos completos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-234-opt-d', 'RL-RPM-234', 'D', 'Se forman 5 equipos completos y sobran 6', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-236', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'En una escuela 30 estudiantes juegan fútbol, 20 baloncesto y 10 ambos. ¿Cuál afirmación es necesariamente verdadera?', 'Por el principio de inclusión-exclusión: |F ∪ B| = |F| + |B| - |F ∩ B| = 30 + 20 - 10 = 40. Por tanto, al menos 40 estudiantes practican fútbol o baloncesto.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-236-opt-a', 'RL-RPM-236', 'A', 'Hay al menos 40 estudiantes que practican fútbol o baloncesto', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-236-opt-b', 'RL-RPM-236', 'B', 'Hay exactamente 50 estudiantes que practican algún deporte', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-236-opt-c', 'RL-RPM-236', 'C', 'Ningún estudiante practica solo un deporte', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-236-opt-d', 'RL-RPM-236', 'D', 'Hay 30 estudiantes que practican baloncesto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-243', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'En una granja hay gallinas y vacas. En total hay 54 animales y 140 patas. ¿Cuántas vacas hay en la granja?', 'Sea x vacas y 54-x gallinas: 4x + 2(54 - x) = 140 → 2x + 108 = 140 → 2x = 32 → x = 16 vacas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-243-opt-a', 'RL-RPM-243', 'A', '16', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-243-opt-b', 'RL-RPM-243', 'B', '38', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-243-opt-c', 'RL-RPM-243', 'C', '18', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-243-opt-d', 'RL-RPM-243', 'D', '20', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-245', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'Un paquete de 3 cuadernos y 2 libros cuesta $56. Si cada libro cuesta el doble que un cuaderno, ¿cuánto cuesta un cuaderno?', 'Sea x el precio de un cuaderno y 2x el de un libro: 3x + 2(2x) = 7x = $56 → x = $8 por cuaderno.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-245-opt-a', 'RL-RPM-245', 'A', '$8', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-245-opt-b', 'RL-RPM-245', 'B', '$16', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-245-opt-c', 'RL-RPM-245', 'C', '$10', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-245-opt-d', 'RL-RPM-245', 'D', '$7', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-247', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, '120 estudiantes se organizan en grupos de entre 8 y 12 miembros. ¿Cuál es el número mínimo de grupos que se pueden formar?', 'Para minimizar el número de grupos se maximiza el tamaño de cada grupo al tope permitido (12 alumnos): 120 ÷ 12 = 10 grupos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-247-opt-a', 'RL-RPM-247', 'A', '10', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-247-opt-b', 'RL-RPM-247', 'B', '12', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-247-opt-c', 'RL-RPM-247', 'C', '15', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-247-opt-d', 'RL-RPM-247', 'D', '8', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-248', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'En una clase de 5 estudiantes, las notas son 70, 85, 90, 75 y 80. El maestro afirma que el promedio es 84. ¿Es coherente este resultado?', 'Suma de calificaciones: 70 + 85 + 90 + 75 + 80 = 400. Dividiendo entre 5 estudiantes da un promedio real de 80. La afirmación de 84 es matemáticamente incoherente.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-248-opt-a', 'RL-RPM-248', 'A', 'No es coherente, porque la suma es 400 y el promedio real es 80', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-248-opt-b', 'RL-RPM-248', 'B', 'Es coherente, porque 400 ÷ 5 = 84', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-248-opt-c', 'RL-RPM-248', 'C', 'Es coherente, redondeando al entero superior', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-248-opt-d', 'RL-RPM-248', 'D', 'No es coherente, porque el promedio real es 85', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-249', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'El stand de física vendió 48 boletos y el de arte 30 boletos (48 = 1,5 × 30). ¿Cuál afirmación describe la relación de boletos vendidos?', 'Diferencia directa: 48 (física) - 30 (arte) = 18 boletos menos vendidos por el stand de arte.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-249-opt-a', 'RL-RPM-249', 'A', 'El stand de arte vendió 18 boletos menos que el de física', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-249-opt-b', 'RL-RPM-249', 'B', 'El stand de arte vendió el doble que el de física', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-249-opt-c', 'RL-RPM-249', 'C', 'Ambos stands vendieron la misma cantidad', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-249-opt-d', 'RL-RPM-249', 'D', 'El stand de física vendió 12 boletos más', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-250', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'La válvula A llena un tanque en 6 horas y la válvula B en 9 horas. Si ambas se abren simultáneamente, ¿cuánto tiempo tardarán en llenarlo?', 'Tasa combinada: 1/6 + 1/9 = 3/18 + 2/18 = 5/18 tanque/hora. Tiempo requerido: 18/5 = 3,6 horas. 0,6 horas × 60 = 36 minutos. Total: 3 horas y 36 minutos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-250-opt-a', 'RL-RPM-250', 'A', '3 horas y 36 minutos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-250-opt-b', 'RL-RPM-250', 'B', '3 horas y 45 minutos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-250-opt-c', 'RL-RPM-250', 'C', '7 horas y 30 minutos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-250-opt-d', 'RL-RPM-250', 'D', '4 horas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-253', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'En una granja hay 48 animales entre gallinas y conejos, sumando 140 patas en total. ¿Cuántos conejos hay en la granja?', 'Ecuaciones: c + r = 48 (1); 2c + 4r = 140 → c + 2r = 70 (2). Restando (2) - (1): r = 70 - 48 = 22 conejos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-253-opt-a', 'RL-RPM-253', 'A', '22', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-253-opt-b', 'RL-RPM-253', 'B', '26', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-253-opt-c', 'RL-RPM-253', 'C', '24', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-253-opt-d', 'RL-RPM-253', 'D', '20', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-254', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'Paquetes de 12 lápices cuestan Bs 15 cada uno. 5 maestros desean tener al menos 48 lápices cada uno. ¿Cuál es el gasto total mínimo?', 'Cada maestro requiere 48 ÷ 12 = 4 paquetes. Para 5 maestros se necesitan 5 × 4 = 20 paquetes. Costo total: 20 × Bs 15 = Bs 300.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-254-opt-a', 'RL-RPM-254', 'A', 'Bs 300', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-254-opt-b', 'RL-RPM-254', 'B', 'Bs 240', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-254-opt-c', 'RL-RPM-254', 'C', 'Bs 350', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-254-opt-d', 'RL-RPM-254', 'D', 'Bs 270', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-255', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'Un estudiante comprará cerca para un jardín rectangular de 8 metros de largo y 5 metros de ancho. ¿Cuál es la longitud total de cerca requerida?', 'Perímetro de un rectángulo: P = 2 × (largo + ancho) = 2 × (8 + 5) = 2 × 13 = 26 metros de cerca.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-255-opt-a', 'RL-RPM-255', 'A', '26 metros', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-255-opt-b', 'RL-RPM-255', 'B', '40 metros', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-255-opt-c', 'RL-RPM-255', 'C', '13 metros', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-255-opt-d', 'RL-RPM-255', 'D', '24 metros', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-256', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, '18 estudiantes aprueban Matemática, 15 Ciencias Naturales y 5 ambas. ¿Cuántos estudiantes aprueban al menos una de las dos?', 'Principio de inclusión-exclusión: 18 + 15 - 5 = 28 estudiantes aprueban al menos una materia.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-256-opt-a', 'RL-RPM-256', 'A', '28', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-256-opt-b', 'RL-RPM-256', 'B', '33', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-256-opt-c', 'RL-RPM-256', 'C', '25', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-256-opt-d', 'RL-RPM-256', 'D', '30', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-265', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'Se dispone de 48 metros de cerco para un jardín rectangular. ¿Cuál es el área máxima posible que se puede encerrar?', 'Para un perímetro fijo, el área máxima de un rectángulo se obtiene cuando es un cuadrado. Con P = 48 m, cada lado mide 48 ÷ 4 = 12 m. El área máxima es 12 × 12 = 144 m².', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-265-opt-a', 'RL-RPM-265', 'A', '144 m² (configuración cuadrada de 12 m × 12 m)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-265-opt-b', 'RL-RPM-265', 'B', '128 m² (8 m × 16 m)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-265-opt-c', 'RL-RPM-265', 'C', '140 m² (10 m × 14 m)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-265-opt-d', 'RL-RPM-265', 'D', '108 m² (6 m × 18 m)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-266', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'Grupos de 5 estudiantes recogen agua: cada estudiante recoge 12 L/h. Si se necesitan al menos 360 L en 3 horas, ¿cuántos grupos se requieren como mínimo?', 'Cada estudiante recoge en 3 h: 12 × 3 = 36 L. Un grupo de 5 estudiantes recoge: 5 × 36 = 180 L. Para obtener 360 L se necesitan: 360 ÷ 180 = 2 grupos como mínimo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-266-opt-a', 'RL-RPM-266', 'A', '2 grupos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-266-opt-b', 'RL-RPM-266', 'B', '3 grupos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-266-opt-c', 'RL-RPM-266', 'C', '4 grupos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-266-opt-d', 'RL-RPM-266', 'D', '1 grupo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-280', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'En una clase de 30 estudiantes: 5 sacaron 90 pts, 10 sacaron 70 pts, 8 sacaron 50 pts y el resto (7 alumnos) sacó 30 pts. ¿Cuál es la suma total de puntos?', 'Cálculo: (5 × 90) + (10 × 70) + (8 × 50) + (7 × 30) = 450 + 700 + 400 + 210 = 1 760 puntos en total.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-280-opt-a', 'RL-RPM-280', 'A', '1 760 puntos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-280-opt-b', 'RL-RPM-280', 'B', '1 800 puntos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-280-opt-c', 'RL-RPM-280', 'C', '1 650 puntos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-280-opt-d', 'RL-RPM-280', 'D', '1 720 puntos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-281', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'El maestro suma las notas de 5 alumnos: 78, 85, 92, 67 y 88, anunciando que la suma es 415 y el promedio 84. ¿Cuál afirmación es correcta?', 'Suma real: 78 + 85 + 92 + 67 + 88 = 410. Promedio real: 410 ÷ 5 = 82. Por lo tanto, el anuncio del maestro contiene errores de cálculo tanto en la suma como en el promedio.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-281-opt-a', 'RL-RPM-281', 'A', 'Los cálculos son incoherentes: la suma real es 410 y el promedio es 82', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-281-opt-b', 'RL-RPM-281', 'B', 'Los cálculos del maestro son totalmente correctos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-281-opt-c', 'RL-RPM-281', 'C', 'La suma es 415 pero el promedio es 83', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-281-opt-d', 'RL-RPM-281', 'D', 'El promedio real es 80', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-285', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, '120 cuadernos se distribuyen en partes iguales entre 8 clases. ¿Cuántos cuadernos recibe cada clase?', 'División exacta: 120 ÷ 8 = 15 cuadernos por clase.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-285-opt-a', 'RL-RPM-285', 'A', '15', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-285-opt-b', 'RL-RPM-285', 'B', '14', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-285-opt-c', 'RL-RPM-285', 'C', '12', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-285-opt-d', 'RL-RPM-285', 'D', '16', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-286', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'Fábrica produce 1 200 piezas (X, Y, Z). X toma 2 h, Y toma 3 h, Z toma 5 h. Total de horas: 4 500 h. Y representa el 25% de la producción. ¿Cuántas unidades de Z se fabricaron?', 'Y = 25% de 1200 = 300 unidades. Entonces x + z = 900 → x = 900 - z. En horas: 2(900 - z) + 3(300) + 5z = 4500 → 1800 - 2z + 900 + 5z = 4500 → 2700 + 3z = 4500 → 3z = 1800 → z = 600 unidades.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-286-opt-a', 'RL-RPM-286', 'A', '600 unidades', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-286-opt-b', 'RL-RPM-286', 'B', '300 unidades', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-286-opt-c', 'RL-RPM-286', 'C', '500 unidades', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-286-opt-d', 'RL-RPM-286', 'D', '450 unidades', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-288', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'Cada maestro lleva 3 cuadernos y cada alumno 1. En total se entregaron 200 cuadernos entre 150 participantes. ¿Cuántos maestros participaron?', 'Ecuaciones: 1) 3D + E = 200; 2) D + E = 150 → E = 150 - D. Sustituyendo: 3D + 150 - D = 200 → 2D = 50 → D = 25 maestros.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-288-opt-a', 'RL-RPM-288', 'A', '25 maestros', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-288-opt-b', 'RL-RPM-288', 'B', '50 maestros', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-288-opt-c', 'RL-RPM-288', 'C', '30 maestros', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-288-opt-d', 'RL-RPM-288', 'D', '20 maestros', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-289', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'Tres jornadas duran 4 horas, 5 horas y 3 horas respectivamente. ¿Cuál es el total de tiempo en minutos?', 'Horas totales: 4 + 5 + 3 = 12 horas. Convirtiendo a minutos: 12 × 60 = 720 minutos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-289-opt-a', 'RL-RPM-289', 'A', '720 minutos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-289-opt-b', 'RL-RPM-289', 'B', '680 minutos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-289-opt-c', 'RL-RPM-289', 'C', '750 minutos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-289-opt-d', 'RL-RPM-289', 'D', '600 minutos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-290', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'Pared de 7,30 m × 2,40 m. Cada bloque visible mide 20 cm × 10 cm ($2,40 c/u) y viene en paquetes de 50. Descuento del 10% si se compran ≥ 4 paquetes. ¿Cuál es el costo total con descuento?', 'Área pared: 7,30 × 2,40 = 17,52 m². Área bloque: 0,20 × 0,10 = 0,02 m². Bloques necesarios: 17,52 ÷ 0,02 = 876 bloques. En paquetes de 50: se requieren 18 paquetes (900 bloques). Costo de lista: 900 × $2,40 = $2 160. Descuento 10%: $216. Costo final: $2 160 - $216 = $1 944.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-290-opt-a', 'RL-RPM-290', 'A', '1 944 dólares', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-290-opt-b', 'RL-RPM-290', 'B', '2 160 dólares', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-290-opt-c', 'RL-RPM-290', 'C', '1 850 dólares', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-290-opt-d', 'RL-RPM-290', 'D', '2 052 dólares', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-291', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, '50 proveedores en 3 grupos (X, Y, Z). X es el 40% del total. Y es 10 menor que Z, y Z tiene el doble de miembros que Y. ¿Cuántos proveedores tiene Y?', 'X = 40% de 50 = 20. Restan 30 para Y + Z. Condiciones: Z = 2Y y Y = Z - 10 → Y = 2Y - 10 → Y = 10 proveedores (y Z = 20, sumando 10+20=30).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-291-opt-a', 'RL-RPM-291', 'A', '10', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-291-opt-b', 'RL-RPM-291', 'B', '20', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-291-opt-c', 'RL-RPM-291', 'C', '15', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-291-opt-d', 'RL-RPM-291', 'D', '5', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-293', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, 'La suma de dos números es 25 y su producto es 144. ¿Cuáles son los números?', 'Comprobación directa: 9 + 16 = 25 y 9 × 16 = 144. Es la única pareja que satisface simultáneamente ambas condiciones.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-293-opt-a', 'RL-RPM-293', 'A', '9 y 16', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-293-opt-b', 'RL-RPM-293', 'B', '10 y 15', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-293-opt-c', 'RL-RPM-293', 'C', '8 y 18', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-293-opt-d', 'RL-RPM-293', 'D', '12 y 12', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-298', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, '1) Todos los del concurso de matemática van a robótica. 2) Ningún estudiante de fútbol participa en matemática. 3) María está en el equipo de fútbol. ¿Qué se deduce lógicamente?', 'De la premisa 2, los conjuntos de fútbol y matemática son disjuntos (F ∩ M = ∅). Dado que María pertenece a fútbol, necesariamente no puede participar en el concurso de matemática.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-298-opt-a', 'RL-RPM-298', 'A', 'María no participa en el concurso de matemática', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-298-opt-b', 'RL-RPM-298', 'B', 'María participa en el club de robótica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-298-opt-c', 'RL-RPM-298', 'C', 'María no asiste al club de robótica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-298-opt-d', 'RL-RPM-298', 'D', 'Todos los de fútbol van a robótica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('RL-RPM-299', 'mat', 'tema-esfm-mat-12', 'esfm-bolivia', 3, 90, '6 estudiantes ordenan un archivo en 8 horas a ritmo constante. Si el número de estudiantes aumenta a 12, ¿cuántas horas necesitarán?', 'Es una proporcionalidad inversa: estudiantes × horas = constante = 6 × 8 = 48 horas-estudiante. Con 12 estudiantes: 48 ÷ 12 = 4 horas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-299-opt-a', 'RL-RPM-299', 'A', '4 horas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-299-opt-b', 'RL-RPM-299', 'B', '16 horas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-299-opt-c', 'RL-RPM-299', 'C', '6 horas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('RL-RPM-299-opt-d', 'RL-RPM-299', 'D', '2 horas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-LOG-001', 'mat', 'tema-esfm-mat-11', 'esfm-simon-bolivar', 4, 90, 'En una Escuela Superior de Formación de Maestros, el 60% de los postulantes son mujeres y el 40% son varones. Si el 30% de las mujeres y el 20% de los varones postulan a Educación Primaria, ¿qué porcentaje del total de postulantes aspira a Educación Primaria?', 'Sumar directamente 30% + 20% = 50%, olvidando que son porcentajes calculados sobre subgrupos de distinto tamaño.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LOG-001-opt-a', 'ESFM-LOG-001', 'A', '26%', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LOG-001-opt-b', 'ESFM-LOG-001', 'B', '50%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LOG-001-opt-c', 'ESFM-LOG-001', 'C', '24%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LOG-001-opt-d', 'ESFM-LOG-001', 'D', '30%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-LOG-002', 'mat', 'tema-esfm-mat-11', 'esfm-simon-bolivar', 4, 90, 'Cinco profesores (Carlos, Daniel, Elena, Fernando y Gloria) se sientan en una fila de cinco sillas. Se sabe que: Elena está en el extremo izquierdo; Daniel está adyacente a Carlos y a Gloria; Fernando está en el extremo derecho. ¿Quién ocupa la silla del centro?', 'Intentar resolverlo sin dibujar el esquema lineal de las 5 posiciones en una hoja.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LOG-002-opt-a', 'ESFM-LOG-002', 'A', 'Daniel', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LOG-002-opt-b', 'ESFM-LOG-002', 'B', 'Carlos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LOG-002-opt-c', 'ESFM-LOG-002', 'C', 'Gloria', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LOG-002-opt-d', 'ESFM-LOG-002', 'D', 'Elena', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-LOG-003', 'mat', 'tema-esfm-mat-11', 'esfm-simon-bolivar', 4, 90, 'Determine el número que continúa lógicamente la serie numérica: 3, 7, 15, 31, 63, ...', 'Sumar un número fijo como si fuera una progresión aritmética simple.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LOG-003-opt-a', 'ESFM-LOG-003', 'A', '127', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LOG-003-opt-b', 'ESFM-LOG-003', 'B', '126', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LOG-003-opt-c', 'ESFM-LOG-003', 'C', '120', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LOG-003-opt-d', 'ESFM-LOG-003', 'D', '95', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-02', 'mat', 'tema-esfm-mat-7', 'esfm-simon-bolivar', 3, 90, 'En una competencia: Lucía llegó antes que Marcos. Marcos llegó antes que Rosa. Valeria llegó antes que Lucía. ¿Quién llegó en último lugar?', 'El orden de llegada de primero a último es Valeria ➔ Lucía ➔ Marcos ➔ Rosa. La última es Rosa.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-02-opt-a', 'ESFM-MISION-02', 'A', 'Valeria', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-02-opt-b', 'ESFM-MISION-02', 'B', 'Lucía', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-02-opt-c', 'ESFM-MISION-02', 'C', 'Marcos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-02-opt-d', 'ESFM-MISION-02', 'D', 'Rosa', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-05', 'mat', 'tema-esfm-mat-8', 'esfm-simon-bolivar', 3, 90, 'Premisa 1: Ningún ave marina tiene branquias. Premisa 2: El pelícano es un ave marina. ¿Cuál afirmación es necesariamente verdadera?', 'Por deducción directa: al ser un ave marina y ninguna tener branquias, el pelícano no tiene branquias.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-05-opt-a', 'ESFM-MISION-05', 'A', 'El pelícano no tiene branquias.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-05-opt-b', 'ESFM-MISION-05', 'B', 'El pelícano puede respirar bajo el agua en verano.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-05-opt-c', 'ESFM-MISION-05', 'C', 'Todas las aves marinas vuelan de noche.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-05-opt-d', 'ESFM-MISION-05', 'D', 'Algunos pelícanos tienen branquias pequeñas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-08', 'mat', 'tema-esfm-mat-9', 'esfm-simon-bolivar', 3, 90, 'Microscopio : Biólogo como...', 'El telescopio es el instrumento óptico característico del astrónomo, idéntico a microscopio para biólogo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-08-opt-a', 'ESFM-MISION-08', 'A', 'Telescopio : Astrónomo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-08-opt-b', 'ESFM-MISION-08', 'B', 'Hospital : Médico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-08-opt-c', 'ESFM-MISION-08', 'C', 'Pintura : Museo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-08-opt-d', 'ESFM-MISION-08', 'D', 'Auto : Conductor', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-11', 'mat', 'tema-esfm-mat-2', 'esfm-simon-bolivar', 3, 90, '¿Qué número continúa la secuencia: 2, 5, 10, 17, 26, ...?', 'Las diferencias son números impares (+3, +5, +7, +9, +11). Sumamos 26 + 11 = 37.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-11-opt-a', 'ESFM-MISION-11', 'A', '35', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-11-opt-b', 'ESFM-MISION-11', 'B', '37', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-11-opt-c', 'ESFM-MISION-11', 'C', '39', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-11-opt-d', 'ESFM-MISION-11', 'D', '41', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-13', 'mat', 'tema-esfm-mat-3', 'esfm-simon-bolivar', 3, 90, 'En un aula de 40 alumnos: 25 practican fútbol y 20 practican voleibol. Si 10 practican ambos deportes, ¿cuántos alumnos practican al menos uno de los dos deportes?', '25 (fútbol) + 20 (voleibol) - 10 (ambos) = 35 alumnos en total.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-13-opt-a', 'ESFM-MISION-13', 'A', '45', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-13-opt-b', 'ESFM-MISION-13', 'B', '35', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-13-opt-c', 'ESFM-MISION-13', 'C', '30', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-13-opt-d', 'ESFM-MISION-13', 'D', '25', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-16', 'mat', 'tema-esfm-mat-4', 'esfm-simon-bolivar', 3, 90, 'Si 6 pintores tardan 8 días en pintar una unidad educativa, ¿cuántos días tardarán 12 pintores trabajando al mismo ritmo?', 'Proporción inversa: duplicar los pintores (de 6 a 12) reduce el tiempo a la mitad (de 8 a 4 días).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-16-opt-a', 'ESFM-MISION-16', 'A', '16 días', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-16-opt-b', 'ESFM-MISION-16', 'B', '12 días', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-16-opt-c', 'ESFM-MISION-16', 'C', '4 días', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-16-opt-d', 'ESFM-MISION-16', 'D', '2 días', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-26', 'mat', 'tema-esfm-mat-5', 'esfm-simon-bolivar', 3, 90, 'Regla: "Si una persona tiene fiebre, el termómetro marca más de 38 °C". Constatación: "El termómetro de Carlos marca 36,5 °C (no marca más de 38 °C)". ¿Qué se deduce necesariamente?', 'Por negación del consecuente (Modus Tollens): al no superar los 38 °C, se deduce que Carlos no tiene fiebre.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-26-opt-a', 'ESFM-MISION-26', 'A', 'Carlos tiene fiebre muy alta.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-26-opt-b', 'ESFM-MISION-26', 'B', 'Carlos no tiene fiebre.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-26-opt-c', 'ESFM-MISION-26', 'C', 'Carlos está en el hospital.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-26-opt-d', 'ESFM-MISION-26', 'D', 'El termómetro está roto.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-28', 'mat', 'tema-esfm-mat-6', 'esfm-simon-bolivar', 3, 90, 'Premisa 1: La reunión comunal se realizará en la plaza o en la sede sindical. Premisa 2: Las intensas lluvias imposibilitaron usar la plaza al aire libre. ¿Qué afirmación es necesariamente verdadera?', 'Por descarte de la disyunción: al no poder usarse la plaza, se concluye necesariamente que se realizará en la sede sindical.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-28-opt-a', 'ESFM-MISION-28', 'A', 'La reunión se suspende por 5 años.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-28-opt-b', 'ESFM-MISION-28', 'B', 'La reunión comunal se realizará en la sede sindical.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-28-opt-c', 'ESFM-MISION-28', 'C', 'Nadie asistirá a la reunión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-28-opt-d', 'ESFM-MISION-28', 'D', 'La reunión se hará en otra ciudad.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;

COMMIT;
