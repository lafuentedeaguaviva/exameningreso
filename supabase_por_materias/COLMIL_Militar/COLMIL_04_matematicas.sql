-- ============================================================================
-- SELAH SUPABASE: MATEMÁTICAS Y ÁLGEBRA (COLMIL)
-- Código de Materia: 'mat' | Total Reactivos: 12
-- ============================================================================

BEGIN;

-- 1. SUBTEMAS DE MATEMÁTICAS Y ÁLGEBRA (COLMIL)
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-mat-1', 'mat', 'Geometr A Anal Tica  C Nicas', 'T1', 1)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-mat-2', 'mat', 'Geometr A Anal Tica  La Circunferencia', 'T2', 2)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-mat-3', 'mat', 'Geometr A Anal Tica  La L Nea Recta', 'T3', 3)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-mat-4', 'mat', 'Lgebra  Binomio De Newton Y Cocientes ', 'T4', 4)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-mat-5', 'mat', 'Lgebra  Ecuaciones De Segundo Grado', 'T5', 5)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-mat-6', 'mat', 'Lgebra  Factorizaci N', 'T6', 6)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-mat-7', 'mat', 'Lgebra  Fracciones Algebraicas', 'T7', 7)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-mat-8', 'mat', 'Lgebra  Logaritmos Y Exponentes', 'T8', 8)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-mat-9', 'mat', 'Lgebra  Sistemas De Ecuaciones Lineale', 'T9', 9)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-mat-10', 'mat', 'Trigonometr A  Identidades Fundamental', 'T10', 10)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-mat-11', 'mat', 'Trigonometr A  Ley De Senos Y Cosenos', 'T11', 11)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-mat-12', 'mat', 'Trigonometr A  Tri Ngulos Rect Ngulos', 'T12', 12)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;

-- 2. PREGUNTAS Y OPCIONES (12 reactivos)
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-MAT-001', 'mat', 'tema-colmil-mat-1', 'colmil-bolivia', 3, 90, 'La ecuación general cuadrática de segundo grado: 4x² + 9y² - 8x + 54y - 52 = 0 corresponde a la gráfica de: (Ejemplo Oficial Guía Pág. 68)', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-001-opt-a', 'MIL-MAT-001', 'A', 'Una Elipse', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-001-opt-b', 'MIL-MAT-001', 'B', 'Una Circunferencia', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-001-opt-c', 'MIL-MAT-001', 'C', 'Una Hipérbola', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-001-opt-d', 'MIL-MAT-001', 'D', 'Una Parábola', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-MAT-002', 'mat', 'tema-colmil-mat-4', 'colmil-bolivia', 3, 90, 'En el desarrollo del binomio de Newton (x + 2)⁴, ¿cuál es el coeficiente numérico del término que contiene a x²?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-002-opt-a', 'MIL-MAT-002', 'A', '24', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-002-opt-b', 'MIL-MAT-002', 'B', '6', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-002-opt-c', 'MIL-MAT-002', 'C', '12', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-002-opt-d', 'MIL-MAT-002', 'D', '16', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-MAT-003', 'mat', 'tema-colmil-mat-6', 'colmil-bolivia', 3, 90, 'Al factorizar completamente la expresión algebraica 8x³ - 27y³ por el método de diferencia de cubos, se obtiene:', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-003-opt-a', 'MIL-MAT-003', 'A', '(2x - 3y)(4x² + 6xy + 9y²)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-003-opt-b', 'MIL-MAT-003', 'B', '(2x - 3y)(4x² - 6xy + 9y²)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-003-opt-c', 'MIL-MAT-003', 'C', '(2x + 3y)(4x² - 6xy + 9y²)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-003-opt-d', 'MIL-MAT-003', 'D', '(2x - 3y)³', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-MAT-004', 'mat', 'tema-colmil-mat-7', 'colmil-bolivia', 3, 90, 'Al simplificar la fracción algebraica (x² - 9) / (x² + 2x - 15) para x ≠ 3 y x ≠ -5, la forma irreductible es:', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-004-opt-a', 'MIL-MAT-004', 'A', '(x + 3) / (x + 5)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-004-opt-b', 'MIL-MAT-004', 'B', '(x - 3) / (x + 5)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-004-opt-c', 'MIL-MAT-004', 'C', '(x + 3) / (x - 5)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-004-opt-d', 'MIL-MAT-004', 'D', '3 / 5', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-MAT-005', 'mat', 'tema-colmil-mat-5', 'colmil-bolivia', 3, 90, '¿Cuáles son las raíces de la ecuación cuadrática 2x² - 7x + 3 = 0?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-005-opt-a', 'MIL-MAT-005', 'A', 'x₁ = 3,  x₂ = 1/2', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-005-opt-b', 'MIL-MAT-005', 'B', 'x₁ = -3, x₂ = -1/2', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-005-opt-c', 'MIL-MAT-005', 'C', 'x₁ = 7,  x₂ = 3', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-005-opt-d', 'MIL-MAT-005', 'D', 'x₁ = 2,  x₂ = 3/2', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-MAT-006', 'mat', 'tema-colmil-mat-9', 'colmil-bolivia', 3, 90, 'Al resolver el sistema lineal de dos ecuaciones con dos incógnitas: { 3x + 2y = 19 ; 2x - y = 8 }, el valor del producto (x · y) es:', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-006-opt-a', 'MIL-MAT-006', 'A', '10', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-006-opt-b', 'MIL-MAT-006', 'B', '15', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-006-opt-c', 'MIL-MAT-006', 'C', '8', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-006-opt-d', 'MIL-MAT-006', 'D', '12', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-MAT-007', 'mat', 'tema-colmil-mat-8', 'colmil-bolivia', 3, 90, 'Si log₂(x - 1) + log₂(x + 1) = 3, ¿cuál es el valor real positivo de x?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-007-opt-a', 'MIL-MAT-007', 'A', 'x = 3', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-007-opt-b', 'MIL-MAT-007', 'B', 'x = 9', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-007-opt-c', 'MIL-MAT-007', 'C', 'x = 4', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-007-opt-d', 'MIL-MAT-007', 'D', 'x = √7', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-MAT-008', 'mat', 'tema-colmil-mat-12', 'colmil-bolivia', 3, 90, 'Desde un puesto de observación militar en tierra se divisa la cima de una torre de comunicaciones con un ángulo de elevación de 30°. Si la distancia horizontal desde el observador a la base de la torre es de 60√3 metros, ¿cuál es la altura de la torre?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-008-opt-a', 'MIL-MAT-008', 'A', '60 metros', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-008-opt-b', 'MIL-MAT-008', 'B', '30 metros', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-008-opt-c', 'MIL-MAT-008', 'C', '120 metros', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-008-opt-d', 'MIL-MAT-008', 'D', '60√3 metros', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-MAT-009', 'mat', 'tema-colmil-mat-10', 'colmil-bolivia', 3, 90, 'Al simplificar la identidad trigonométrica fundamental (1 - sen²(x)) · (1 + tan²(x)), para cos(x) ≠ 0, el resultado es:', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-009-opt-a', 'MIL-MAT-009', 'A', '1', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-009-opt-b', 'MIL-MAT-009', 'B', 'cos²(x)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-009-opt-c', 'MIL-MAT-009', 'C', 'tan²(x)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-009-opt-d', 'MIL-MAT-009', 'D', 'sec²(x)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-MAT-010', 'mat', 'tema-colmil-mat-11', 'colmil-bolivia', 3, 90, 'En un triángulo oblicuángulo con lados a = 5 cm, b = 8 cm y el ángulo comprendido entre ellos C = 60°, ¿cuál es la longitud del tercer lado c calculada por la Ley de Cosenos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-010-opt-a', 'MIL-MAT-010', 'A', '7 cm', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-010-opt-b', 'MIL-MAT-010', 'B', '9 cm', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-010-opt-c', 'MIL-MAT-010', 'C', '√39 cm', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-010-opt-d', 'MIL-MAT-010', 'D', '6 cm', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-MAT-011', 'mat', 'tema-colmil-mat-3', 'colmil-bolivia', 3, 90, '¿Cuál es la ecuación general de la recta (Ax + By + C = 0) que pasa por el punto P(2, -3) y tiene una pendiente m = 4?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-011-opt-a', 'MIL-MAT-011', 'A', '4x - y - 11 = 0', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-011-opt-b', 'MIL-MAT-011', 'B', '4x + y - 5 = 0', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-011-opt-c', 'MIL-MAT-011', 'C', '4x - y + 11 = 0', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-011-opt-d', 'MIL-MAT-011', 'D', 'x - 4y - 14 = 0', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-MAT-012', 'mat', 'tema-colmil-mat-2', 'colmil-bolivia', 3, 90, 'La ecuación canónica de la circunferencia con centro en C(-2, 5) y radio r = 3 unidades es:', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-012-opt-a', 'MIL-MAT-012', 'A', '(x + 2)² + (y - 5)² = 9', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-012-opt-b', 'MIL-MAT-012', 'B', '(x - 2)² + (y + 5)² = 9', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-012-opt-c', 'MIL-MAT-012', 'C', '(x + 2)² + (y - 5)² = 3', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-MAT-012-opt-d', 'MIL-MAT-012', 'D', 'x² + y² = 9', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;

COMMIT;
