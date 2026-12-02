-- ============================================================================
-- SELAH SUPABASE: LENGUAJE Y LITERATURA (COLMIL)
-- Código de Materia: 'leng' | Total Reactivos: 310
-- ============================================================================

BEGIN;

-- 1. SUBTEMAS DE LENGUAJE Y LITERATURA (COLMIL)
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-leng-1', 'leng', 'Categor As Gramaticales', 'T1', 1)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-leng-2', 'leng', 'Comunicaci N Y Teor A Del Lenguaje', 'T2', 2)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-leng-3', 'leng', 'El Boom Literario Latinoamericano', 'T3', 3)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-leng-4', 'leng', 'Fon Tica  Acentuaci N Y Ortograf A', 'T4', 4)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-leng-5', 'leng', 'Las 15 Novelas Fundamentales De Bolivi', 'T5', 5)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-leng-6', 'leng', 'Lengua Y Gram Tica General', 'T6', 6)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-leng-7', 'leng', 'Literatura De La Revoluci N De 1952', 'T7', 7)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-leng-8', 'leng', 'Morfolog A Y Formaci N De Palabras', 'T8', 8)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-leng-9', 'leng', 'Morfosintaxis Y Verboides', 'T9', 9)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-leng-10', 'leng', 'Narrativa De La Guerra Del Chaco', 'T10', 10)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-leng-11', 'leng', 'Ortograf A Y Acentuaci N Rae', 'T11', 11)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-leng-12', 'leng', 'Sem Ntica Y Vicios De Dicci N', 'T12', 12)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-leng-13', 'leng', 'Signos De Puntuaci N', 'T13', 13)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-leng-14', 'leng', 'Sintaxis Y Estructura Oracional', 'T14', 14)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-leng-15', 'leng', 'Sintaxis Y Oraciones Compuestas', 'T15', 15)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-leng-16', 'leng', 'Vicios Del Lenguaje  Que Smo Y Deque S', 'T16', 16)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;

-- 2. PREGUNTAS Y OPCIONES (310 reactivos)
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-001', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Qué es el elemento que interfiere con el proceso comunicativo obstaculizando la viabilidad del canal que se utiliza en el dialogo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-001-opt-a', 'COLMIL-LEN-001', 'A', 'Fonética', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-001-opt-b', 'COLMIL-LEN-001', 'B', 'El verbo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-001-opt-c', 'COLMIL-LEN-001', 'C', 'Como interferencias.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-001-opt-d', 'COLMIL-LEN-001', 'D', 'Es el ruido.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-002', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál es el elemento de la comunicación referido a las situaciones extralingüísticas que nos ayudan a precisar el significado de un término o de la totalidad de un mensaje y suelen relacionarse con el ambiente que rodea al dialogo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-002-opt-a', 'COLMIL-LEN-002', 'A', 'Es el contexto', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-002-opt-b', 'COLMIL-LEN-002', 'B', 'Por Ferdinand Saussure', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-002-opt-c', 'COLMIL-LEN-002', 'C', 'La comunicación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-002-opt-d', 'COLMIL-LEN-002', 'D', 'Como interferencias.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-003', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Qué busca la función apelativa?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-003-opt-a', 'COLMIL-LEN-003', 'A', 'Es cualquier problema fisiológico, que sea en el cuerpo del receptor o emisor, que interfiera con la comunicación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-003-opt-b', 'COLMIL-LEN-003', 'B', 'Es el medio por el cual se envía el mensaje.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-003-opt-c', 'COLMIL-LEN-003', 'C', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-003-opt-d', 'COLMIL-LEN-003', 'D', 'Convencer o persuadir al receptor para que actúe de una manera determinada.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-004', 'leng', 'tema-colmil-leng-12', 'colmil-bolivia', 3, 90, '¿Cuál es la disciplina que se ocupa del estudio del significado de los signos lingüísticos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-004-opt-a', 'COLMIL-LEN-004', 'A', 'Los verbos transitivos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-004-opt-b', 'COLMIL-LEN-004', 'B', 'Diptongo Creciente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-004-opt-c', 'COLMIL-LEN-004', 'C', 'La sílaba que lleva la mayor entonación de voz.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-004-opt-d', 'COLMIL-LEN-004', 'D', 'La semántica.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-005', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Cuál es la ciencia que describe y clasifica a las palabras recurriendo al monema?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-005-opt-a', 'COLMIL-LEN-005', 'A', 'La Morfología.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-005-opt-b', 'COLMIL-LEN-005', 'B', 'Despectivos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-005-opt-c', 'COLMIL-LEN-005', 'C', 'Flexiones', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-005-opt-d', 'COLMIL-LEN-005', 'D', 'Morfema flexivo-Desinencias', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-006', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Para qué sirven los signos de puntuación?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-006-opt-a', 'COLMIL-LEN-006', 'A', 'Esdrújulas y sobreesdrújulas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-006-opt-b', 'COLMIL-LEN-006', 'B', 'Monosílaba, bisílaba, trisílaba y polisílaba.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-006-opt-c', 'COLMIL-LEN-006', 'C', 'Son dos vocales juntas pronunciadas en una misma silaba.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-006-opt-d', 'COLMIL-LEN-006', 'D', 'Para una correcta expresión y comprensión de los mensajes escritos.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-007', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se llama el conjunto de tres vocales que se pronuncian en una misma sílaba?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-007-opt-a', 'COLMIL-LEN-007', 'A', 'Diéresis', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-007-opt-b', 'COLMIL-LEN-007', 'B', 'Triptongo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-007-opt-c', 'COLMIL-LEN-007', 'C', 'Los dos puntos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-007-opt-d', 'COLMIL-LEN-007', 'D', 'Esdrújulas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-008', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se llama el conjunto de dos vocales que se pronuncian en una misma sílaba?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-008-opt-a', 'COLMIL-LEN-008', 'A', 'Sobresdrújulas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-008-opt-b', 'COLMIL-LEN-008', 'B', 'Hiato o Adiptongo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-008-opt-c', 'COLMIL-LEN-008', 'C', 'Diptongo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-008-opt-d', 'COLMIL-LEN-008', 'D', 'La coma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-009', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Cómo se llama la acción de descomponer y derivar al mismo tiempo una misma palabra?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-009-opt-a', 'COLMIL-LEN-009', 'A', 'Porque el lexema no sufre ninguna modificación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-009-opt-b', 'COLMIL-LEN-009', 'B', 'Porque el lexema sufre una modificación total o parcial', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-009-opt-c', 'COLMIL-LEN-009', 'C', 'Afijo que se añade al final de una palabra para formar una palabra derivada.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-009-opt-d', 'COLMIL-LEN-009', 'D', 'Parasíntesis, dando lugar a las palabras parasintéticas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-010', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cómo se llama la acción de imitar los sonidos de la naturaleza o los gritos de los animales?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-010-opt-a', 'COLMIL-LEN-010', 'A', 'Onomatopeya', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-010-opt-b', 'COLMIL-LEN-010', 'B', 'Modo Imperativo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-010-opt-c', 'COLMIL-LEN-010', 'C', 'Por dos o más proposiciones.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-010-opt-d', 'COLMIL-LEN-010', 'D', 'Significado claro y directo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-011', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Cuál es el proceso que consiste en formar palabras compuestas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-011-opt-a', 'COLMIL-LEN-011', 'A', 'Composición.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-011-opt-b', 'COLMIL-LEN-011', 'B', 'Flexiones', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-011-opt-c', 'COLMIL-LEN-011', 'C', 'Prefijos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-011-opt-d', 'COLMIL-LEN-011', 'D', 'Es la composición.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-012', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Qué estudia la correcta escritura de las palabras?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-012-opt-a', 'COLMIL-LEN-012', 'A', 'Los paréntesis', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-012-opt-b', 'COLMIL-LEN-012', 'B', 'Esdrújulas y sobreesdrújulas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-012-opt-c', 'COLMIL-LEN-012', 'C', 'Acento diacrítico.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-012-opt-d', 'COLMIL-LEN-012', 'D', 'La ortografía', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-013', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Cuál es la rama de la lingüística que estudia la forma en la que se combinan las palabras, así como las relaciones sintagmáticas y paradigmáticas existentes entre ellas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-013-opt-a', 'COLMIL-LEN-013', 'A', 'El dequeísmo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-013-opt-b', 'COLMIL-LEN-013', 'B', 'La sintaxis', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-013-opt-c', 'COLMIL-LEN-013', 'C', 'El verbo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-013-opt-d', 'COLMIL-LEN-013', 'D', 'Aquella que tiene dos o más verbos.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-014', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Es el conjunto de palabras que forman al menos la unidad de habla con sentido propio o sentido en la misma?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-014-opt-a', 'COLMIL-LEN-014', 'A', 'La oración.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-014-opt-b', 'COLMIL-LEN-014', 'B', 'La sintaxis', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-014-opt-c', 'COLMIL-LEN-014', 'C', 'El dequeísmo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-014-opt-d', 'COLMIL-LEN-014', 'D', 'Oración.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-015', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cómo se denomina al conjunto de reglas que rigen a un idioma o lengua en un momento concreto de su evolución?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-015-opt-a', 'COLMIL-LEN-015', 'A', 'Gramática sincrónica.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-015-opt-b', 'COLMIL-LEN-015', 'B', 'Palabras compuestas y palabras simples.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-015-opt-c', 'COLMIL-LEN-015', 'C', 'Antónimas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-015-opt-d', 'COLMIL-LEN-015', 'D', 'El estudio del significado de las palabras.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-016', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Qué tipo de sustantivo son Tropa, rebaño, docena?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-016-opt-a', 'COLMIL-LEN-016', 'A', 'Adverbios', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-016-opt-b', 'COLMIL-LEN-016', 'B', 'Sustantivo colectivo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-016-opt-c', 'COLMIL-LEN-016', 'C', 'Los verbos transitivos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-016-opt-d', 'COLMIL-LEN-016', 'D', 'A las desinencias.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-017', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cómo son llamadas las expresiones de ideas o pensamientos completos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-017-opt-a', 'COLMIL-LEN-017', 'A', 'Las oraciones.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-017-opt-b', 'COLMIL-LEN-017', 'B', 'Gramática sincrónica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-017-opt-c', 'COLMIL-LEN-017', 'C', 'La lengua.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-017-opt-d', 'COLMIL-LEN-017', 'D', 'Lectura', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-018', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué son las palabras antónimas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-018-opt-a', 'COLMIL-LEN-018', 'A', 'Son palabras con significado contrario/opuesto y escritura diferente.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-018-opt-b', 'COLMIL-LEN-018', 'B', 'Conjunto de enunciados que componen un documento escrito.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-018-opt-c', 'COLMIL-LEN-018', 'C', 'Son palabras moralmente inaceptables por una sociedad o religión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-018-opt-d', 'COLMIL-LEN-018', 'D', 'Son palabras que tiene un significado diferente pero pueden tener una escritura o una pronunciación igual.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-019', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Dónde recibe el acento el hiato?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-019-opt-a', 'COLMIL-LEN-019', 'A', 'En la sílaba débil que tenga elevación de voz.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-019-opt-b', 'COLMIL-LEN-019', 'B', 'Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-019-opt-c', 'COLMIL-LEN-019', 'C', 'Monosílaba, bisílaba, trisílaba y polisílaba.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-019-opt-d', 'COLMIL-LEN-019', 'D', 'Palabras agudas (u oxítonas).', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-020', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cuál es el signo de puntuación que se usa después de las expresiones que sirven para empezar cartas, discursos, etc.?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-020-opt-a', 'COLMIL-LEN-020', 'A', 'Tilde', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-020-opt-b', 'COLMIL-LEN-020', 'B', 'Los dos puntos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-020-opt-c', 'COLMIL-LEN-020', 'C', 'Palabras agudas (u oxítonas).', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-020-opt-d', 'COLMIL-LEN-020', 'D', 'Sílaba Tónica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-021', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuáles son las principales clases de género?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-021-opt-a', 'COLMIL-LEN-021', 'A', 'Son: género masculino, femenino, heterónimo, epiceno y ambiguo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-021-opt-b', 'COLMIL-LEN-021', 'B', 'La fonética articulatoria', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-021-opt-c', 'COLMIL-LEN-021', 'C', 'Es una expresión fija cuyo significado no puede deducirse de las palabras que la componen.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-021-opt-d', 'COLMIL-LEN-021', 'D', 'Son palabras que derivan de otra palabra conocida como primitiva.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-022', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cómo se llama a los vocablos que siendo iguales por su forma tiene distinto significado?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-022-opt-a', 'COLMIL-LEN-022', 'A', 'Del, al', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-022-opt-b', 'COLMIL-LEN-022', 'B', 'Homógrafas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-022-opt-c', 'COLMIL-LEN-022', 'C', 'Modo Imperativo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-022-opt-d', 'COLMIL-LEN-022', 'D', 'Por dos o más proposiciones.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-023', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cómo se denominan a las palabras que ejercen el mismo oficio que un nombre?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-023-opt-a', 'COLMIL-LEN-023', 'A', 'Preposición', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-023-opt-b', 'COLMIL-LEN-023', 'B', 'Son: Coordinantes y subordinantes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-023-opt-c', 'COLMIL-LEN-023', 'C', 'Sustantivo colectivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-023-opt-d', 'COLMIL-LEN-023', 'D', 'Los Pronombre', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-024', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuáles son las funciones del lenguaje?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-024-opt-a', 'COLMIL-LEN-024', 'A', 'Se utilizan para expresar: un consejo, un ruego o petición, un mandato o una orden, una prohibición o negativa.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-024-opt-b', 'COLMIL-LEN-024', 'B', 'Separa dos párrafos distintos de contenidos diferentes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-024-opt-c', 'COLMIL-LEN-024', 'C', 'Se interesa en la historia de la lengua, y estudia su evolución.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-024-opt-d', 'COLMIL-LEN-024', 'D', 'El lenguaje tiene seis funciones: función emotiva o expresiva, función conativa o apelativa, función referencial, función metalingüística, función fática, función poética.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-025', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué estudia la gramática?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-025-opt-a', 'COLMIL-LEN-025', 'A', 'El estudio de las reglas y principios que gobiernan el uso de las lenguas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-025-opt-b', 'COLMIL-LEN-025', 'B', 'Palabras compuestas y palabras simples.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-025-opt-c', 'COLMIL-LEN-025', 'C', 'Son palabras con significado contrario/opuesto y escritura diferente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-025-opt-d', 'COLMIL-LEN-025', 'D', 'Variedad de una lengua que se habla en un territorio determinado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-026', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cómo se llama la categoría gramatical que funciona como núcleo del predicado e indica proceso, estado o acción?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-026-opt-a', 'COLMIL-LEN-026', 'A', 'Son las que afirman o niegan.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-026-opt-b', 'COLMIL-LEN-026', 'B', 'El verbo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-026-opt-c', 'COLMIL-LEN-026', 'C', 'El Emisor.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-026-opt-d', 'COLMIL-LEN-026', 'D', 'Concluye un texto.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-027', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cómo se llama la categoría gramatical que califica, determina al sustantivo y concuerda en género y número?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-027-opt-a', 'COLMIL-LEN-027', 'A', 'Los Pronombre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-027-opt-b', 'COLMIL-LEN-027', 'B', 'Conjunción', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-027-opt-c', 'COLMIL-LEN-027', 'C', 'Los adjetivos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-027-opt-d', 'COLMIL-LEN-027', 'D', 'Modo subjuntivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-028', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cómo están integradas las oraciones compuestas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-028-opt-a', 'COLMIL-LEN-028', 'A', 'Es divertir y enseñar.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-028-opt-b', 'COLMIL-LEN-028', 'B', 'Por dos o más proposiciones.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-028-opt-c', 'COLMIL-LEN-028', 'C', 'Antónimas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-028-opt-d', 'COLMIL-LEN-028', 'D', 'Compuestas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-029', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se llama la mayor fuerza o intensidad con la que pronunciamos una sílaba en una palabra?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-029-opt-a', 'COLMIL-LEN-029', 'A', 'Los corchetes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-029-opt-b', 'COLMIL-LEN-029', 'B', 'Triptongo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-029-opt-c', 'COLMIL-LEN-029', 'C', 'Sílaba Tónica', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-029-opt-d', 'COLMIL-LEN-029', 'D', 'Los dos puntos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-030', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿En que se clasifican las palabras, dependiendo de la sílaba en la que se acentúan?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-030-opt-a', 'COLMIL-LEN-030', 'A', 'Esdrújulas y sobreesdrújulas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-030-opt-b', 'COLMIL-LEN-030', 'B', 'Monosílaba, bisílaba, trisílaba y polisílaba.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-030-opt-c', 'COLMIL-LEN-030', 'C', 'Mala ubicación de los signos de puntuación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-030-opt-d', 'COLMIL-LEN-030', 'D', 'Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-031', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Qué estudia la morfología?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-031-opt-a', 'COLMIL-LEN-031', 'A', 'Porque el lexema sufre una modificación total o parcial', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-031-opt-b', 'COLMIL-LEN-031', 'B', 'Afijo que se añade al final de una palabra para formar una palabra derivada.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-031-opt-c', 'COLMIL-LEN-031', 'C', 'Es la ciencia que describe y clasifica a las palabras recurriendo al monema.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-031-opt-d', 'COLMIL-LEN-031', 'D', 'Afijo que se añade al comienzo de una palabra para formar una palabra derivada.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-032', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Cómo se clasifican los morfemas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-032-opt-a', 'COLMIL-LEN-032', 'A', 'Independientes y dependientes (flexiones y afijos)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-032-opt-b', 'COLMIL-LEN-032', 'B', 'Es la ciencia que describe y clasifica a las palabras recurriendo al monema.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-032-opt-c', 'COLMIL-LEN-032', 'C', 'Para modificar el significado de una palabra y eso permite crear nuevas palabras.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-032-opt-d', 'COLMIL-LEN-032', 'D', 'Porque el lexema sufre una modificación total o parcial', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-033', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Dónde se encuentra el ruido fisiológico?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-033-opt-a', 'COLMIL-LEN-033', 'A', 'Función emotiva, sintomática o expresiva. (Según funciones del lenguaje) Es quien habla y codifica el mensaje. (Dentro de un proceso comunicativo)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-033-opt-b', 'COLMIL-LEN-033', 'B', 'La crítica periodística cumple tres funciones simultáneas: informa, orienta y educa a los lectores.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-033-opt-c', 'COLMIL-LEN-033', 'C', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-033-opt-d', 'COLMIL-LEN-033', 'D', 'Es cualquier problema fisiológico, que sea en el cuerpo del receptor o emisor, que interfiera con la comunicación.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-034', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Quién es el codificador?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-034-opt-a', 'COLMIL-LEN-034', 'A', 'Función poética o estética.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-034-opt-b', 'COLMIL-LEN-034', 'B', 'Ruido fisiológico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-034-opt-c', 'COLMIL-LEN-034', 'C', 'El Emisor.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-034-opt-d', 'COLMIL-LEN-034', 'D', 'Es el ruido.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-035', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es el código?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-035-opt-a', 'COLMIL-LEN-035', 'A', 'Es aquel que representa algún episodio o conflicto de la vida de los seres humanos por medio del diálogo de los personajes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-035-opt-b', 'COLMIL-LEN-035', 'B', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-035-opt-c', 'COLMIL-LEN-035', 'C', 'Género literario constituido por las obras que se caracterizan por expresar sentimientos y emociones profundas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-035-opt-d', 'COLMIL-LEN-035', 'D', 'Expresar el punto de vista de quién escribe, que interpreta y comenta la realidad, evalúa las circunstancias en que se han producido los hechos, y expresa juicios sobre los motivos y sobre las consecuencias que puedan derivarse de ellas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-036', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es el mensaje?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-036-opt-a', 'COLMIL-LEN-036', 'A', 'Significado claro y directo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-036-opt-b', 'COLMIL-LEN-036', 'B', 'Es lo que se quiere transmitir, la información.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-036-opt-c', 'COLMIL-LEN-036', 'C', 'Son palabras que derivan de otra palabra conocida como primitiva.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-036-opt-d', 'COLMIL-LEN-036', 'D', 'Es destacar, resaltar las ideas o palabras esenciales de un texto.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-037', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Qué es un sustantivo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-037-opt-a', 'COLMIL-LEN-037', 'A', 'El que nombra o designa: personas, animas, cosas, pensamientos, sentimientos, alimentos e ideales.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-037-opt-b', 'COLMIL-LEN-037', 'B', 'Cuando la acción la realizan varias personas y ellos mismos se benefician recíprocamente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-037-opt-c', 'COLMIL-LEN-037', 'C', 'Existen 12 clases de sustantivo: primitivas, derivadas, simples, compuestas, común, propias, concreto, abstracto, contable, incontable, individual y colectivas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-037-opt-d', 'COLMIL-LEN-037', 'D', 'Indican si el objeto pertenece a una o varias personas que se llaman poseedores.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-038', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cómo se llama la ciencia que tiene a la lengua como objeto de estudio?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-038-opt-a', 'COLMIL-LEN-038', 'A', 'Indicio, icono y símbolo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-038-opt-b', 'COLMIL-LEN-038', 'B', 'Lingüística y antiguamente era la gramática.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-038-opt-c', 'COLMIL-LEN-038', 'C', 'Indica la procedencia geográfica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-038-opt-d', 'COLMIL-LEN-038', 'D', 'La fonética articulatoria', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-039', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se llama el acento que tiene que ver con el cambio de significado en dos palabras con la misma forma?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-039-opt-a', 'COLMIL-LEN-039', 'A', 'Acento diacrítico.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-039-opt-b', 'COLMIL-LEN-039', 'B', 'Tilde', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-039-opt-c', 'COLMIL-LEN-039', 'C', 'El guion corto.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-039-opt-d', 'COLMIL-LEN-039', 'D', 'Agudas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-040', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuáles son los niveles del signo lingüístico?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-040-opt-a', 'COLMIL-LEN-040', 'A', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-040-opt-b', 'COLMIL-LEN-040', 'B', 'Significante (forma física/escritura) y el significado (definición o imagen)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-040-opt-c', 'COLMIL-LEN-040', 'C', 'Consiste en contar hechos, reales o ficticios, que suceden a los personajes en espacio y tiempo determinado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-040-opt-d', 'COLMIL-LEN-040', 'D', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-041', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, 'Cuando hay problemas en el habla del emisor o en el oído del receptor, ejemplo: persona que no oye bien, que no ve bien o que tartamudea ¿Cómo se llama a ese tipo de barrera de comunicación?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-041-opt-a', 'COLMIL-LEN-041', 'A', 'Como interferencias.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-041-opt-b', 'COLMIL-LEN-041', 'B', 'Son las que afirman o niegan.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-041-opt-c', 'COLMIL-LEN-041', 'C', 'Ruido fisiológico', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-041-opt-d', 'COLMIL-LEN-041', 'D', 'Por Ferdinand Saussure', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-042', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, 'Cuando en el proceso de comunicación participan aparatos electrónicos y eléctricos que interfieran en la claridad del mensaje a ¿Qué tipo de barrera nos referimos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-042-opt-a', 'COLMIL-LEN-042', 'A', 'Barreras físicas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-042-opt-b', 'COLMIL-LEN-042', 'B', 'El Emisor.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-042-opt-c', 'COLMIL-LEN-042', 'C', 'Es el ruido.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-042-opt-d', 'COLMIL-LEN-042', 'D', 'Es el contexto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-043', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cómo se llama a la capacidad que el hombre tiene para transmitir sus intenciones, deseos, sentimientos, saberes y experiencias de persona a persona?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-043-opt-a', 'COLMIL-LEN-043', 'A', 'Son las que afirman o niegan.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-043-opt-b', 'COLMIL-LEN-043', 'B', 'La comunicación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-043-opt-c', 'COLMIL-LEN-043', 'C', 'Por Ferdinand Saussure', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-043-opt-d', 'COLMIL-LEN-043', 'D', 'Es la comunicación Humana a través del lenguaje.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-044', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿A qué nos referimos cuándo hablamos de un sistema de signos ordenados en un lenguaje que producen información y significación?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-044-opt-a', 'COLMIL-LEN-044', 'A', 'Antónimas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-044-opt-b', 'COLMIL-LEN-044', 'B', 'Compuestas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-044-opt-c', 'COLMIL-LEN-044', 'C', 'La lengua.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-044-opt-d', 'COLMIL-LEN-044', 'D', 'Indica la procedencia geográfica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-045', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Cómo se llaman los morfemas que indican número, género, tiempo y persona?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-045-opt-a', 'COLMIL-LEN-045', 'A', 'Despectivos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-045-opt-b', 'COLMIL-LEN-045', 'B', 'Morfema flexivo-Desinencias', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-045-opt-c', 'COLMIL-LEN-045', 'C', 'Independientes y dependientes (flexiones y afijos)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-045-opt-d', 'COLMIL-LEN-045', 'D', 'Composición.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-046', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cómo se llama la ciencia que estudia la función que cumplen los órganos humanos en el lenguaje?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-046-opt-a', 'COLMIL-LEN-046', 'A', 'Por Ferdinand Saussure', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-046-opt-b', 'COLMIL-LEN-046', 'B', 'Ruido fisiológico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-046-opt-c', 'COLMIL-LEN-046', 'C', 'Es el contexto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-046-opt-d', 'COLMIL-LEN-046', 'D', 'Fonética', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-047', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la lengua?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-047-opt-a', 'COLMIL-LEN-047', 'A', 'Descriptivo, narrativo, argumentativo, expositivo, dialogado e instructivo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-047-opt-b', 'COLMIL-LEN-047', 'B', 'Es un sistema de signos ordenados en un lenguaje que producen información y significación.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-047-opt-c', 'COLMIL-LEN-047', 'C', 'Es un conjunto de letras orales o escritas que tiene significado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-047-opt-d', 'COLMIL-LEN-047', 'D', 'Lineal Horizontal, Estructural, de Realce y Lateral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-048', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es el lenguaje?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-048-opt-a', 'COLMIL-LEN-048', 'A', 'Su objetivo es entregar información de actualidad.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-048-opt-b', 'COLMIL-LEN-048', 'B', 'Son: informativo, opinión, interpretativo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-048-opt-c', 'COLMIL-LEN-048', 'C', 'Forma de expresión lingüística habitual, no sujeta a la medida y cadencia del verso.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-048-opt-d', 'COLMIL-LEN-048', 'D', 'Es el sistema a través del cual el hombre o los animales comunican sus sentimientos e ideas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-049', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿A qué tipo de comunicación pertenecen los gestos faciales, visuales y movimientos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-049-opt-a', 'COLMIL-LEN-049', 'A', 'Ruido fisiológico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-049-opt-b', 'COLMIL-LEN-049', 'B', 'El verbo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-049-opt-c', 'COLMIL-LEN-049', 'C', 'Argumentativo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-049-opt-d', 'COLMIL-LEN-049', 'D', 'A la mímica', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-050', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuál es la ciencia que estudia la producción de sonidos, las articulaciones relacionadas con la estructura que intervienen en el proceso de emisión de los sonidos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-050-opt-a', 'COLMIL-LEN-050', 'A', 'Texto narrativo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-050-opt-b', 'COLMIL-LEN-050', 'B', 'La jerga', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-050-opt-c', 'COLMIL-LEN-050', 'C', 'La fonética articulatoria', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-050-opt-d', 'COLMIL-LEN-050', 'D', 'Del, al', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-051', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cómo se llama a la ciencia general que estudia los signos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-051-opt-a', 'COLMIL-LEN-051', 'A', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-051-opt-b', 'COLMIL-LEN-051', 'B', 'El estudio de las reglas y principios que gobiernan el uso de las lenguas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-051-opt-c', 'COLMIL-LEN-051', 'C', 'La semiología es una ciencia que se encarga del estudio de los signos en la vida social.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-051-opt-d', 'COLMIL-LEN-051', 'D', 'Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-052', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es un código?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-052-opt-a', 'COLMIL-LEN-052', 'A', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-052-opt-b', 'COLMIL-LEN-052', 'B', 'Narración popular que cuenta un hecho real o fabuloso adornado con elementos fantásticos o maravillosos del folclore, que en su origen se transmitía de forma oral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-052-opt-c', 'COLMIL-LEN-052', 'C', 'Abreviatura formada por las letras iniciales de una frase o de una expresión que son normalmente nombres de instituciones, empresas, etc.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-052-opt-d', 'COLMIL-LEN-052', 'D', 'Relato oral o escrito en el que se cuenta algo que ha sucedido realmente, hechos o historias ficticias.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-053', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la palabra?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-053-opt-a', 'COLMIL-LEN-053', 'A', 'Es un conjunto de letras orales o escritas que tiene significado.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-053-opt-b', 'COLMIL-LEN-053', 'B', 'Son: informativo, opinión, interpretativo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-053-opt-c', 'COLMIL-LEN-053', 'C', 'Es el significado o definición comprensiva de un término no directo pero asociado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-053-opt-d', 'COLMIL-LEN-053', 'D', 'Por dos o más proposiciones.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-054', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cómo se llama a la interferencia que impide la comunicación eficaz del mensaje?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-054-opt-a', 'COLMIL-LEN-054', 'A', 'Las barreras en el proceso de comunicación.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-054-opt-b', 'COLMIL-LEN-054', 'B', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-054-opt-c', 'COLMIL-LEN-054', 'C', 'Separa dos párrafos distintos de contenidos diferentes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-054-opt-d', 'COLMIL-LEN-054', 'D', 'Es la comunicación Humana a través del lenguaje.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-055', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál es la función primordial del lenguaje?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-055-opt-a', 'COLMIL-LEN-055', 'A', 'Barreras físicas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-055-opt-b', 'COLMIL-LEN-055', 'B', 'Fonética', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-055-opt-c', 'COLMIL-LEN-055', 'C', 'Ruido fisiológico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-055-opt-d', 'COLMIL-LEN-055', 'D', 'La comunicación.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-056', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué estudia la gramática sincrónica?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-056-opt-a', 'COLMIL-LEN-056', 'A', 'Es lo que se quiere transmitir, la información.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-056-opt-b', 'COLMIL-LEN-056', 'B', 'Estudia el conjunto de reglas que rigen a un idioma o lengua en un momento concreto de su evolución.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-056-opt-c', 'COLMIL-LEN-056', 'C', 'Son aquellos en los que, además de informar de un suceso o acontecimiento, el periodista expresa su opinión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-056-opt-d', 'COLMIL-LEN-056', 'D', 'Actividad que consiste en construir, descifrar e interpretar el significado de cualquier tipo de signo que nos proporciona conocimiento.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-057', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál es la función de la gramática diacrónica?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-057-opt-a', 'COLMIL-LEN-057', 'A', 'La crítica periodística cumple tres funciones simultáneas: informa, orienta y educa a los lectores.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-057-opt-b', 'COLMIL-LEN-057', 'B', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-057-opt-c', 'COLMIL-LEN-057', 'C', 'Son oraciones excluyentes que son separadas por la conjunción disyuntiva', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-057-opt-d', 'COLMIL-LEN-057', 'D', 'Se interesa en la historia de la lengua, y estudia su evolución.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-058', 'leng', 'tema-colmil-leng-12', 'colmil-bolivia', 3, 90, '¿Cuáles son las partes de la gramática?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-058-opt-a', 'COLMIL-LEN-058', 'A', 'Palabras con significado parecido o igual con una escritura diferente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-058-opt-b', 'COLMIL-LEN-058', 'B', 'Palabras con significado y escritura diferente pero con un sonido igual.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-058-opt-c', 'COLMIL-LEN-058', 'C', 'Palabras con significado contrario, opuesto y diferente escritura.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-058-opt-d', 'COLMIL-LEN-058', 'D', 'Fonética, fonología, morfología, sintaxis y semántica.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-059', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué estudia la fonética?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-059-opt-a', 'COLMIL-LEN-059', 'A', 'Es la ciencia que estudia cómo se producen y se perciben los sonidos de una lengua.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-059-opt-b', 'COLMIL-LEN-059', 'B', 'De llaves, de rayas, de números y de letras, diagramas, barras y desarrollo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-059-opt-c', 'COLMIL-LEN-059', 'C', 'El resumen es la exposición breve oral o escrita, de lo esencial de un tema o materia.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-059-opt-d', 'COLMIL-LEN-059', 'D', 'Es lo que se quiere transmitir, la información.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-060', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es el párrafo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-060-opt-a', 'COLMIL-LEN-060', 'A', 'Es una unidad comunicativa formada por un conjunto de oraciones secuenciales que trata un mismo tema.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-060-opt-b', 'COLMIL-LEN-060', 'B', 'Palabras con escritura diferente y mismo significado. Puerco/cerdo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-060-opt-c', 'COLMIL-LEN-060', 'C', 'A qué nos referimos cuándo hablamos de un sistema de signos ordenados en un lenguaje que producen información y significación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-060-opt-d', 'COLMIL-LEN-060', 'D', 'Es lo que se quiere transmitir, la información.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-061', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál es la principal función del párrafo narrativo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-061-opt-a', 'COLMIL-LEN-061', 'A', 'Es un documento escrito que tiene la función de informar de forma argumentativa sobre un tema.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-061-opt-b', 'COLMIL-LEN-061', 'B', 'Consiste en contar hechos, reales o ficticios, que suceden a los personajes en espacio y tiempo determinado.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-061-opt-c', 'COLMIL-LEN-061', 'C', 'Función emotiva, sintomática o expresiva. (Según funciones del lenguaje) Es quien habla y codifica el mensaje. (Dentro de un proceso comunicativo)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-061-opt-d', 'COLMIL-LEN-061', 'D', 'Disciplina lingüística que estudia el orden y la relación de las palabras o sintagmas en la oración, así como las funciones que cumplen', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-062', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Cuáles son las características principales de un párrafo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-062-opt-a', 'COLMIL-LEN-062', 'A', 'O enunciado es un conjunto organizado de palabras que expresan juntas una oración de idea completa.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-062-opt-b', 'COLMIL-LEN-062', 'B', 'Sustantivas, adjetivas y adverbiales.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-062-opt-c', 'COLMIL-LEN-062', 'C', 'Son las que poseen dos miembros: Sujeto y Predicado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-062-opt-d', 'COLMIL-LEN-062', 'D', 'Oración principal, oraciones secundarias, coherencia y cohesión.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-063', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cómo se conoce a las barreras en la comunicación?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-063-opt-a', 'COLMIL-LEN-063', 'A', 'Ruido fisiológico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-063-opt-b', 'COLMIL-LEN-063', 'B', 'Las barreras en el proceso de comunicación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-063-opt-c', 'COLMIL-LEN-063', 'C', 'El Emisor.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-063-opt-d', 'COLMIL-LEN-063', 'D', 'Como interferencias.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-064', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál es la función del lenguaje?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-064-opt-a', 'COLMIL-LEN-064', 'A', 'Fonética', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-064-opt-b', 'COLMIL-LEN-064', 'B', 'La comunicación.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-064-opt-c', 'COLMIL-LEN-064', 'C', 'Como interferencias.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-064-opt-d', 'COLMIL-LEN-064', 'D', 'A la mímica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-065', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál de las funciones del lenguaje se refiere a la parte estética del mensaje?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-065-opt-a', 'COLMIL-LEN-065', 'A', 'Función poética o estética.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-065-opt-b', 'COLMIL-LEN-065', 'B', 'Es el contexto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-065-opt-c', 'COLMIL-LEN-065', 'C', 'El verbo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-065-opt-d', 'COLMIL-LEN-065', 'D', 'Barreras físicas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-066', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cuántos tipos de barras existen como signo de puntuación y cuáles son?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-066-opt-a', 'COLMIL-LEN-066', 'A', 'Monosílaba, bisílaba, trisílaba y polisílaba.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-066-opt-b', 'COLMIL-LEN-066', 'B', 'Son: barra oblicua (/), barra doble (//),barra inversa (\), barra vertical (|), doble barra vertical (||).', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-066-opt-c', 'COLMIL-LEN-066', 'C', 'Un verso es un conjunto de palabras que están sujetas a un ritmo y que están determinadas por una cierta cantidad de sílabas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-066-opt-d', 'COLMIL-LEN-066', 'D', 'Para una correcta expresión y comprensión de los mensajes escritos.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-067', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Qué signo de puntuación de utiliza para encerrar una cita o frase textual?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-067-opt-a', 'COLMIL-LEN-067', 'A', 'Las comillas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-067-opt-b', 'COLMIL-LEN-067', 'B', 'Graves', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-067-opt-c', 'COLMIL-LEN-067', 'C', 'Acento distinto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-067-opt-d', 'COLMIL-LEN-067', 'D', 'Apóstrofo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-068', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es el subrayado?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-068-opt-a', 'COLMIL-LEN-068', 'A', 'Palabra o expresión más suave o decorosa con que se sustituye otra considerada tabú, de mal gusto, grosera o demasiado franca.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-068-opt-b', 'COLMIL-LEN-068', 'B', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-068-opt-c', 'COLMIL-LEN-068', 'C', 'Son palabras moralmente inaceptables por una sociedad o religión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-068-opt-d', 'COLMIL-LEN-068', 'D', 'Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-069', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuál es el objetivo del subrayado?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-069-opt-a', 'COLMIL-LEN-069', 'A', 'Es destacar, resaltar las ideas o palabras esenciales de un texto.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-069-opt-b', 'COLMIL-LEN-069', 'B', 'Son palabras moralmente inaceptables por una sociedad o religión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-069-opt-c', 'COLMIL-LEN-069', 'C', 'Palabras compuestas y palabras simples.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-069-opt-d', 'COLMIL-LEN-069', 'D', 'Son palabras que no deriva de ninguna otra palabra.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-070', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuáles son los tipos de subrayados existentes?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-070-opt-a', 'COLMIL-LEN-070', 'A', 'Significado claro y directo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-070-opt-b', 'COLMIL-LEN-070', 'B', 'El estudio del significado de las palabras.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-070-opt-c', 'COLMIL-LEN-070', 'C', 'Lineal Horizontal, Estructural, de Realce y Lateral.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-070-opt-d', 'COLMIL-LEN-070', 'D', 'Uso habitual de dos lenguas indistintamente por parte de un individuo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-071', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿En qué consiste el esquema?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-071-opt-a', 'COLMIL-LEN-071', 'A', 'Es un organizador gráfico de la información de un texto que nos permiten captar sus ideas más importantes y disponerla de manera que a la vista podamos llegar a la comprensión de lo que hemos leído o estudiado.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-071-opt-b', 'COLMIL-LEN-071', 'B', 'Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo pequeño.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-071-opt-c', 'COLMIL-LEN-071', 'C', 'Son palabras con significado contrario/opuesto y escritura diferente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-071-opt-d', 'COLMIL-LEN-071', 'D', 'Consiste en un texto expositivo-argumentativo, normalmente no firmado, que explica, valora y juzga un hecho noticioso de especial importancia.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-072', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué tipos de esquemas existen?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-072-opt-a', 'COLMIL-LEN-072', 'A', 'De llaves, de rayas, de números y de letras, diagramas, barras y desarrollo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-072-opt-b', 'COLMIL-LEN-072', 'B', 'Es un conjunto de letras orales o escritas que tiene significado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-072-opt-c', 'COLMIL-LEN-072', 'C', 'Es lo que se quiere transmitir, la información.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-072-opt-d', 'COLMIL-LEN-072', 'D', 'Para diferenciar el significado y dar entonación en cada palabra.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-073', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es el resumen?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-073-opt-a', 'COLMIL-LEN-073', 'A', 'El resumen es la exposición breve oral o escrita, de lo esencial de un tema o materia.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-073-opt-b', 'COLMIL-LEN-073', 'B', 'El estudio de las reglas y principios que gobiernan el uso de las lenguas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-073-opt-c', 'COLMIL-LEN-073', 'C', 'Es una unidad comunicativa formada por un conjunto de oraciones secuenciales que trata un mismo tema.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-073-opt-d', 'COLMIL-LEN-073', 'D', 'Son herramientas gráficas para organizar y representar el conocimiento.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-074', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es un mapa conceptual?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-074-opt-a', 'COLMIL-LEN-074', 'A', 'Es aquella obra de arte que se presenta en forma escrita, táctil u oral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-074-opt-b', 'COLMIL-LEN-074', 'B', 'Son herramientas gráficas para organizar y representar el conocimiento.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-074-opt-c', 'COLMIL-LEN-074', 'C', 'Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-074-opt-d', 'COLMIL-LEN-074', 'D', 'Lingüística y antiguamente era la gramática.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-075', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Cuáles son los signos gráficos del mapa conceptual?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-075-opt-a', 'COLMIL-LEN-075', 'A', 'Concepto, proposición y palabras de enlace y líneas de conexión.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-075-opt-b', 'COLMIL-LEN-075', 'B', 'Son las que contienen un solo elemento sintáctico: Sujeto o Predicado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-075-opt-c', 'COLMIL-LEN-075', 'C', 'Son verbos que sirven para conectar al sujeto con su descripción denominado como atributo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-075-opt-d', 'COLMIL-LEN-075', 'D', 'Son las que poseen dos miembros: Sujeto y Predicado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-076', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es un mapa mental?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-076-opt-a', 'COLMIL-LEN-076', 'A', 'Es un diagrama usado para representar palabras, ideas, tareas, dibujos, u otros conceptos ligados y dispuestos radialmente alrededor de una palabra clave o de una idea central. Utiliza colores e imágenes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-076-opt-b', 'COLMIL-LEN-076', 'B', 'Es el sistema a través del cual el hombre o los animales comunican sus sentimientos e ideas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-076-opt-c', 'COLMIL-LEN-076', 'C', 'Está asociada a las relaciones que se establecen entre los propios elementos que componen el texto(es decir, las oraciones) y los vínculos que establecen entre sí para asegurar la correcta transmisión del mensaje.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-076-opt-d', 'COLMIL-LEN-076', 'D', 'Son palabras moralmente inaceptables por una sociedad o religión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-077', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es el dialecto?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-077-opt-a', 'COLMIL-LEN-077', 'A', 'Su objetivo es entregar información de actualidad.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-077-opt-b', 'COLMIL-LEN-077', 'B', 'Descriptivo, narrativo, argumentativo, expositivo, dialogado e instructivo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-077-opt-c', 'COLMIL-LEN-077', 'C', 'Variedad de una lengua que se habla en un territorio determinado.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-077-opt-d', 'COLMIL-LEN-077', 'D', 'Lineal Horizontal, Estructural, de Realce y Lateral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-078', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Qué es el artículo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-078-opt-a', 'COLMIL-LEN-078', 'A', 'Indican si el objeto pertenece a una o varias personas que se llaman poseedores.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-078-opt-b', 'COLMIL-LEN-078', 'B', 'Es un determinante que precisa al sustantivo y concuerda con este en género y número.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-078-opt-c', 'COLMIL-LEN-078', 'C', 'En tres formas: superioridad, inferioridad, igualdad', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-078-opt-d', 'COLMIL-LEN-078', 'D', 'Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-079', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuáles son las contracciones del artículo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-079-opt-a', 'COLMIL-LEN-079', 'A', 'Antónimas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-079-opt-b', 'COLMIL-LEN-079', 'B', 'Del, al', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-079-opt-c', 'COLMIL-LEN-079', 'C', 'La lengua.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-079-opt-d', 'COLMIL-LEN-079', 'D', 'Onomatopeya', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-080', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Qué categoría gramatical es la más importante en la oración?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-080-opt-a', 'COLMIL-LEN-080', 'A', 'La sintaxis', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-080-opt-b', 'COLMIL-LEN-080', 'B', 'Oración.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-080-opt-c', 'COLMIL-LEN-080', 'C', 'La oración.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-080-opt-d', 'COLMIL-LEN-080', 'D', 'El verbo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-081', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cuáles son los accidentes gramaticales del verbo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-081-opt-a', 'COLMIL-LEN-081', 'A', 'Los que carecen de alguna conjugación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-081-opt-b', 'COLMIL-LEN-081', 'B', 'Tiempo, persona, modo, aspecto, voz y número.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-081-opt-c', 'COLMIL-LEN-081', 'C', 'Los adjetivos calificativos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-081-opt-d', 'COLMIL-LEN-081', 'D', 'A las preposiciones', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-082', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cuáles son los verboides?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-082-opt-a', 'COLMIL-LEN-082', 'A', 'Lugar, tiempo, modo, causa, cantidad, interrogativos, afirmativos, negación, duda.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-082-opt-b', 'COLMIL-LEN-082', 'B', 'La palabra que remplaza, sustituye o va en lugar de un sustantivo anteriormente mencionado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-082-opt-c', 'COLMIL-LEN-082', 'C', 'Son las formas no personales del verbo: infinitivo, gerundio y participio.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-082-opt-d', 'COLMIL-LEN-082', 'D', 'Cuando la acción la realizan varias personas y ellos mismos se benefician recíprocamente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-083', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Qué es el pronombre?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-083-opt-a', 'COLMIL-LEN-083', 'A', 'Es la clase de verbo cuyo significado denota una acción.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-083-opt-b', 'COLMIL-LEN-083', 'B', 'La palabra que remplaza, sustituye o va en lugar de un sustantivo anteriormente mencionado.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-083-opt-c', 'COLMIL-LEN-083', 'C', 'En tres formas: superioridad, inferioridad, igualdad', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-083-opt-d', 'COLMIL-LEN-083', 'D', 'Aquellos que tiene un objeto directo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-084', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿La palabra "de" a que categoría gramatical pertenece?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-084-opt-a', 'COLMIL-LEN-084', 'A', 'Son: Coordinantes y subordinantes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-084-opt-b', 'COLMIL-LEN-084', 'B', 'Pronombres reflexivos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-084-opt-c', 'COLMIL-LEN-084', 'C', 'Modo subjuntivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-084-opt-d', 'COLMIL-LEN-084', 'D', 'Preposición', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-085', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Qué función cumple el emisor?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-085-opt-a', 'COLMIL-LEN-085', 'A', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-085-opt-b', 'COLMIL-LEN-085', 'B', 'Es quien realiza la acción o de lo que se habla en la oración.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-085-opt-c', 'COLMIL-LEN-085', 'C', 'Función emotiva, sintomática o expresiva. (Según funciones del lenguaje) Es quien habla y codifica el mensaje. (Dentro de un proceso comunicativo)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-085-opt-d', 'COLMIL-LEN-085', 'D', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-086', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Qué función cumple el receptor?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-086-opt-a', 'COLMIL-LEN-086', 'A', 'Función apelativa o conativa. (Según funciones del lenguaje) Es quien escucha y decodifica el mensaje. (Dentro de un proceso comunicativo)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-086-opt-b', 'COLMIL-LEN-086', 'B', 'Es cualquier problema fisiológico, que sea en el cuerpo del receptor o emisor, que interfiera con la comunicación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-086-opt-c', 'COLMIL-LEN-086', 'C', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-086-opt-d', 'COLMIL-LEN-086', 'D', 'Es una combinación de palabras que desempeña alguna función sintáctica dentro de la oración.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-087', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Qué es el canal?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-087-opt-a', 'COLMIL-LEN-087', 'A', 'Es el medio por el cual se envía el mensaje.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-087-opt-b', 'COLMIL-LEN-087', 'B', 'La comunicación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-087-opt-c', 'COLMIL-LEN-087', 'C', 'Es la comunicación Humana a través del lenguaje.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-087-opt-d', 'COLMIL-LEN-087', 'D', 'Se interesa en la historia de la lengua, y estudia su evolución.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-088', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se llaman los signos de puntuación que se utilizan para cualquier interrogante?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-088-opt-a', 'COLMIL-LEN-088', 'A', 'Signos de interrogación.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-088-opt-b', 'COLMIL-LEN-088', 'B', 'Palabras agudas (u oxítonas).', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-088-opt-c', 'COLMIL-LEN-088', 'C', 'Diéresis', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-088-opt-d', 'COLMIL-LEN-088', 'D', 'Los paréntesis', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-089', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se llama el signo de puntuación que se utiliza para omitir palabras malsonantes?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-089-opt-a', 'COLMIL-LEN-089', 'A', 'Las comillas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-089-opt-b', 'COLMIL-LEN-089', 'B', 'Acento diacrítico.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-089-opt-c', 'COLMIL-LEN-089', 'C', 'Apóstrofo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-089-opt-d', 'COLMIL-LEN-089', 'D', 'Palabras agudas (u oxítonas).', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-090', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se llama el signo de puntuación que utiliza para separar los dos elementos que integran una palabra compuesta?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-090-opt-a', 'COLMIL-LEN-090', 'A', 'El guion corto.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-090-opt-b', 'COLMIL-LEN-090', 'B', 'Los paréntesis', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-090-opt-c', 'COLMIL-LEN-090', 'C', 'Palabras agudas (u oxítonas).', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-090-opt-d', 'COLMIL-LEN-090', 'D', 'La coma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-091', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se llama el signo de puntuación que se utiliza para señalar la pronunciación de la vocal u en las combinaciones gue, gui?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-091-opt-a', 'COLMIL-LEN-091', 'A', 'Diéresis', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-091-opt-b', 'COLMIL-LEN-091', 'B', 'Sílaba Tónica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-091-opt-c', 'COLMIL-LEN-091', 'C', 'Tilde', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-091-opt-d', 'COLMIL-LEN-091', 'D', 'Las comillas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-092', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se llama el signo de puntuación que se utiliza para señalar una nota al margen o al pie de la página dentro de un texto?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-092-opt-a', 'COLMIL-LEN-092', 'A', 'El asterisco', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-092-opt-b', 'COLMIL-LEN-092', 'B', 'Los dos puntos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-092-opt-c', 'COLMIL-LEN-092', 'C', 'Diéresis', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-092-opt-d', 'COLMIL-LEN-092', 'D', 'Esdrújulas y sobreesdrújulas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-093', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se llama el signo de puntuación que se utiliza para separar los elementos de una enumeración?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-093-opt-a', 'COLMIL-LEN-093', 'A', 'Esdrújulas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-093-opt-b', 'COLMIL-LEN-093', 'B', 'Apóstrofo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-093-opt-c', 'COLMIL-LEN-093', 'C', 'La coma', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-093-opt-d', 'COLMIL-LEN-093', 'D', 'Sílaba Tónica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-094', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuántos tipos de puntos existen?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-094-opt-a', 'COLMIL-LEN-094', 'A', '3 tipos de puntos que son: seguido, aparte y final.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-094-opt-b', 'COLMIL-LEN-094', 'B', 'La fonética articulatoria', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-094-opt-c', 'COLMIL-LEN-094', 'C', 'Es la ciencia que estudia cómo se producen y se perciben los sonidos de una lengua.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-094-opt-d', 'COLMIL-LEN-094', 'D', 'Es el significado o definición comprensiva de un término no directo pero asociado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-095', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál es la función del punto aparte?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-095-opt-a', 'COLMIL-LEN-095', 'A', 'Separa dos párrafos distintos de contenidos diferentes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-095-opt-b', 'COLMIL-LEN-095', 'B', 'La función copulativa es la de unir dos o más proposiciones con conjunción coordinantes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-095-opt-c', 'COLMIL-LEN-095', 'C', 'Convencer o persuadir al receptor para que actúe de una manera determinada.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-095-opt-d', 'COLMIL-LEN-095', 'D', 'Es una combinación de palabras que desempeña alguna función sintáctica dentro de la oración.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-096', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál es la función del punto final?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-096-opt-a', 'COLMIL-LEN-096', 'A', 'Barreras físicas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-096-opt-b', 'COLMIL-LEN-096', 'B', 'Concluye un texto.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-096-opt-c', 'COLMIL-LEN-096', 'C', 'Es el contexto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-096-opt-d', 'COLMIL-LEN-096', 'D', 'La comunicación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-097', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se llama el signo de puntuación que se utiliza dentro de un enunciado que va ya entre paréntesis y es para introducir una precisión?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-097-opt-a', 'COLMIL-LEN-097', 'A', 'Hiato o Adiptongo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-097-opt-b', 'COLMIL-LEN-097', 'B', 'Virgulilla', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-097-opt-c', 'COLMIL-LEN-097', 'C', 'Los corchetes', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-097-opt-d', 'COLMIL-LEN-097', 'D', 'El asterisco', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-098', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cuál es el otro nombre con el que se conoce la tilde?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-098-opt-a', 'COLMIL-LEN-098', 'A', 'Virgulilla', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-098-opt-b', 'COLMIL-LEN-098', 'B', 'La coma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-098-opt-c', 'COLMIL-LEN-098', 'C', 'Triptongo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-098-opt-d', 'COLMIL-LEN-098', 'D', 'Acento diacrítico.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-099', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Con que otro nombre se conoce el acento ortográfico?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-099-opt-a', 'COLMIL-LEN-099', 'A', 'Tilde', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-099-opt-b', 'COLMIL-LEN-099', 'B', 'Diéresis', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-099-opt-c', 'COLMIL-LEN-099', 'C', 'Sílaba Tónica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-099-opt-d', 'COLMIL-LEN-099', 'D', 'Sobresdrújulas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-100', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se clasifican las palabras según la posición de la sílaba acentuada?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-100-opt-a', 'COLMIL-LEN-100', 'A', 'En la sílaba débil que tenga elevación de voz.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-100-opt-b', 'COLMIL-LEN-100', 'B', 'Agudas, graves o llanas, esdrújulas y sobresdrújulas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-100-opt-c', 'COLMIL-LEN-100', 'C', 'Para una correcta expresión y comprensión de los mensajes escritos.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-100-opt-d', 'COLMIL-LEN-100', 'D', 'La sílaba que no tiene fuerza en su pronunciación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-101', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se llaman las palabras que llevan tilde en la última sílaba?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-101-opt-a', 'COLMIL-LEN-101', 'A', 'Apóstrofo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-101-opt-b', 'COLMIL-LEN-101', 'B', 'Acento distinto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-101-opt-c', 'COLMIL-LEN-101', 'C', 'Diéresis', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-101-opt-d', 'COLMIL-LEN-101', 'D', 'Agudas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-102', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se llaman las palabras que llevan tilde en la penúltima sílaba?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-102-opt-a', 'COLMIL-LEN-102', 'A', 'Agudas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-102-opt-b', 'COLMIL-LEN-102', 'B', 'Diptongo Creciente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-102-opt-c', 'COLMIL-LEN-102', 'C', 'Graves', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-102-opt-d', 'COLMIL-LEN-102', 'D', 'Apóstrofo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-103', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se llaman las palabras que llevan tilde en la antepenúltima sílaba?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-103-opt-a', 'COLMIL-LEN-103', 'A', 'Los paréntesis', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-103-opt-b', 'COLMIL-LEN-103', 'B', 'Graves', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-103-opt-c', 'COLMIL-LEN-103', 'C', 'Triptongo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-103-opt-d', 'COLMIL-LEN-103', 'D', 'Esdrújulas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-104', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se llaman las palabras que llevan tilde en la anterior a la antepenúltima sílaba?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-104-opt-a', 'COLMIL-LEN-104', 'A', 'Sobresdrújulas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-104-opt-b', 'COLMIL-LEN-104', 'B', 'Las comillas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-104-opt-c', 'COLMIL-LEN-104', 'C', 'Virgulilla', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-104-opt-d', 'COLMIL-LEN-104', 'D', 'Signos de interrogación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-105', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Qué es el acento prosódico?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-105-opt-a', 'COLMIL-LEN-105', 'A', 'Es una vocal o grupo de letras que se pronuncian en un golpe de voz.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-105-opt-b', 'COLMIL-LEN-105', 'B', 'Acento Tónico, Intensidad o Arsis.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-105-opt-c', 'COLMIL-LEN-105', 'C', 'Es la mayor fuerza de intensidad al pronunciar una sílaba y es aquel que no lleva ninguna marca de escritura.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-105-opt-d', 'COLMIL-LEN-105', 'D', 'En la sílaba débil que tenga elevación de voz.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-106', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Qué es el acento diacrítico?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-106-opt-a', 'COLMIL-LEN-106', 'A', 'Para una correcta expresión y comprensión de los mensajes escritos.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-106-opt-b', 'COLMIL-LEN-106', 'B', 'Se emplea para distinguir significados en pares de palabras, frecuentemente monosílabas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-106-opt-c', 'COLMIL-LEN-106', 'C', 'Mala ubicación de los signos de puntuación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-106-opt-d', 'COLMIL-LEN-106', 'D', 'La sílaba que no tiene fuerza en su pronunciación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-107', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Cómo se llama a la unidad con sentido que expresa coherencia gramatical completa?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-107-opt-a', 'COLMIL-LEN-107', 'A', 'Oración.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-107-opt-b', 'COLMIL-LEN-107', 'B', 'La oración.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-107-opt-c', 'COLMIL-LEN-107', 'C', 'El dequeísmo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-107-opt-d', 'COLMIL-LEN-107', 'D', 'El verbo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-108', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es el extranjerismo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-108-opt-a', 'COLMIL-LEN-108', 'A', 'Es una palabra o frase que se toma de otro idioma.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-108-opt-b', 'COLMIL-LEN-108', 'B', 'Descriptivo, narrativo, argumentativo, expositivo, dialogado e instructivo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-108-opt-c', 'COLMIL-LEN-108', 'C', 'Expresa el destinatario o beneficiario de la acción.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-108-opt-d', 'COLMIL-LEN-108', 'D', 'Proceso cognitivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-109', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cómo se define al proceso que asocia un objeto, un acontecimiento, un ser o un signo que evoca, el cual es psíquico y construye el conocimiento?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-109-opt-a', 'COLMIL-LEN-109', 'A', 'Primitivas y derivadas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-109-opt-b', 'COLMIL-LEN-109', 'B', 'Palabras compuestas y palabras simples.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-109-opt-c', 'COLMIL-LEN-109', 'C', 'Proceso cognitivo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-109-opt-d', 'COLMIL-LEN-109', 'D', 'Gramática sincrónica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-110', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Cuál es el fenómeno lingüístico que consiste en la omisión de la preposición al momento de conjugar palabras para componer una oración clara?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-110-opt-a', 'COLMIL-LEN-110', 'A', 'El dequeísmo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-110-opt-b', 'COLMIL-LEN-110', 'B', 'Sustantivas, adjetivas y adverbiales.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-110-opt-c', 'COLMIL-LEN-110', 'C', 'Oración.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-110-opt-d', 'COLMIL-LEN-110', 'D', 'El verbo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-111', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Para qué nos ayuda la acentuación?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-111-opt-a', 'COLMIL-LEN-111', 'A', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-111-opt-b', 'COLMIL-LEN-111', 'B', 'Es la coherencia entre palabras acorde al género y número.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-111-opt-c', 'COLMIL-LEN-111', 'C', 'Es el significado o definición comprensiva de un término no directo pero asociado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-111-opt-d', 'COLMIL-LEN-111', 'D', 'Para diferenciar el significado y dar entonación en cada palabra.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-112', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué son los diminutivos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-112-opt-a', 'COLMIL-LEN-112', 'A', 'Género literario constituido por las obras que se caracterizan por expresar sentimientos y emociones profundas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-112-opt-b', 'COLMIL-LEN-112', 'B', 'Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo pequeño.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-112-opt-c', 'COLMIL-LEN-112', 'C', 'Es un dicho popular y anónimo de carácter sentencioso (enseñanza moral).', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-112-opt-d', 'COLMIL-LEN-112', 'D', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-113', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Qué indican los sufijos aumentativos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-113-opt-a', 'COLMIL-LEN-113', 'A', 'Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo más grande.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-113-opt-b', 'COLMIL-LEN-113', 'B', 'Son clases de morfemas que permiten crear nuevas palabras o modificar a las mismas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-113-opt-c', 'COLMIL-LEN-113', 'C', 'Relato o composición literaria en prosa que proporciona una enseñanza o consejo moral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-113-opt-d', 'COLMIL-LEN-113', 'D', 'Porque el lexema no sufre ninguna modificación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-114', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Cómo se llaman los sufijos que indican desprecio?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-114-opt-a', 'COLMIL-LEN-114', 'A', 'Despectivos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-114-opt-b', 'COLMIL-LEN-114', 'B', 'Es la composición.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-114-opt-c', 'COLMIL-LEN-114', 'C', 'La Morfología.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-114-opt-d', 'COLMIL-LEN-114', 'D', 'Morfema flexivo-Desinencias', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-115', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cómo se llaman a las palabras que son formadas por la unión de palabras compuestas y derivadas a la vez?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-115-opt-a', 'COLMIL-LEN-115', 'A', 'Homógrafas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-115-opt-b', 'COLMIL-LEN-115', 'B', 'La jerga', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-115-opt-c', 'COLMIL-LEN-115', 'C', 'Parasintéticas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-115-opt-d', 'COLMIL-LEN-115', 'D', 'Lectura', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-116', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuáles son las vocales débiles?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-116-opt-a', 'COLMIL-LEN-116', 'A', 'Nueve', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-116-opt-b', 'COLMIL-LEN-116', 'B', 'I, u', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-116-opt-c', 'COLMIL-LEN-116', 'C', 'La fonética articulatoria', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-116-opt-d', 'COLMIL-LEN-116', 'D', 'Del, al', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-117', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuáles son las vocales fuertes?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-117-opt-a', 'COLMIL-LEN-117', 'A', 'a, e, o', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-117-opt-b', 'COLMIL-LEN-117', 'B', 'Por dos o más proposiciones.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-117-opt-c', 'COLMIL-LEN-117', 'C', 'Proceso cognitivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-117-opt-d', 'COLMIL-LEN-117', 'D', 'Significado claro y directo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-118', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se llama al fenómeno donde existe la unión de una vocal débil y una fuerte?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-118-opt-a', 'COLMIL-LEN-118', 'A', 'La coma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-118-opt-b', 'COLMIL-LEN-118', 'B', 'Sobresdrújulas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-118-opt-c', 'COLMIL-LEN-118', 'C', 'Diptongo Creciente', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-118-opt-d', 'COLMIL-LEN-118', 'D', 'Graves', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-119', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cómo se llama el fenómeno en el cual existe la unión de dos vocales fuertes?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-119-opt-a', 'COLMIL-LEN-119', 'A', 'La coma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-119-opt-b', 'COLMIL-LEN-119', 'B', 'Palabras agudas (u oxítonas).', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-119-opt-c', 'COLMIL-LEN-119', 'C', 'Sílaba Tónica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-119-opt-d', 'COLMIL-LEN-119', 'D', 'Hiato o Adiptongo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-120', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Cómo se llama al proceso que consiste en la creación de palabras a partir de la unión de dos vocablos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-120-opt-a', 'COLMIL-LEN-120', 'A', 'Composición.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-120-opt-b', 'COLMIL-LEN-120', 'B', 'Flexiones', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-120-opt-c', 'COLMIL-LEN-120', 'C', 'Es la composición.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-120-opt-d', 'COLMIL-LEN-120', 'D', 'Morfema flexivo-Desinencias', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-121', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Por quién el signo lingüístico fue introducido?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-121-opt-a', 'COLMIL-LEN-121', 'A', 'El verbo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-121-opt-b', 'COLMIL-LEN-121', 'B', 'Por Ferdinand Saussure', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-121-opt-c', 'COLMIL-LEN-121', 'C', 'Concluye un texto.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-121-opt-d', 'COLMIL-LEN-121', 'D', 'Ruido fisiológico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-122', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es el signo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-122-opt-a', 'COLMIL-LEN-122', 'A', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-122-opt-b', 'COLMIL-LEN-122', 'B', 'De llaves, de rayas, de números y de letras, diagramas, barras y desarrollo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-122-opt-c', 'COLMIL-LEN-122', 'C', 'Abreviatura formada por las letras iniciales de una frase o de una expresión que son normalmente nombres de instituciones, empresas, etc.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-122-opt-d', 'COLMIL-LEN-122', 'D', 'Género literario constituido por las obras que se caracterizan por expresar sentimientos y emociones profundas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-123', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cómo se llama a la categoría gramatical que expresa circunstancias de diversos tipos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-123-opt-a', 'COLMIL-LEN-123', 'A', 'Adverbios', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-123-opt-b', 'COLMIL-LEN-123', 'B', 'Conjunción', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-123-opt-c', 'COLMIL-LEN-123', 'C', 'Sustantivo colectivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-123-opt-d', 'COLMIL-LEN-123', 'D', 'Los verbos transitivos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-124', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Qué tipos de adverbios existen?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-124-opt-a', 'COLMIL-LEN-124', 'A', 'Tiempo, persona, modo, aspecto, voz y número.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-124-opt-b', 'COLMIL-LEN-124', 'B', 'Son: Coordinantes y subordinantes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-124-opt-c', 'COLMIL-LEN-124', 'C', 'Lugar, tiempo, modo, causa, cantidad, interrogativos, afirmativos, negación, duda.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-124-opt-d', 'COLMIL-LEN-124', 'D', 'Es la sustitución de los pronombres personales "lo" y "la" (que representa al objeto directo) por "le"', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-125', 'leng', 'tema-colmil-leng-12', 'colmil-bolivia', 3, 90, '¿Qué son los antónimos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-125-opt-a', 'COLMIL-LEN-125', 'A', 'Es cuando una palabra tiene varios significados.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-125-opt-b', 'COLMIL-LEN-125', 'B', 'Palabras con significado y escritura diferente pero con un sonido igual.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-125-opt-c', 'COLMIL-LEN-125', 'C', 'Palabras con significado parecido o igual con una escritura diferente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-125-opt-d', 'COLMIL-LEN-125', 'D', 'Palabras con significado contrario, opuesto y diferente escritura.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-126', 'leng', 'tema-colmil-leng-12', 'colmil-bolivia', 3, 90, '¿Qué son los sinónimos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-126-opt-a', 'COLMIL-LEN-126', 'A', 'Palabras con significado diferente y escritura casi parecida.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-126-opt-b', 'COLMIL-LEN-126', 'B', 'Palabras con significado parecido o igual con una escritura diferente.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-126-opt-c', 'COLMIL-LEN-126', 'C', 'Fonética, fonología, morfología, sintaxis y semántica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-126-opt-d', 'COLMIL-LEN-126', 'D', 'Aquella que depende sintácticamente y semántica de una proposición principal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-127', 'leng', 'tema-colmil-leng-12', 'colmil-bolivia', 3, 90, '¿Qué son los parónimos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-127-opt-a', 'COLMIL-LEN-127', 'A', 'Aquella que depende sintácticamente y semántica de una proposición principal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-127-opt-b', 'COLMIL-LEN-127', 'B', 'Palabras con significado y escritura diferente pero con un sonido igual.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-127-opt-c', 'COLMIL-LEN-127', 'C', 'Palabras con significado contrario, opuesto y diferente escritura.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-127-opt-d', 'COLMIL-LEN-127', 'D', 'Palabras con significado diferente y escritura casi parecida.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-128', 'leng', 'tema-colmil-leng-12', 'colmil-bolivia', 3, 90, '¿Qué son los homógrafos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-128-opt-a', 'COLMIL-LEN-128', 'A', 'Palabras con significado diferente y escritura igual.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-128-opt-b', 'COLMIL-LEN-128', 'B', 'Es cuando una palabra tiene varios significados.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-128-opt-c', 'COLMIL-LEN-128', 'C', 'Aquella que depende sintácticamente y semántica de una proposición principal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-128-opt-d', 'COLMIL-LEN-128', 'D', 'Palabras con significado contrario, opuesto y diferente escritura.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-129', 'leng', 'tema-colmil-leng-12', 'colmil-bolivia', 3, 90, '¿Qué son los homófonos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-129-opt-a', 'COLMIL-LEN-129', 'A', 'Palabras con significado y escritura diferente pero con un sonido igual.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-129-opt-b', 'COLMIL-LEN-129', 'B', 'Palabras con significado contrario, opuesto y diferente escritura.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-129-opt-c', 'COLMIL-LEN-129', 'C', 'Palabras con significado parecido o igual con una escritura diferente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-129-opt-d', 'COLMIL-LEN-129', 'D', 'Aquella que depende sintácticamente y semántica de una proposición principal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-130', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Qué es la sílaba?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-130-opt-a', 'COLMIL-LEN-130', 'A', 'Es una vocal o grupo de letras que se pronuncian en un golpe de voz.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-130-opt-b', 'COLMIL-LEN-130', 'B', 'Monosílaba, bisílaba, trisílaba y polisílaba.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-130-opt-c', 'COLMIL-LEN-130', 'C', 'Palabras agudas (u oxítonas).', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-130-opt-d', 'COLMIL-LEN-130', 'D', 'Mala ubicación de los signos de puntuación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-131', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Cuántas clases de oraciones existen?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-131-opt-a', 'COLMIL-LEN-131', 'A', 'Es la sustitución de los pronombres personales "lo" y "la" (que representa al objeto directo) por "le"', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-131-opt-b', 'COLMIL-LEN-131', 'B', 'La palabra que remplaza, sustituye o va en lugar de un sustantivo anteriormente mencionado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-131-opt-c', 'COLMIL-LEN-131', 'C', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-131-opt-d', 'COLMIL-LEN-131', 'D', 'Existen distintos tipos de oraciones: a) Según la actitud del hablante: Declarativas, admirativas, interrogativas, dubitativas, imperativas y desiderativas. b) Por su predicado: simples y compuestas c) Por la presencia o no de verbo: unimembre y bimembre d) Según la forma del sujeto: Impersonal, personal, activa y pasiva. e) Según el tipo de verbo: transitiva, intransitiva, reflexiva, reciproca, copulativa y predicativa.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-132', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿A qué se refiere el campo semántico?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-132-opt-a', 'COLMIL-LEN-132', 'A', 'Término general que engloba a otro término más específico.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-132-opt-b', 'COLMIL-LEN-132', 'B', 'Es lo que se quiere transmitir, la información.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-132-opt-c', 'COLMIL-LEN-132', 'C', 'El estudio del significado de las palabras.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-132-opt-d', 'COLMIL-LEN-132', 'D', 'La fonética articulatoria', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-133', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es el texto?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-133-opt-a', 'COLMIL-LEN-133', 'A', 'Es divertir y enseñar.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-133-opt-b', 'COLMIL-LEN-133', 'B', 'Conjunto de enunciados que componen un documento escrito.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-133-opt-c', 'COLMIL-LEN-133', 'C', 'Palabras de significado particular que son parte de otra palabra de significado general.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-133-opt-d', 'COLMIL-LEN-133', 'D', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-134', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cuántas y cuáles son las clases de sustantivos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-134-opt-a', 'COLMIL-LEN-134', 'A', 'Existen 12 clases de sustantivo: primitivas, derivadas, simples, compuestas, común, propias, concreto, abstracto, contable, incontable, individual y colectivas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-134-opt-b', 'COLMIL-LEN-134', 'B', 'Indican proximidad o lejanía respecto a las personas que hablan y escuchan.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-134-opt-c', 'COLMIL-LEN-134', 'C', 'Es la clase de verbo cuyo significado denota una acción.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-134-opt-d', 'COLMIL-LEN-134', 'D', 'Lugar, tiempo, modo, causa, cantidad, interrogativos, afirmativos, negación, duda.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-135', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cuáles son los grados del adjetivo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-135-opt-a', 'COLMIL-LEN-135', 'A', 'Positivo, comparativo y superlativo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-135-opt-b', 'COLMIL-LEN-135', 'B', 'Sustantivo colectivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-135-opt-c', 'COLMIL-LEN-135', 'C', 'Los verbos transitivos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-135-opt-d', 'COLMIL-LEN-135', 'D', 'Es la clase de verbo cuyo significado denota una acción.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-136', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Qué es la sílaba tónica?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-136-opt-a', 'COLMIL-LEN-136', 'A', 'En la sílaba débil que tenga elevación de voz.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-136-opt-b', 'COLMIL-LEN-136', 'B', 'La sílaba que lleva la mayor entonación de voz.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-136-opt-c', 'COLMIL-LEN-136', 'C', 'Signos de interrogación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-136-opt-d', 'COLMIL-LEN-136', 'D', 'Palabras agudas (u oxítonas).', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-137', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Qué es la sílaba átona?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-137-opt-a', 'COLMIL-LEN-137', 'A', 'Diptongo Creciente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-137-opt-b', 'COLMIL-LEN-137', 'B', 'Monosílaba, bisílaba, trisílaba y polisílaba.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-137-opt-c', 'COLMIL-LEN-137', 'C', 'Mala ubicación de los signos de puntuación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-137-opt-d', 'COLMIL-LEN-137', 'D', 'La sílaba que no tiene fuerza en su pronunciación.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-138', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la concordancia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-138-opt-a', 'COLMIL-LEN-138', 'A', 'Es divertir y enseñar.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-138-opt-b', 'COLMIL-LEN-138', 'B', 'De llaves, de rayas, de números y de letras, diagramas, barras y desarrollo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-138-opt-c', 'COLMIL-LEN-138', 'C', 'Es una expresión fija cuyo significado no puede deducirse de las palabras que la componen.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-138-opt-d', 'COLMIL-LEN-138', 'D', 'Es la coherencia entre palabras acorde al género y número.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-139', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Qué son los determinantes?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-139-opt-a', 'COLMIL-LEN-139', 'A', 'Los adjetivos calificativos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-139-opt-b', 'COLMIL-LEN-139', 'B', 'En tres formas: superioridad, inferioridad, igualdad', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-139-opt-c', 'COLMIL-LEN-139', 'C', 'Es la clase de verbo cuyo significado denota una acción.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-139-opt-d', 'COLMIL-LEN-139', 'D', 'Son palabras que acompañan al sustantivo para concretarlo y delimitarlo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-140', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Qué es el prefijo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-140-opt-a', 'COLMIL-LEN-140', 'A', 'Son clases de morfemas que permiten crear nuevas palabras o modificar a las mismas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-140-opt-b', 'COLMIL-LEN-140', 'B', 'Parasíntesis, dando lugar a las palabras parasintéticas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-140-opt-c', 'COLMIL-LEN-140', 'C', 'Es la ciencia que describe y clasifica a las palabras recurriendo al monema.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-140-opt-d', 'COLMIL-LEN-140', 'D', 'Afijo que se añade al comienzo de una palabra para formar una palabra derivada.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-141', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Qué es el sufijo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-141-opt-a', 'COLMIL-LEN-141', 'A', 'Afijo que se añade al final de una palabra para formar una palabra derivada.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-141-opt-b', 'COLMIL-LEN-141', 'B', 'Relato o composición literaria en prosa que proporciona una enseñanza o consejo moral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-141-opt-c', 'COLMIL-LEN-141', 'C', 'Es la ciencia que describe y clasifica a las palabras recurriendo al monema.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-141-opt-d', 'COLMIL-LEN-141', 'D', 'Porque el lexema no sufre ninguna modificación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-142', 'leng', 'tema-colmil-leng-12', 'colmil-bolivia', 3, 90, '¿De qué se trata la polisemia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-142-opt-a', 'COLMIL-LEN-142', 'A', 'Palabras con significado diferente y escritura igual.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-142-opt-b', 'COLMIL-LEN-142', 'B', 'Palabras con significado contrario, opuesto y diferente escritura.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-142-opt-c', 'COLMIL-LEN-142', 'C', 'Es cuando una palabra tiene varios significados.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-142-opt-d', 'COLMIL-LEN-142', 'D', 'Fonética, fonología, morfología, sintaxis y semántica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-143', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué son las palabras monosémicas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-143-opt-a', 'COLMIL-LEN-143', 'A', 'Es cuando la palabra solo tiene un significado único.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-143-opt-b', 'COLMIL-LEN-143', 'B', 'Es lo que se quiere transmitir, la información.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-143-opt-c', 'COLMIL-LEN-143', 'C', 'Palabras de significado particular que son parte de otra palabra de significado general.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-143-opt-d', 'COLMIL-LEN-143', 'D', 'Lingüística y antiguamente era la gramática.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-144', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿A qué se dice gentilicios?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-144-opt-a', 'COLMIL-LEN-144', 'A', 'Por dos o más proposiciones.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-144-opt-b', 'COLMIL-LEN-144', 'B', 'Gramática sincrónica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-144-opt-c', 'COLMIL-LEN-144', 'C', 'Las oraciones.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-144-opt-d', 'COLMIL-LEN-144', 'D', 'Indica la procedencia geográfica.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-145', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Qué es la oración unimembre?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-145-opt-a', 'COLMIL-LEN-145', 'A', 'Son las que poseen dos miembros: Sujeto y Predicado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-145-opt-b', 'COLMIL-LEN-145', 'B', 'Error en la sintaxis o en la conjugación verbal que le quitan pureza y exactitud a un idioma.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-145-opt-c', 'COLMIL-LEN-145', 'C', 'Son las que contienen un solo elemento sintáctico: Sujeto o Predicado.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-145-opt-d', 'COLMIL-LEN-145', 'D', 'Los que no tienen un sujeto que realiza la acción.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-146', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Qué es la oración bimembre?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-146-opt-a', 'COLMIL-LEN-146', 'A', 'Son las que poseen dos miembros: Sujeto y Predicado', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-146-opt-b', 'COLMIL-LEN-146', 'B', 'Sustantivas, adjetivas y adverbiales.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-146-opt-c', 'COLMIL-LEN-146', 'C', 'Dos tipos de predicado: Verbal y Nominal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-146-opt-d', 'COLMIL-LEN-146', 'D', 'Aquella que tiene un solo verbo (simple, compuesto o perífrasis verbal)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-147', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Cuántas clases de predicado existen?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-147-opt-a', 'COLMIL-LEN-147', 'A', 'Sustantivas, adjetivas y adverbiales.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-147-opt-b', 'COLMIL-LEN-147', 'B', 'Dos tipos de predicado: Verbal y Nominal.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-147-opt-c', 'COLMIL-LEN-147', 'C', 'Oración principal, oraciones secundarias, coherencia y cohesión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-147-opt-d', 'COLMIL-LEN-147', 'D', 'Los que no tienen un sujeto que realiza la acción.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-148', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cuáles son las clases de verbo que existen?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-148-opt-a', 'COLMIL-LEN-148', 'A', 'Copulativo, predicativo, transitivo, intransitivo, reflexivo, reciproco, impersonal, defectivo, regular, irregular, perífrasis verbal y auxiliares.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-148-opt-b', 'COLMIL-LEN-148', 'B', 'Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-148-opt-c', 'COLMIL-LEN-148', 'C', 'Son palabras que acompañan al sustantivo para concretarlo y delimitarlo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-148-opt-d', 'COLMIL-LEN-148', 'D', 'La palabra que remplaza, sustituye o va en lugar de un sustantivo anteriormente mencionado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-149', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Por qué se le dice verbo regular?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-149-opt-a', 'COLMIL-LEN-149', 'A', 'Morfema flexivo-Desinencias', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-149-opt-b', 'COLMIL-LEN-149', 'B', 'Independientes y dependientes (flexiones y afijos)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-149-opt-c', 'COLMIL-LEN-149', 'C', 'Porque el lexema no sufre ninguna modificación', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-149-opt-d', 'COLMIL-LEN-149', 'D', 'Parasíntesis, dando lugar a las palabras parasintéticas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-150', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Por qué se le dice verbo irregular?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-150-opt-a', 'COLMIL-LEN-150', 'A', 'Para modificar el significado de una palabra y eso permite crear nuevas palabras.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-150-opt-b', 'COLMIL-LEN-150', 'B', 'Porque el lexema sufre una modificación total o parcial', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-150-opt-c', 'COLMIL-LEN-150', 'C', 'Porque el lexema no sufre ninguna modificación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-150-opt-d', 'COLMIL-LEN-150', 'D', 'Parasíntesis, dando lugar a las palabras parasintéticas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-151', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cuándo se dice que es un verbo transitivo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-151-opt-a', 'COLMIL-LEN-151', 'A', 'Oraciones compuestas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-151-opt-b', 'COLMIL-LEN-151', 'B', 'Aquellos que tiene un objeto directo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-151-opt-c', 'COLMIL-LEN-151', 'C', 'Modo subjuntivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-151-opt-d', 'COLMIL-LEN-151', 'D', 'Positivo, comparativo y superlativo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-152', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cuándo se dice que es un verbo intransitivo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-152-opt-a', 'COLMIL-LEN-152', 'A', 'Aquellos que tiene un objeto directo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-152-opt-b', 'COLMIL-LEN-152', 'B', 'A las preposiciones', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-152-opt-c', 'COLMIL-LEN-152', 'C', 'La preposición "a" y "para", actualmente es solo la primera preposición.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-152-opt-d', 'COLMIL-LEN-152', 'D', 'Aquellos que mantienen la acción en sí mismos.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-153', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Qué son los verbos impersonales?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-153-opt-a', 'COLMIL-LEN-153', 'A', 'Los que no tienen un sujeto que realiza la acción.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-153-opt-b', 'COLMIL-LEN-153', 'B', 'Concepto, proposición y palabras de enlace y líneas de conexión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-153-opt-c', 'COLMIL-LEN-153', 'C', 'Dos tipos de predicado: Verbal y Nominal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-153-opt-d', 'COLMIL-LEN-153', 'D', 'Son las que poseen dos miembros: Sujeto y Predicado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-154', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Por qué se dice verbo defectivo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-154-opt-a', 'COLMIL-LEN-154', 'A', 'Oraciones compuestas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-154-opt-b', 'COLMIL-LEN-154', 'B', 'Los que carecen de alguna conjugación.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-154-opt-c', 'COLMIL-LEN-154', 'C', 'Tiempo, persona, modo, aspecto, voz y número.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-154-opt-d', 'COLMIL-LEN-154', 'D', 'Los verbos transitivos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-155', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Por qué se denomina verbo reflexivo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-155-opt-a', 'COLMIL-LEN-155', 'A', 'Oración principal, oraciones secundarias, coherencia y cohesión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-155-opt-b', 'COLMIL-LEN-155', 'B', 'Son las que poseen dos miembros: Sujeto y Predicado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-155-opt-c', 'COLMIL-LEN-155', 'C', 'Acción recae sobre el mismo sujeto que la realiza.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-155-opt-d', 'COLMIL-LEN-155', 'D', 'Sustantivas, adjetivas y adverbiales.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-156', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cuándo se dice que es un verbo recíproco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-156-opt-a', 'COLMIL-LEN-156', 'A', 'Copulativo, predicativo, transitivo, intransitivo, reflexivo, reciproco, impersonal, defectivo, regular, irregular, perífrasis verbal y auxiliares.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-156-opt-b', 'COLMIL-LEN-156', 'B', 'Tiempo, persona, modo, aspecto, voz y número.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-156-opt-c', 'COLMIL-LEN-156', 'C', 'Cuando la acción la realizan varias personas y ellos mismos se benefician recíprocamente.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-156-opt-d', 'COLMIL-LEN-156', 'D', 'Los que carecen de alguna conjugación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-157', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Qué son los verbos copulativos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-157-opt-a', 'COLMIL-LEN-157', 'A', 'Error en la sintaxis o en la conjugación verbal que le quitan pureza y exactitud a un idioma.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-157-opt-b', 'COLMIL-LEN-157', 'B', 'Son las que poseen dos miembros: Sujeto y Predicado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-157-opt-c', 'COLMIL-LEN-157', 'C', 'Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-157-opt-d', 'COLMIL-LEN-157', 'D', 'Son verbos que sirven para conectar al sujeto con su descripción denominado como atributo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-158', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Quiénes son los verbos predicativos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-158-opt-a', 'COLMIL-LEN-158', 'A', 'Es la clase de verbo cuyo significado denota una acción.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-158-opt-b', 'COLMIL-LEN-158', 'B', 'Es un determinante que precisa al sustantivo y concuerda con este en género y número.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-158-opt-c', 'COLMIL-LEN-158', 'C', 'Indican proximidad o lejanía respecto a las personas que hablan y escuchan.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-158-opt-d', 'COLMIL-LEN-158', 'D', 'A las preposiciones', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-159', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué son los hipónimos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-159-opt-a', 'COLMIL-LEN-159', 'A', 'Es la ciencia que estudia cómo se producen y se perciben los sonidos de una lengua.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-159-opt-b', 'COLMIL-LEN-159', 'B', 'Palabras de significado particular que son parte de otra palabra de significado general.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-159-opt-c', 'COLMIL-LEN-159', 'C', 'Es la explicación y desarrollo de un tema seleccionado ante un público que se basa en ciertas reglas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-159-opt-d', 'COLMIL-LEN-159', 'D', 'Es un sistema de signos ordenados en un lenguaje que producen información y significación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-160', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué son los hiperónimos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-160-opt-a', 'COLMIL-LEN-160', 'A', 'El resumen es la exposición breve oral o escrita, de lo esencial de un tema o materia.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-160-opt-b', 'COLMIL-LEN-160', 'B', 'Término general que engloba a otro término más específico.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-160-opt-c', 'COLMIL-LEN-160', 'C', 'Gramática sincrónica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-160-opt-d', 'COLMIL-LEN-160', 'D', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-161', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Qué es la locución?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-161-opt-a', 'COLMIL-LEN-161', 'A', 'Es cualquier problema fisiológico, que sea en el cuerpo del receptor o emisor, que interfiera con la comunicación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-161-opt-b', 'COLMIL-LEN-161', 'B', 'Es la combinación de dos o más palabras que funcionan como una unidad, y cuyo significado no se puede deducir de las palabras que la componen.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-161-opt-c', 'COLMIL-LEN-161', 'C', 'Función apelativa o conativa. (Según funciones del lenguaje) Es quien escucha y decodifica el mensaje. (Dentro de un proceso comunicativo)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-161-opt-d', 'COLMIL-LEN-161', 'D', 'Es quien realiza la acción o de lo que se habla en la oración.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-162', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿En qué consiste el loísmo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-162-opt-a', 'COLMIL-LEN-162', 'A', 'Son: Coordinantes y subordinantes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-162-opt-b', 'COLMIL-LEN-162', 'B', 'Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-162-opt-c', 'COLMIL-LEN-162', 'C', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "lo"', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-162-opt-d', 'COLMIL-LEN-162', 'D', 'Es un determinante que precisa al sustantivo y concuerda con este en género y número.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-163', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿En qué consiste el laísmo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-163-opt-a', 'COLMIL-LEN-163', 'A', 'Tiempo, persona, modo, aspecto, voz y número.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-163-opt-b', 'COLMIL-LEN-163', 'B', 'Es la sustitución de los pronombres personales "lo" y "la" (que representa al objeto directo) por "le"', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-163-opt-c', 'COLMIL-LEN-163', 'C', 'Son palabras que acompañan al sustantivo para concretarlo y delimitarlo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-163-opt-d', 'COLMIL-LEN-163', 'D', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "la"', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-164', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Por qué se denomina Leísmo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-164-opt-a', 'COLMIL-LEN-164', 'A', 'Los que carecen de alguna conjugación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-164-opt-b', 'COLMIL-LEN-164', 'B', 'Es la sustitución de los pronombres personales "lo" y "la" (que representa al objeto directo) por "le"', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-164-opt-c', 'COLMIL-LEN-164', 'C', 'Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-164-opt-d', 'COLMIL-LEN-164', 'D', 'Tiempo, persona, modo, aspecto, voz y número.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-165', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la coherencia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-165-opt-a', 'COLMIL-LEN-165', 'A', 'Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-165-opt-b', 'COLMIL-LEN-165', 'B', 'Son palabras que derivan de otra palabra conocida como primitiva.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-165-opt-c', 'COLMIL-LEN-165', 'C', 'Son proposiciones que están conectadas principalmente por comas "," o puntos y coma ";" o dos puntos (:) y no presentan palabras como nexos de unión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-165-opt-d', 'COLMIL-LEN-165', 'D', 'Para diferenciar el significado y dar entonación en cada palabra.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-166', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la cohesión?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-166-opt-a', 'COLMIL-LEN-166', 'A', 'Uso habitual de dos lenguas indistintamente por parte de un individuo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-166-opt-b', 'COLMIL-LEN-166', 'B', 'Son aquellos en los que, además de informar de un suceso o acontecimiento, el periodista expresa su opinión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-166-opt-c', 'COLMIL-LEN-166', 'C', 'Está asociada a las relaciones que se establecen entre los propios elementos que componen el texto(es decir, las oraciones) y los vínculos que establecen entre sí para asegurar la correcta transmisión del mensaje.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-166-opt-d', 'COLMIL-LEN-166', 'D', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-167', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Por qué se llama oración coordinada?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-167-opt-a', 'COLMIL-LEN-167', 'A', 'Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-167-opt-b', 'COLMIL-LEN-167', 'B', 'Son aquellas que por medio de un nexo coordinante (conjunción) tienen una relación entre dos o más proposiciones independientes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-167-opt-c', 'COLMIL-LEN-167', 'C', 'Son las que contienen un solo elemento sintáctico: Sujeto o Predicado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-167-opt-d', 'COLMIL-LEN-167', 'D', 'Se refieren a un referente anterior, o antecedente, e introducen una proposición subordinada adjetiva de la que forman parte.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-168', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿En qué consiste las oraciones yuxtapuestas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-168-opt-a', 'COLMIL-LEN-168', 'A', 'Son herramientas gráficas para organizar y representar el conocimiento.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-168-opt-b', 'COLMIL-LEN-168', 'B', 'Son proposiciones que están conectadas principalmente por comas "," o puntos y coma ";" o dos puntos (:) y no presentan palabras como nexos de unión.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-168-opt-c', 'COLMIL-LEN-168', 'C', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-168-opt-d', 'COLMIL-LEN-168', 'D', 'Es una expresión fija cuyo significado no puede deducirse de las palabras que la componen.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-169', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Qué es la perífrasis Verbal?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-169-opt-a', 'COLMIL-LEN-169', 'A', 'Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-169-opt-b', 'COLMIL-LEN-169', 'B', 'Lugar, tiempo, modo, causa, cantidad, interrogativos, afirmativos, negación, duda.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-169-opt-c', 'COLMIL-LEN-169', 'C', 'El que nombra o designa: personas, animas, cosas, pensamientos, sentimientos, alimentos e ideales.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-169-opt-d', 'COLMIL-LEN-169', 'D', 'Es una construcción compuesta de al menos dos formas verbales: la primera llamada auxiliar (verbo conjugado) y la otra como verbo principal (un verboide) y pueden tener un nexo entre ellos.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-170', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la aposición?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-170-opt-a', 'COLMIL-LEN-170', 'A', 'Expresa el destinatario o beneficiario de la acción.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-170-opt-b', 'COLMIL-LEN-170', 'B', 'Es el relato de un acontecimiento de actualidad que suscita el interés del público.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-170-opt-c', 'COLMIL-LEN-170', 'C', 'Es una construcción elementos que se encuentra entre comas y donde uno especifica al otro.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-170-opt-d', 'COLMIL-LEN-170', 'D', 'Lengua que una persona adquiere en su entorno familiar y mediante la cual se comunica normalmente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-171', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuándo se da los términos homónimos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-171-opt-a', 'COLMIL-LEN-171', 'A', 'Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-171-opt-b', 'COLMIL-LEN-171', 'B', 'Es una construcción elementos que se encuentra entre comas y donde uno especifica al otro.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-171-opt-c', 'COLMIL-LEN-171', 'C', 'Son palabras que tiene un significado diferente pero pueden tener una escritura o una pronunciación igual.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-171-opt-d', 'COLMIL-LEN-171', 'D', 'Lineal Horizontal, Estructural, de Realce y Lateral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-172', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué son los géneros literarios?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-172-opt-a', 'COLMIL-LEN-172', 'A', 'Consiste en un texto expositivo-argumentativo, normalmente no firmado, que explica, valora y juzga un hecho noticioso de especial importancia.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-172-opt-b', 'COLMIL-LEN-172', 'B', 'Son los distintos grupos o categorías en que podemos clasificar las obras literarias atendiendo a su contenido.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-172-opt-c', 'COLMIL-LEN-172', 'C', 'Es aquel que representa algún episodio o conflicto de la vida de los seres humanos por medio del diálogo de los personajes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-172-opt-d', 'COLMIL-LEN-172', 'D', 'A qué nos referimos cuándo hablamos de un sistema de signos ordenados en un lenguaje que producen información y significación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-173', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué son los géneros periodísticos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-173-opt-a', 'COLMIL-LEN-173', 'A', 'Es lo que se quiere transmitir, la información.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-173-opt-b', 'COLMIL-LEN-173', 'B', 'Son formas de expresión escrita que difieren según las necesidades u objetivos de quien lo hace.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-173-opt-c', 'COLMIL-LEN-173', 'C', 'Es el relato de un acontecimiento de actualidad que suscita el interés del público.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-173-opt-d', 'COLMIL-LEN-173', 'D', 'Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo pequeño.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-174', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuál es el objetivo del género informativo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-174-opt-a', 'COLMIL-LEN-174', 'A', 'Su objetivo es entregar información de actualidad.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-174-opt-b', 'COLMIL-LEN-174', 'B', 'Descriptivo, narrativo, argumentativo, expositivo, dialogado e instructivo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-174-opt-c', 'COLMIL-LEN-174', 'C', 'Uso habitual de dos lenguas indistintamente por parte de un individuo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-174-opt-d', 'COLMIL-LEN-174', 'D', '3 tipos de puntos que son: seguido, aparte y final.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-175', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la lectura?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-175-opt-a', 'COLMIL-LEN-175', 'A', 'Lineal Horizontal, Estructural, de Realce y Lateral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-175-opt-b', 'COLMIL-LEN-175', 'B', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-175-opt-c', 'COLMIL-LEN-175', 'C', 'La semiología es una ciencia que se encarga del estudio de los signos en la vida social.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-175-opt-d', 'COLMIL-LEN-175', 'D', 'Actividad que consiste en construir, descifrar e interpretar el significado de cualquier tipo de signo que nos proporciona conocimiento.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-176', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la exposición académica?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-176-opt-a', 'COLMIL-LEN-176', 'A', 'Es una construcción elementos que se encuentra entre comas y donde uno especifica al otro.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-176-opt-b', 'COLMIL-LEN-176', 'B', 'Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-176-opt-c', 'COLMIL-LEN-176', 'C', 'Variedad de una lengua que se habla en un territorio determinado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-176-opt-d', 'COLMIL-LEN-176', 'D', 'Es la explicación y desarrollo de un tema seleccionado ante un público que se basa en ciertas reglas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-177', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la hoja de vida?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-177-opt-a', 'COLMIL-LEN-177', 'A', '3 tipos de puntos que son: seguido, aparte y final.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-177-opt-b', 'COLMIL-LEN-177', 'B', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-177-opt-c', 'COLMIL-LEN-177', 'C', 'Es aquella obra de arte que se presenta en forma escrita, táctil u oral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-177-opt-d', 'COLMIL-LEN-177', 'D', 'Son palabras con significado contrario/opuesto y escritura diferente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-178', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Qué es la conjugación?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-178-opt-a', 'COLMIL-LEN-178', 'A', 'Son palabras que acompañan al sustantivo para concretarlo y delimitarlo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-178-opt-b', 'COLMIL-LEN-178', 'B', 'Son las formas no personales del verbo: infinitivo, gerundio y participio.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-178-opt-c', 'COLMIL-LEN-178', 'C', 'Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-178-opt-d', 'COLMIL-LEN-178', 'D', 'Cuando la acción la realizan varias personas y ellos mismos se benefician recíprocamente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-179', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Qué son los verbos de régimen?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-179-opt-a', 'COLMIL-LEN-179', 'A', 'Son una variante de los verbos transitivos que requieren un complemento obligatorio que va introducido por una preposición.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-179-opt-b', 'COLMIL-LEN-179', 'B', 'Aquellos que mantienen la acción en sí mismos.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-179-opt-c', 'COLMIL-LEN-179', 'C', 'Copulativo, predicativo, transitivo, intransitivo, reflexivo, reciproco, impersonal, defectivo, regular, irregular, perífrasis verbal y auxiliares.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-179-opt-d', 'COLMIL-LEN-179', 'D', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "la"', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-180', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cómo se llama a la categoría gramatical invariable que sirve de enlace para las oraciones y frases?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-180-opt-a', 'COLMIL-LEN-180', 'A', 'Son: Coordinantes y subordinantes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-180-opt-b', 'COLMIL-LEN-180', 'B', 'Adverbios', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-180-opt-c', 'COLMIL-LEN-180', 'C', 'Conjunción', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-180-opt-d', 'COLMIL-LEN-180', 'D', 'Modo subjuntivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-181', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cuáles son los dos tipos de conjunciones?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-181-opt-a', 'COLMIL-LEN-181', 'A', 'Oraciones compuestas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-181-opt-b', 'COLMIL-LEN-181', 'B', 'Aquellos que tiene un objeto directo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-181-opt-c', 'COLMIL-LEN-181', 'C', 'Son: Coordinantes y subordinantes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-181-opt-d', 'COLMIL-LEN-181', 'D', 'Es la clase de verbo cuyo significado denota una acción.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-182', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Para qué sirven los prefijos y sufijos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-182-opt-a', 'COLMIL-LEN-182', 'A', 'Es la ciencia que describe y clasifica a las palabras recurriendo al monema.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-182-opt-b', 'COLMIL-LEN-182', 'B', 'Independientes y dependientes (flexiones y afijos)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-182-opt-c', 'COLMIL-LEN-182', 'C', 'Para modificar el significado de una palabra y eso permite crear nuevas palabras.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-182-opt-d', 'COLMIL-LEN-182', 'D', 'Morfema flexivo-Desinencias', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-183', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Qué es la monografía?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-183-opt-a', 'COLMIL-LEN-183', 'A', 'Es un documento escrito que tiene la función de informar de forma argumentativa sobre un tema.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-183-opt-b', 'COLMIL-LEN-183', 'B', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-183-opt-c', 'COLMIL-LEN-183', 'C', 'Alterna las acciones. Utiliza siempre dos conjunciones: bien /bien, unas /otras, ora /ora, etc.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-183-opt-d', 'COLMIL-LEN-183', 'D', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-184', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál es la función de la monografía?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-184-opt-a', 'COLMIL-LEN-184', 'A', 'Es el medio por el cual se envía el mensaje.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-184-opt-b', 'COLMIL-LEN-184', 'B', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-184-opt-c', 'COLMIL-LEN-184', 'C', 'Son las que afirman o niegan.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-184-opt-d', 'COLMIL-LEN-184', 'D', 'Es quien realiza la acción o de lo que se habla en la oración.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-185', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Qué es la oración compuesta?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-185-opt-a', 'COLMIL-LEN-185', 'A', 'El dequeísmo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-185-opt-b', 'COLMIL-LEN-185', 'B', 'Sustantivas, adjetivas y adverbiales.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-185-opt-c', 'COLMIL-LEN-185', 'C', 'Dos tipos de predicado: Verbal y Nominal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-185-opt-d', 'COLMIL-LEN-185', 'D', 'Aquella que tiene dos o más verbos.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-186', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuáles son los modos como accidentes gramaticales y en cuántos se dividen?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-186-opt-a', 'COLMIL-LEN-186', 'A', 'Modo indicativo (10), subjuntivo (6) e imperativo (1).', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-186-opt-b', 'COLMIL-LEN-186', 'B', 'Es un conjunto de letras orales o escritas que tiene significado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-186-opt-c', 'COLMIL-LEN-186', 'C', 'Término general que engloba a otro término más específico.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-186-opt-d', 'COLMIL-LEN-186', 'D', 'Es una palabra o frase que se toma de otro idioma.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-187', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Qué son las interjecciones?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-187-opt-a', 'COLMIL-LEN-187', 'A', 'Es una combinación de palabras que desempeña alguna función sintáctica dentro de la oración.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-187-opt-b', 'COLMIL-LEN-187', 'B', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-187-opt-c', 'COLMIL-LEN-187', 'C', 'Son oraciones excluyentes que son separadas por la conjunción disyuntiva', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-187-opt-d', 'COLMIL-LEN-187', 'D', 'Sintácticamente funciona como oración independiente con significado completo. Morfológicamente es invariable y suele ir entre signos de exclamación y semánticamente expresa sentimientos muy vivos.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-188', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Qué estudia la gramática?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-188-opt-a', 'COLMIL-LEN-188', 'A', 'Aquella que tiene un solo verbo (simple, compuesto o perífrasis verbal)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-188-opt-b', 'COLMIL-LEN-188', 'B', 'Es el estudio de las reglas y principios de una lengua que rigen la forma de usar y organizar palabras en una oración.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-188-opt-c', 'COLMIL-LEN-188', 'C', 'Concepto, proposición y palabras de enlace y líneas de conexión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-188-opt-d', 'COLMIL-LEN-188', 'D', 'Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-189', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cuál es la categoría gramatical que expresa las cualidades de los sustantivos a los que se refiere, acompaña al sustantivo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-189-opt-a', 'COLMIL-LEN-189', 'A', 'Los adjetivos calificativos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-189-opt-b', 'COLMIL-LEN-189', 'B', 'Los que carecen de alguna conjugación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-189-opt-c', 'COLMIL-LEN-189', 'C', 'Pronombres reflexivos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-189-opt-d', 'COLMIL-LEN-189', 'D', 'Adjetivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-190', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuáles son los tipos de género periodístico?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-190-opt-a', 'COLMIL-LEN-190', 'A', 'Son: informativo, opinión, interpretativo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-190-opt-b', 'COLMIL-LEN-190', 'B', 'Son aquellos que hablan de algo que conocemos y podemos identificar.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-190-opt-c', 'COLMIL-LEN-190', 'C', 'Para diferenciar el significado y dar entonación en cada palabra.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-190-opt-d', 'COLMIL-LEN-190', 'D', 'Gramática sincrónica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-191', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la redacción?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-191-opt-a', 'COLMIL-LEN-191', 'A', 'Es aquella obra de arte que se presenta en forma escrita, táctil u oral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-191-opt-b', 'COLMIL-LEN-191', 'B', 'Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-191-opt-c', 'COLMIL-LEN-191', 'C', 'Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-191-opt-d', 'COLMIL-LEN-191', 'D', 'Son palabras que tiene un significado diferente pero pueden tener una escritura o una pronunciación igual.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-192', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuál es la finalidad del género de opinión dentro de los géneros periodísticos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-192-opt-a', 'COLMIL-LEN-192', 'A', 'Expresar el punto de vista de quién escribe, que interpreta y comenta la realidad, evalúa las circunstancias en que se han producido los hechos, y expresa juicios sobre los motivos y sobre las consecuencias que puedan derivarse de ellas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-192-opt-b', 'COLMIL-LEN-192', 'B', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-192-opt-c', 'COLMIL-LEN-192', 'C', 'Es un diagrama usado para representar palabras, ideas, tareas, dibujos, u otros conceptos ligados y dispuestos radialmente alrededor de una palabra clave o de una idea central. Utiliza colores e imágenes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-192-opt-d', 'COLMIL-LEN-192', 'D', 'Estudia el conjunto de reglas que rigen a un idioma o lengua en un momento concreto de su evolución.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-193', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuáles son los géneros de opinión?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-193-opt-a', 'COLMIL-LEN-193', 'A', 'Es una palabra o frase que se toma de otro idioma.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-193-opt-b', 'COLMIL-LEN-193', 'B', 'El editorial, el artículo de opinión, y sus modalidades el comentario o la columna, la crítica y las cartas al director.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-193-opt-c', 'COLMIL-LEN-193', 'C', 'Expresa el destinatario o beneficiario de la acción.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-193-opt-d', 'COLMIL-LEN-193', 'D', 'Abreviatura formada por las letras iniciales de una frase o de una expresión que son normalmente nombres de instituciones, empresas, etc.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-194', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿A qué se refiere el género interpretativo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-194-opt-a', 'COLMIL-LEN-194', 'A', 'Es la ciencia que estudia cómo se producen y se perciben los sonidos de una lengua.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-194-opt-b', 'COLMIL-LEN-194', 'B', 'Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-194-opt-c', 'COLMIL-LEN-194', 'C', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-194-opt-d', 'COLMIL-LEN-194', 'D', 'Son aquellos en los que, además de informar de un suceso o acontecimiento, el periodista expresa su opinión.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-195', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la noticia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-195-opt-a', 'COLMIL-LEN-195', 'A', 'Son palabras que no deriva de ninguna otra palabra.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-195-opt-b', 'COLMIL-LEN-195', 'B', 'Palabras compuestas y palabras simples.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-195-opt-c', 'COLMIL-LEN-195', 'C', 'Lineal Horizontal, Estructural, de Realce y Lateral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-195-opt-d', 'COLMIL-LEN-195', 'D', 'Es el relato de un acontecimiento de actualidad que suscita el interés del público.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-196', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuáles son las funciones que cumple la crítica?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-196-opt-a', 'COLMIL-LEN-196', 'A', 'Es el medio por el cual se envía el mensaje.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-196-opt-b', 'COLMIL-LEN-196', 'B', 'Separa dos párrafos distintos de contenidos diferentes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-196-opt-c', 'COLMIL-LEN-196', 'C', 'Convencer o persuadir al receptor para que actúe de una manera determinada.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-196-opt-d', 'COLMIL-LEN-196', 'D', 'La crítica periodística cumple tres funciones simultáneas: informa, orienta y educa a los lectores.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-197', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Con que otro nombre se lo conoce al acento diacrítico?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-197-opt-a', 'COLMIL-LEN-197', 'A', 'Hiato o Adiptongo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-197-opt-b', 'COLMIL-LEN-197', 'B', 'Sílaba Tónica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-197-opt-c', 'COLMIL-LEN-197', 'C', 'Acento distinto', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-197-opt-d', 'COLMIL-LEN-197', 'D', 'Virgulilla', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-198', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Cuál es el otro nombre con el que se lo conoce al acento prosódico?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-198-opt-a', 'COLMIL-LEN-198', 'A', 'Signos de interrogación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-198-opt-b', 'COLMIL-LEN-198', 'B', 'Acento Tónico, Intensidad o Arsis.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-198-opt-c', 'COLMIL-LEN-198', 'C', 'Esdrújulas y sobreesdrújulas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-198-opt-d', 'COLMIL-LEN-198', 'D', 'Palabras agudas (u oxítonas).', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-199', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuáles son los tipos de signos que existen?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-199-opt-a', 'COLMIL-LEN-199', 'A', 'Las oraciones.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-199-opt-b', 'COLMIL-LEN-199', 'B', 'Parasintéticas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-199-opt-c', 'COLMIL-LEN-199', 'C', 'Indicio, icono y símbolo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-199-opt-d', 'COLMIL-LEN-199', 'D', 'Homógrafas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-200', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuál es el modo que expresa la acción en forma de ruego o mandato?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-200-opt-a', 'COLMIL-LEN-200', 'A', 'Palabras compuestas y palabras simples.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-200-opt-b', 'COLMIL-LEN-200', 'B', 'Homógrafas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-200-opt-c', 'COLMIL-LEN-200', 'C', 'Modo Imperativo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-200-opt-d', 'COLMIL-LEN-200', 'D', 'Significado claro y directo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-201', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cuál es el modo del verbo que expresa la acción como deseo y posibilidad?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-201-opt-a', 'COLMIL-LEN-201', 'A', 'Aquellos que tiene un objeto directo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-201-opt-b', 'COLMIL-LEN-201', 'B', 'Adjetivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-201-opt-c', 'COLMIL-LEN-201', 'C', 'Sustantivo colectivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-201-opt-d', 'COLMIL-LEN-201', 'D', 'Modo subjuntivo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-202', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿A qué se denomina palabras juntas y separadas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-202-opt-a', 'COLMIL-LEN-202', 'A', 'Por dos o más proposiciones.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-202-opt-b', 'COLMIL-LEN-202', 'B', 'Palabras compuestas y palabras simples.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-202-opt-c', 'COLMIL-LEN-202', 'C', 'Expresa el destinatario o beneficiario de la acción.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-202-opt-d', 'COLMIL-LEN-202', 'D', 'Es divertir y enseñar.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-203', 'leng', 'tema-colmil-leng-12', 'colmil-bolivia', 3, 90, '¿Qué es una oración subordinada?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-203-opt-a', 'COLMIL-LEN-203', 'A', 'Fonética, fonología, morfología, sintaxis y semántica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-203-opt-b', 'COLMIL-LEN-203', 'B', 'Aquella que depende sintácticamente y semántica de una proposición principal.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-203-opt-c', 'COLMIL-LEN-203', 'C', 'Palabras con significado diferente y escritura casi parecida.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-203-opt-d', 'COLMIL-LEN-203', 'D', 'Palabras con significado contrario, opuesto y diferente escritura.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-204', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuáles son los tipos de textos existentes?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-204-opt-a', 'COLMIL-LEN-204', 'A', 'Lengua que una persona adquiere en su entorno familiar y mediante la cual se comunica normalmente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-204-opt-b', 'COLMIL-LEN-204', 'B', 'Descriptivo, narrativo, argumentativo, expositivo, dialogado e instructivo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-204-opt-c', 'COLMIL-LEN-204', 'C', 'Palabra o expresión más suave o decorosa con que se sustituye otra considerada tabú, de mal gusto, grosera o demasiado franca.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-204-opt-d', 'COLMIL-LEN-204', 'D', 'Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-205', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, 'Las palabras "de, con, en, por, para, entre" ¿a qué categoría gramatical pertenecen?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-205-opt-a', 'COLMIL-LEN-205', 'A', 'A las preposiciones', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-205-opt-b', 'COLMIL-LEN-205', 'B', 'Sustantivo colectivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-205-opt-c', 'COLMIL-LEN-205', 'C', 'Positivo, comparativo y superlativo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-205-opt-d', 'COLMIL-LEN-205', 'D', 'Modo subjuntivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-206', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Qué función cumple el sujeto?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-206-opt-a', 'COLMIL-LEN-206', 'A', 'La función copulativa es la de unir dos o más proposiciones con conjunción coordinantes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-206-opt-b', 'COLMIL-LEN-206', 'B', 'Es quien realiza la acción o de lo que se habla en la oración.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-206-opt-c', 'COLMIL-LEN-206', 'C', 'Las barreras en el proceso de comunicación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-206-opt-d', 'COLMIL-LEN-206', 'D', 'Separa dos párrafos distintos de contenidos diferentes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-207', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Qué función cumple el predicado?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-207-opt-a', 'COLMIL-LEN-207', 'A', 'Es la acción (el verbo) realizada por el sujeto y otorga información completa de una ida a través de sus complementos (directo, indirecto, agente, atributo, de régimen, predicativo y circunstancial).', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-207-opt-b', 'COLMIL-LEN-207', 'B', 'Es cualquier problema fisiológico, que sea en el cuerpo del receptor o emisor, que interfiera con la comunicación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-207-opt-c', 'COLMIL-LEN-207', 'C', 'Es quien realiza la acción o de lo que se habla en la oración.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-207-opt-d', 'COLMIL-LEN-207', 'D', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-208', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué son las palabras tabú?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-208-opt-a', 'COLMIL-LEN-208', 'A', 'Es cuando la palabra solo tiene un significado único.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-208-opt-b', 'COLMIL-LEN-208', 'B', 'Son palabras moralmente inaceptables por una sociedad o religión.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-208-opt-c', 'COLMIL-LEN-208', 'C', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-208-opt-d', 'COLMIL-LEN-208', 'D', 'Es una palabra o frase que se toma de otro idioma.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-209', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Quiénes pueden llegar a formar el complemento directo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-209-opt-a', 'COLMIL-LEN-209', 'A', 'Los verbos transitivos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-209-opt-b', 'COLMIL-LEN-209', 'B', 'Aquellos que mantienen la acción en sí mismos.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-209-opt-c', 'COLMIL-LEN-209', 'C', 'Pronombres reflexivos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-209-opt-d', 'COLMIL-LEN-209', 'D', 'Adjetivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-210', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Qué es el enunciado?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-210-opt-a', 'COLMIL-LEN-210', 'A', 'O proposición es un conjunto organizado de palabras que expresan juntas una oración de idea completa.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-210-opt-b', 'COLMIL-LEN-210', 'B', 'Acción recae sobre el mismo sujeto que la realiza.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-210-opt-c', 'COLMIL-LEN-210', 'C', 'Error en la sintaxis o en la conjugación verbal que le quitan pureza y exactitud a un idioma.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-210-opt-d', 'COLMIL-LEN-210', 'D', 'Son aquellas que por medio de un nexo coordinante (conjunción) tienen una relación entre dos o más proposiciones independientes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-211', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál es la función de la oración copulativa?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-211-opt-a', 'COLMIL-LEN-211', 'A', 'Es la comunicación Humana a través del lenguaje.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-211-opt-b', 'COLMIL-LEN-211', 'B', 'Es el medio por el cual se envía el mensaje.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-211-opt-c', 'COLMIL-LEN-211', 'C', 'La función copulativa es la de unir dos o más proposiciones con conjunción coordinantes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-211-opt-d', 'COLMIL-LEN-211', 'D', 'Función apelativa o conativa. (Según funciones del lenguaje) Es quien escucha y decodifica el mensaje. (Dentro de un proceso comunicativo)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-212', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál es la función de la oración disyuntiva?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-212-opt-a', 'COLMIL-LEN-212', 'A', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-212-opt-b', 'COLMIL-LEN-212', 'B', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-212-opt-c', 'COLMIL-LEN-212', 'C', 'Es un documento escrito que tiene la función de informar de forma argumentativa sobre un tema.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-212-opt-d', 'COLMIL-LEN-212', 'D', 'Son oraciones excluyentes que son separadas por la conjunción disyuntiva', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-213', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál es la función de la oración distributiva?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-213-opt-a', 'COLMIL-LEN-213', 'A', 'Alterna las acciones. Utiliza siempre dos conjunciones: bien /bien, unas /otras, ora /ora, etc.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-213-opt-b', 'COLMIL-LEN-213', 'B', 'Es un documento escrito que tiene la función de informar de forma argumentativa sobre un tema.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-213-opt-c', 'COLMIL-LEN-213', 'C', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-213-opt-d', 'COLMIL-LEN-213', 'D', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-214', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál es la función de la oración consecutiva?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-214-opt-a', 'COLMIL-LEN-214', 'A', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-214-opt-b', 'COLMIL-LEN-214', 'B', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-214-opt-c', 'COLMIL-LEN-214', 'C', 'Significante (forma física/escritura) y el significado (definición o imagen)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-214-opt-d', 'COLMIL-LEN-214', 'D', 'Separa dos párrafos distintos de contenidos diferentes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-215', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuántas categorías gramaticales existen?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-215-opt-a', 'COLMIL-LEN-215', 'A', 'Indicio, icono y símbolo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-215-opt-b', 'COLMIL-LEN-215', 'B', 'La jerga', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-215-opt-c', 'COLMIL-LEN-215', 'C', 'Nueve', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-215-opt-d', 'COLMIL-LEN-215', 'D', 'I, u', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-216', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cómo se presenta el adjetivo en grado comparativo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-216-opt-a', 'COLMIL-LEN-216', 'A', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "lo"', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-216-opt-b', 'COLMIL-LEN-216', 'B', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "la"', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-216-opt-c', 'COLMIL-LEN-216', 'C', 'En tres formas: superioridad, inferioridad, igualdad', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-216-opt-d', 'COLMIL-LEN-216', 'D', 'Aquellos que mantienen la acción en sí mismos.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-217', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Qué signo de puntuación incorpora información complementaria como los paréntesis?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-217-opt-a', 'COLMIL-LEN-217', 'A', 'Diptongo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-217-opt-b', 'COLMIL-LEN-217', 'B', 'Virgulilla', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-217-opt-c', 'COLMIL-LEN-217', 'C', 'Tilde', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-217-opt-d', 'COLMIL-LEN-217', 'D', 'La coma', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-218', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Qué es la oración simple?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-218-opt-a', 'COLMIL-LEN-218', 'A', 'Aquella que tiene un solo verbo (simple, compuesto o perífrasis verbal)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-218-opt-b', 'COLMIL-LEN-218', 'B', 'Es el complemento que realiza la acción desde el predicado, generalmente se encuentran en oraciones en voz pasiva.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-218-opt-c', 'COLMIL-LEN-218', 'C', 'Concepto, proposición y palabras de enlace y líneas de conexión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-218-opt-d', 'COLMIL-LEN-218', 'D', 'Sustantivas, adjetivas y adverbiales.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-219', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es le grafema?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-219-opt-a', 'COLMIL-LEN-219', 'A', 'Conjunto de enunciados que componen un documento escrito.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-219-opt-b', 'COLMIL-LEN-219', 'B', 'Son palabras que derivan de otra palabra conocida como primitiva.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-219-opt-c', 'COLMIL-LEN-219', 'C', 'Unidad mínima e indivisible de la escritura de una lengua.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-219-opt-d', 'COLMIL-LEN-219', 'D', 'Variedad de una lengua que se habla en un territorio determinado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-220', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es el diccionario?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-220-opt-a', 'COLMIL-LEN-220', 'A', 'Estudia el conjunto de reglas que rigen a un idioma o lengua en un momento concreto de su evolución.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-220-opt-b', 'COLMIL-LEN-220', 'B', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-220-opt-c', 'COLMIL-LEN-220', 'C', 'Obra de consulta en que se recoge y se define o traduce, generalmente en orden alfabético, un conjunto de palabras de una o más lenguas o de una materia determinada.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-220-opt-d', 'COLMIL-LEN-220', 'D', 'Es cuando la palabra solo tiene un significado único.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-221', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué se entiende por obra literaria?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-221-opt-a', 'COLMIL-LEN-221', 'A', 'Son palabras que no deriva de ninguna otra palabra.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-221-opt-b', 'COLMIL-LEN-221', 'B', 'Es una unidad comunicativa formada por un conjunto de oraciones secuenciales que trata un mismo tema.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-221-opt-c', 'COLMIL-LEN-221', 'C', 'Palabras compuestas y palabras simples.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-221-opt-d', 'COLMIL-LEN-221', 'D', 'Es aquella obra de arte que se presenta en forma escrita, táctil u oral.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-222', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la narración?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-222-opt-a', 'COLMIL-LEN-222', 'A', 'Es destacar, resaltar las ideas o palabras esenciales de un texto.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-222-opt-b', 'COLMIL-LEN-222', 'B', 'Término general que engloba a otro término más específico.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-222-opt-c', 'COLMIL-LEN-222', 'C', 'Es el significado o definición comprensiva de un término no directo pero asociado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-222-opt-d', 'COLMIL-LEN-222', 'D', 'Relato oral o escrito en el que se cuenta algo que ha sucedido realmente, hechos o historias ficticias.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-223', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿El párrafo que contiene una idea con la que se busca convencer al receptor sobre algo que niega o afirma se llama?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-223-opt-a', 'COLMIL-LEN-223', 'A', 'Concluye un texto.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-223-opt-b', 'COLMIL-LEN-223', 'B', 'Son las que afirman o niegan.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-223-opt-c', 'COLMIL-LEN-223', 'C', 'Es el contexto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-223-opt-d', 'COLMIL-LEN-223', 'D', 'Argumentativo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-224', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la leyenda?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-224-opt-a', 'COLMIL-LEN-224', 'A', 'Palabras con escritura diferente y mismo significado. Puerco/cerdo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-224-opt-b', 'COLMIL-LEN-224', 'B', 'El resumen es la exposición breve oral o escrita, de lo esencial de un tema o materia.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-224-opt-c', 'COLMIL-LEN-224', 'C', 'Es un sistema de signos ordenados en un lenguaje que producen información y significación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-224-opt-d', 'COLMIL-LEN-224', 'D', 'Narración popular que cuenta un hecho real o fabuloso adornado con elementos fantásticos o maravillosos del folclore, que en su origen se transmitía de forma oral.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-225', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Qué es la fábula?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-225-opt-a', 'COLMIL-LEN-225', 'A', 'Porque el lexema sufre una modificación total o parcial', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-225-opt-b', 'COLMIL-LEN-225', 'B', 'Porque el lexema no sufre ninguna modificación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-225-opt-c', 'COLMIL-LEN-225', 'C', 'Relato o composición literaria en prosa que proporciona una enseñanza o consejo moral.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-225-opt-d', 'COLMIL-LEN-225', 'D', 'Afijo que se añade al comienzo de una palabra para formar una palabra derivada.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-226', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Con que finalidad nace la fábula?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-226-opt-a', 'COLMIL-LEN-226', 'A', 'Es divertir y enseñar.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-226-opt-b', 'COLMIL-LEN-226', 'B', 'Del, al', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-226-opt-c', 'COLMIL-LEN-226', 'C', 'Por dos o más proposiciones.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-226-opt-d', 'COLMIL-LEN-226', 'D', 'Proceso cognitivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-227', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es el ensayo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-227-opt-a', 'COLMIL-LEN-227', 'A', 'Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-227-opt-b', 'COLMIL-LEN-227', 'B', 'Es un conjunto de letras orales o escritas que tiene significado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-227-opt-c', 'COLMIL-LEN-227', 'C', 'Es el sistema a través del cual el hombre o los animales comunican sus sentimientos e ideas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-227-opt-d', 'COLMIL-LEN-227', 'D', 'Son aquellos que hablan de algo que conocemos y podemos identificar.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-228', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Qué es la poesía?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-228-opt-a', 'COLMIL-LEN-228', 'A', 'Parasíntesis, dando lugar a las palabras parasintéticas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-228-opt-b', 'COLMIL-LEN-228', 'B', 'Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo más grande.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-228-opt-c', 'COLMIL-LEN-228', 'C', 'Son clases de morfemas que permiten crear nuevas palabras o modificar a las mismas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-228-opt-d', 'COLMIL-LEN-228', 'D', 'Composición literaria que se concibe como expresión artística de la belleza por medio de la palabra, en especial aquella que está sujeta a la medida y rima del verso.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-229', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la connotación?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-229-opt-a', 'COLMIL-LEN-229', 'A', 'Son los distintos grupos o categorías en que podemos clasificar las obras literarias atendiendo a su contenido.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-229-opt-b', 'COLMIL-LEN-229', 'B', 'Abreviatura formada por las letras iniciales de una frase o de una expresión que son normalmente nombres de instituciones, empresas, etc.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-229-opt-c', 'COLMIL-LEN-229', 'C', 'Es el significado o definición comprensiva de un término no directo pero asociado.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-229-opt-d', 'COLMIL-LEN-229', 'D', 'El estudio del significado de las palabras.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-230', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la denotación?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-230-opt-a', 'COLMIL-LEN-230', 'A', 'Indica la procedencia geográfica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-230-opt-b', 'COLMIL-LEN-230', 'B', 'Del, al', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-230-opt-c', 'COLMIL-LEN-230', 'C', 'Gramática sincrónica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-230-opt-d', 'COLMIL-LEN-230', 'D', 'Significado claro y directo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-231', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, 'Las palabras: terco y manso ¿Son sinónimas o antónimas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-231-opt-a', 'COLMIL-LEN-231', 'A', 'Indica la procedencia geográfica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-231-opt-b', 'COLMIL-LEN-231', 'B', 'Las oraciones.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-231-opt-c', 'COLMIL-LEN-231', 'C', 'Antónimas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-231-opt-d', 'COLMIL-LEN-231', 'D', 'a, e, o', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-232', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, 'Indique la clasificación de las palabras según el número de sílabas.', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-232-opt-a', 'COLMIL-LEN-232', 'A', 'Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-232-opt-b', 'COLMIL-LEN-232', 'B', 'Hiato o Adiptongo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-232-opt-c', 'COLMIL-LEN-232', 'C', 'Monosílaba, bisílaba, trisílaba y polisílaba.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-232-opt-d', 'COLMIL-LEN-232', 'D', 'La sílaba que no tiene fuerza en su pronunciación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-233', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Qué es el diptongo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-233-opt-a', 'COLMIL-LEN-233', 'A', 'Es una vocal o grupo de letras que se pronuncian en un golpe de voz.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-233-opt-b', 'COLMIL-LEN-233', 'B', 'Signos de interrogación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-233-opt-c', 'COLMIL-LEN-233', 'C', 'Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-233-opt-d', 'COLMIL-LEN-233', 'D', 'Son dos vocales juntas pronunciadas en una misma silaba.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-234', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Qué es un Atriptongo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-234-opt-a', 'COLMIL-LEN-234', 'A', 'Son dos vocales juntas pronunciadas en una misma silaba.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-234-opt-b', 'COLMIL-LEN-234', 'B', 'La sílaba que lleva la mayor entonación de voz.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-234-opt-c', 'COLMIL-LEN-234', 'C', 'Son tres vocales juntas pronunciadas en diferentes sílabas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-234-opt-d', 'COLMIL-LEN-234', 'D', 'Signos de interrogación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-235', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué son las palabras homólogas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-235-opt-a', 'COLMIL-LEN-235', 'A', 'Término general que engloba a otro término más específico.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-235-opt-b', 'COLMIL-LEN-235', 'B', 'Para diferenciar el significado y dar entonación en cada palabra.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-235-opt-c', 'COLMIL-LEN-235', 'C', 'El resumen es la exposición breve oral o escrita, de lo esencial de un tema o materia.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-235-opt-d', 'COLMIL-LEN-235', 'D', 'Palabras con escritura diferente y mismo significado. Puerco/cerdo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-236', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Qué son los pronombres posesivos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-236-opt-a', 'COLMIL-LEN-236', 'A', 'Los adjetivos calificativos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-236-opt-b', 'COLMIL-LEN-236', 'B', 'Es la sustitución de los pronombres personales "lo" y "la" (que representa al objeto directo) por "le"', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-236-opt-c', 'COLMIL-LEN-236', 'C', 'Indican si el objeto pertenece a una o varias personas que se llaman poseedores.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-236-opt-d', 'COLMIL-LEN-236', 'D', 'Indican proximidad o lejanía respecto a las personas que hablan y escuchan.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-237', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Qué son los pronombres demostrativos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-237-opt-a', 'COLMIL-LEN-237', 'A', 'Lugar, tiempo, modo, causa, cantidad, interrogativos, afirmativos, negación, duda.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-237-opt-b', 'COLMIL-LEN-237', 'B', 'Es la sustitución de los pronombres personales "lo" y "la" (que representa al objeto directo) por "le"', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-237-opt-c', 'COLMIL-LEN-237', 'C', 'Cuando la acción la realizan varias personas y ellos mismos se benefician recíprocamente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-237-opt-d', 'COLMIL-LEN-237', 'D', 'Indican proximidad o lejanía respecto a las personas que hablan y escuchan.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-238', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Qué son los pronombres relativos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-238-opt-a', 'COLMIL-LEN-238', 'A', 'Son aquellas que por medio de un nexo coordinante (conjunción) tienen una relación entre dos o más proposiciones independientes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-238-opt-b', 'COLMIL-LEN-238', 'B', 'Es el estudio de las reglas y principios de una lengua que rigen la forma de usar y organizar palabras en una oración.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-238-opt-c', 'COLMIL-LEN-238', 'C', 'Se refieren a un referente anterior, o antecedente, e introducen una proposición subordinada adjetiva de la que forman parte.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-238-opt-d', 'COLMIL-LEN-238', 'D', 'Concepto, proposición y palabras de enlace y líneas de conexión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-239', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Qué son los pronombres indefinidos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-239-opt-a', 'COLMIL-LEN-239', 'A', 'Es un determinante que precisa al sustantivo y concuerda con este en género y número.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-239-opt-b', 'COLMIL-LEN-239', 'B', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "lo"', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-239-opt-c', 'COLMIL-LEN-239', 'C', 'Señalan a personas o cosas de forma imprecisa o vaga, pues son difíciles de limitar o precisar con exactitud.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-239-opt-d', 'COLMIL-LEN-239', 'D', 'Son: Coordinantes y subordinantes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-240', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿A qué se denominan los accidentes del verbo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-240-opt-a', 'COLMIL-LEN-240', 'A', 'A las preposiciones', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-240-opt-b', 'COLMIL-LEN-240', 'B', 'Adjetivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-240-opt-c', 'COLMIL-LEN-240', 'C', 'Oraciones compuestas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-240-opt-d', 'COLMIL-LEN-240', 'D', 'A las desinencias.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-241', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Qué es el hipérbaton?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-241-opt-a', 'COLMIL-LEN-241', 'A', 'Los que no tienen un sujeto que realiza la acción.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-241-opt-b', 'COLMIL-LEN-241', 'B', 'Son las que poseen dos miembros: Sujeto y Predicado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-241-opt-c', 'COLMIL-LEN-241', 'C', 'Figura retórica de construcción que consiste en la alteración del orden sintáctico que se considera habitual y lógico de las palabras de una oración.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-241-opt-d', 'COLMIL-LEN-241', 'D', 'Aquella que tiene un solo verbo (simple, compuesto o perífrasis verbal)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-242', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es el complemento indirecto?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-242-opt-a', 'COLMIL-LEN-242', 'A', 'Para diferenciar el significado y dar entonación en cada palabra.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-242-opt-b', 'COLMIL-LEN-242', 'B', 'Expresa el destinatario o beneficiario de la acción.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-242-opt-c', 'COLMIL-LEN-242', 'C', 'Proceso cognitivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-242-opt-d', 'COLMIL-LEN-242', 'D', 'El estudio del significado de las palabras.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-243', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cuáles son las preposiciones por las que va acompañada el complemento indirecto?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-243-opt-a', 'COLMIL-LEN-243', 'A', 'Tiempo, persona, modo, aspecto, voz y número.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-243-opt-b', 'COLMIL-LEN-243', 'B', 'Aquellos que mantienen la acción en sí mismos.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-243-opt-c', 'COLMIL-LEN-243', 'C', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "lo"', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-243-opt-d', 'COLMIL-LEN-243', 'D', 'La preposición "a" y "para", actualmente es solo la primera preposición.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-244', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál es la función que tienen en común las oraciones enunciativas, declarativas o aseverativas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-244-opt-a', 'COLMIL-LEN-244', 'A', 'Argumentativo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-244-opt-b', 'COLMIL-LEN-244', 'B', 'Por Ferdinand Saussure', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-244-opt-c', 'COLMIL-LEN-244', 'C', 'Son las que afirman o niegan.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-244-opt-d', 'COLMIL-LEN-244', 'D', 'Es el ruido.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-245', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál es la función que tienen en común las oraciones exhortativas o imperativas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-245-opt-a', 'COLMIL-LEN-245', 'A', 'Se utilizan para expresar: un consejo, un ruego o petición, un mandato o una orden, una prohibición o negativa.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-245-opt-b', 'COLMIL-LEN-245', 'B', 'Significante (forma física/escritura) y el significado (definición o imagen)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-245-opt-c', 'COLMIL-LEN-245', 'C', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-245-opt-d', 'COLMIL-LEN-245', 'D', 'Es el medio por el cual se envía el mensaje.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-246', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué son los barbarismos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-246-opt-a', 'COLMIL-LEN-246', 'A', 'Es un dicho popular y anónimo de carácter sentencioso (enseñanza moral).', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-246-opt-b', 'COLMIL-LEN-246', 'B', 'Lengua que una persona adquiere en su entorno familiar y mediante la cual se comunica normalmente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-246-opt-c', 'COLMIL-LEN-246', 'C', 'Consiste en pronunciar o escribir mal las palabras, o en emplear vocablos impropios como el abuso con vocablos extranjeros.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-246-opt-d', 'COLMIL-LEN-246', 'D', 'Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-247', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Qué son los solecismos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-247-opt-a', 'COLMIL-LEN-247', 'A', 'Es el complemento que realiza la acción desde el predicado, generalmente se encuentran en oraciones en voz pasiva.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-247-opt-b', 'COLMIL-LEN-247', 'B', 'Sustantivas, adjetivas y adverbiales.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-247-opt-c', 'COLMIL-LEN-247', 'C', 'Error en la sintaxis o en la conjugación verbal que le quitan pureza y exactitud a un idioma.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-247-opt-d', 'COLMIL-LEN-247', 'D', 'Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-248', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿En qué consisten los vicios gramaticales?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-248-opt-a', 'COLMIL-LEN-248', 'A', 'Mala ubicación de los signos de puntuación', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-248-opt-b', 'COLMIL-LEN-248', 'B', 'La sílaba que lleva la mayor entonación de voz.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-248-opt-c', 'COLMIL-LEN-248', 'C', 'Son tres vocales juntas pronunciadas en diferentes sílabas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-248-opt-d', 'COLMIL-LEN-248', 'D', 'Agudas, graves o llanas, esdrújulas y sobresdrújulas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-249', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué son los modismos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-249-opt-a', 'COLMIL-LEN-249', 'A', 'Es la ciencia que estudia cómo se producen y se perciben los sonidos de una lengua.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-249-opt-b', 'COLMIL-LEN-249', 'B', 'Consiste en un texto expositivo-argumentativo, normalmente no firmado, que explica, valora y juzga un hecho noticioso de especial importancia.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-249-opt-c', 'COLMIL-LEN-249', 'C', 'Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-249-opt-d', 'COLMIL-LEN-249', 'D', 'Es una expresión fija cuyo significado no puede deducirse de las palabras que la componen.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-250', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué son los artículos definidos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-250-opt-a', 'COLMIL-LEN-250', 'A', 'Son aquellos que hablan de algo que conocemos y podemos identificar.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-250-opt-b', 'COLMIL-LEN-250', 'B', 'Género literario constituido por las obras que se caracterizan por expresar sentimientos y emociones profundas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-250-opt-c', 'COLMIL-LEN-250', 'C', 'Lingüística y antiguamente era la gramática.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-250-opt-d', 'COLMIL-LEN-250', 'D', 'Es un sistema de signos ordenados en un lenguaje que producen información y significación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-251', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál es la función de los artículos indefinidos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-251-opt-a', 'COLMIL-LEN-251', 'A', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-251-opt-b', 'COLMIL-LEN-251', 'B', 'La crítica periodística cumple tres funciones simultáneas: informa, orienta y educa a los lectores.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-251-opt-c', 'COLMIL-LEN-251', 'C', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-251-opt-d', 'COLMIL-LEN-251', 'D', 'Es la comunicación Humana a través del lenguaje.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-252', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Qué signos de puntuación se usan para encerrar ciertas aclaraciones o incisos que se separan del resto del discurso?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-252-opt-a', 'COLMIL-LEN-252', 'A', 'Los corchetes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-252-opt-b', 'COLMIL-LEN-252', 'B', 'Los paréntesis', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-252-opt-c', 'COLMIL-LEN-252', 'C', 'Signos de interrogación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-252-opt-d', 'COLMIL-LEN-252', 'D', 'Los dos puntos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-253', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué son las palabras primitivas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-253-opt-a', 'COLMIL-LEN-253', 'A', 'Proceso cognitivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-253-opt-b', 'COLMIL-LEN-253', 'B', 'Son herramientas gráficas para organizar y representar el conocimiento.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-253-opt-c', 'COLMIL-LEN-253', 'C', 'Indicio, icono y símbolo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-253-opt-d', 'COLMIL-LEN-253', 'D', 'Son palabras que no deriva de ninguna otra palabra.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-254', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cómo se dividen las palabras por su origen?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-254-opt-a', 'COLMIL-LEN-254', 'A', 'Son: informativo, opinión, interpretativo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-254-opt-b', 'COLMIL-LEN-254', 'B', 'La jerga', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-254-opt-c', 'COLMIL-LEN-254', 'C', 'Primitivas y derivadas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-254-opt-d', 'COLMIL-LEN-254', 'D', 'Indicio, icono y símbolo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-255', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Qué es el complemento agente?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-255-opt-a', 'COLMIL-LEN-255', 'A', 'Es el complemento que realiza la acción desde el predicado, generalmente se encuentran en oraciones en voz pasiva.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-255-opt-b', 'COLMIL-LEN-255', 'B', 'Acción recae sobre el mismo sujeto que la realiza.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-255-opt-c', 'COLMIL-LEN-255', 'C', 'Es el estudio de las reglas y principios de una lengua que rigen la forma de usar y organizar palabras en una oración.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-255-opt-d', 'COLMIL-LEN-255', 'D', 'Dos tipos de predicado: Verbal y Nominal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-256', 'leng', 'tema-colmil-leng-12', 'colmil-bolivia', 3, 90, '¿Cuál es la ciencia que se ocupa del estudio del contenido significativo de las palabras tomando en cuenta muchas veces su contexto?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-256-opt-a', 'COLMIL-LEN-256', 'A', 'La semántica.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-256-opt-b', 'COLMIL-LEN-256', 'B', 'Adjetivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-256-opt-c', 'COLMIL-LEN-256', 'C', 'Los adjetivos calificativos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-256-opt-d', 'COLMIL-LEN-256', 'D', 'Oraciones compuestas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-257', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué se considera las formas vulgares del vocabulario que dentro de la comunidad lingüística desarrollan algunos grupos por razones distintivas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-257-opt-a', 'COLMIL-LEN-257', 'A', 'Las oraciones.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-257-opt-b', 'COLMIL-LEN-257', 'B', 'La jerga', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-257-opt-c', 'COLMIL-LEN-257', 'C', 'La fonética articulatoria', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-257-opt-d', 'COLMIL-LEN-257', 'D', 'Indicio, icono y símbolo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-258', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, 'Las palabras "argentino" ¿A qué categoría gramatical pertenece?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-258-opt-a', 'COLMIL-LEN-258', 'A', 'Adjetivo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-258-opt-b', 'COLMIL-LEN-258', 'B', 'A las preposiciones', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-258-opt-c', 'COLMIL-LEN-258', 'C', 'Los verbos transitivos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-258-opt-d', 'COLMIL-LEN-258', 'D', 'Oraciones compuestas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-259', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál es la función de las fichas bibliográficas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-259-opt-a', 'COLMIL-LEN-259', 'A', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-259-opt-b', 'COLMIL-LEN-259', 'B', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-259-opt-c', 'COLMIL-LEN-259', 'C', 'Se utilizan para expresar: un consejo, un ruego o petición, un mandato o una orden, una prohibición o negativa.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-259-opt-d', 'COLMIL-LEN-259', 'D', 'Consiste en contar hechos, reales o ficticios, que suceden a los personajes en espacio y tiempo determinado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-260', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la sigla?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-260-opt-a', 'COLMIL-LEN-260', 'A', 'Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-260-opt-b', 'COLMIL-LEN-260', 'B', '3 tipos de puntos que son: seguido, aparte y final.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-260-opt-c', 'COLMIL-LEN-260', 'C', 'Es una palabra o frase que se toma de otro idioma.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-260-opt-d', 'COLMIL-LEN-260', 'D', 'Abreviatura formada por las letras iniciales de una frase o de una expresión que son normalmente nombres de instituciones, empresas, etc.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-261', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿A qué se refiere la reseña?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-261-opt-a', 'COLMIL-LEN-261', 'A', 'Es una nota breve que examina y resume el contenido de un libro, una película, un disco, una obra científica o un evento.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-261-opt-b', 'COLMIL-LEN-261', 'B', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-261-opt-c', 'COLMIL-LEN-261', 'C', 'Palabras de significado particular que son parte de otra palabra de significado general.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-261-opt-d', 'COLMIL-LEN-261', 'D', 'Al idioma no nativo de una persona o territorio, es decir, a cualquier lengua diferente que se ha aprendido y que es distinta a la lengua materna.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-262', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es el bilingüismo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-262-opt-a', 'COLMIL-LEN-262', 'A', 'Lingüística y antiguamente era la gramática.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-262-opt-b', 'COLMIL-LEN-262', 'B', 'Su objetivo es entregar información de actualidad.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-262-opt-c', 'COLMIL-LEN-262', 'C', 'Son los distintos grupos o categorías en que podemos clasificar las obras literarias atendiendo a su contenido.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-262-opt-d', 'COLMIL-LEN-262', 'D', 'Uso habitual de dos lenguas indistintamente por parte de un individuo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-263', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿A que se denomina Léxico?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-263-opt-a', 'COLMIL-LEN-263', 'A', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-263-opt-b', 'COLMIL-LEN-263', 'B', 'Palabras con escritura diferente y mismo significado. Puerco/cerdo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-263-opt-c', 'COLMIL-LEN-263', 'C', 'Son proposiciones que están conectadas principalmente por comas "," o puntos y coma ";" o dos puntos (:) y no presentan palabras como nexos de unión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-263-opt-d', 'COLMIL-LEN-263', 'D', 'Es el conjunto de palabras que conforman una determinada lengua y, por extensión, también se denomina así a los diccionarios que los recogen.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-264', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cómo se denomina el sintagma?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-264-opt-a', 'COLMIL-LEN-264', 'A', 'Separa dos párrafos distintos de contenidos diferentes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-264-opt-b', 'COLMIL-LEN-264', 'B', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-264-opt-c', 'COLMIL-LEN-264', 'C', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-264-opt-d', 'COLMIL-LEN-264', 'D', 'Es una combinación de palabras que desempeña alguna función sintáctica dentro de la oración.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-265', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Qué es la proposición?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-265-opt-a', 'COLMIL-LEN-265', 'A', 'Concepto, proposición y palabras de enlace y líneas de conexión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-265-opt-b', 'COLMIL-LEN-265', 'B', 'Es el complemento que realiza la acción desde el predicado, generalmente se encuentran en oraciones en voz pasiva.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-265-opt-c', 'COLMIL-LEN-265', 'C', 'O enunciado es un conjunto organizado de palabras que expresan juntas una oración de idea completa.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-265-opt-d', 'COLMIL-LEN-265', 'D', 'Son las que poseen dos miembros: Sujeto y Predicado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-266', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es el discurso?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-266-opt-a', 'COLMIL-LEN-266', 'A', 'Exposición oral sobre un asunto determinado, pronunciada ante un público a fin de convencerlo o conmoverlo, en especial en un acto solemne o político.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-266-opt-b', 'COLMIL-LEN-266', 'B', 'Exposición breve y personal, escrita u oral, que similar al resumen contiene un conjunto de ideas fundamentales y relacionadas con un asunto o materia y que estaban dispersas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-266-opt-c', 'COLMIL-LEN-266', 'C', 'Es la coherencia entre palabras acorde al género y número.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-266-opt-d', 'COLMIL-LEN-266', 'D', 'Actividad que consiste en construir, descifrar e interpretar el significado de cualquier tipo de signo que nos proporciona conocimiento.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-267', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la lírica?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-267-opt-a', 'COLMIL-LEN-267', 'A', 'Género literario constituido por las obras que se caracterizan por expresar sentimientos y emociones profundas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-267-opt-b', 'COLMIL-LEN-267', 'B', 'Para diferenciar el significado y dar entonación en cada palabra.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-267-opt-c', 'COLMIL-LEN-267', 'C', 'Son: género masculino, femenino, heterónimo, epiceno y ambiguo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-267-opt-d', 'COLMIL-LEN-267', 'D', 'Actividad que consiste en construir, descifrar e interpretar el significado de cualquier tipo de signo que nos proporciona conocimiento.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-268', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la Prosa?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-268-opt-a', 'COLMIL-LEN-268', 'A', 'Forma de expresión lingüística habitual, no sujeta a la medida y cadencia del verso.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-268-opt-b', 'COLMIL-LEN-268', 'B', 'Es aquel que representa algún episodio o conflicto de la vida de los seres humanos por medio del diálogo de los personajes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-268-opt-c', 'COLMIL-LEN-268', 'C', 'Es un conjunto de letras orales o escritas que tiene significado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-268-opt-d', 'COLMIL-LEN-268', 'D', 'Son aquellos que hablan de algo que conocemos y podemos identificar.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-269', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿A qué se denomina el verso?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-269-opt-a', 'COLMIL-LEN-269', 'A', 'Para una correcta expresión y comprensión de los mensajes escritos.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-269-opt-b', 'COLMIL-LEN-269', 'B', 'Se emplea para distinguir significados en pares de palabras, frecuentemente monosílabas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-269-opt-c', 'COLMIL-LEN-269', 'C', 'Un verso es un conjunto de palabras que están sujetas a un ritmo y que están determinadas por una cierta cantidad de sílabas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-269-opt-d', 'COLMIL-LEN-269', 'D', 'Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-270', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿A qué se llama sintaxis?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-270-opt-a', 'COLMIL-LEN-270', 'A', 'Es la combinación de dos o más palabras que funcionan como una unidad, y cuyo significado no se puede deducir de las palabras que la componen.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-270-opt-b', 'COLMIL-LEN-270', 'B', 'Es quien realiza la acción o de lo que se habla en la oración.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-270-opt-c', 'COLMIL-LEN-270', 'C', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-270-opt-d', 'COLMIL-LEN-270', 'D', 'Disciplina lingüística que estudia el orden y la relación de las palabras o sintagmas en la oración, así como las funciones que cumplen', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-271', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es retórica?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-271-opt-a', 'COLMIL-LEN-271', 'A', 'El estudio de las reglas y principios que gobiernan el uso de las lenguas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-271-opt-b', 'COLMIL-LEN-271', 'B', 'Es un conjunto de letras orales o escritas que tiene significado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-271-opt-c', 'COLMIL-LEN-271', 'C', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-271-opt-d', 'COLMIL-LEN-271', 'D', 'Conjunto de reglas o principios que se refieren al arte de hablar o escribir de forma elegante y con corrección con el fin de deleitar, conmover o persuadir.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-272', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿A qué se denomina las oraciones impersonales?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-272-opt-a', 'COLMIL-LEN-272', 'A', 'Dos tipos de predicado: Verbal y Nominal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-272-opt-b', 'COLMIL-LEN-272', 'B', 'Oración principal, oraciones secundarias, coherencia y cohesión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-272-opt-c', 'COLMIL-LEN-272', 'C', 'Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-272-opt-d', 'COLMIL-LEN-272', 'D', 'O enunciado es un conjunto organizado de palabras que expresan juntas una oración de idea completa.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-273', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿A qué clase de pronombres pertenecen: me, te, se, nos, os?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-273-opt-a', 'COLMIL-LEN-273', 'A', 'Los Pronombre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-273-opt-b', 'COLMIL-LEN-273', 'B', 'Pronombres reflexivos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-273-opt-c', 'COLMIL-LEN-273', 'C', 'Los verbos transitivos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-273-opt-d', 'COLMIL-LEN-273', 'D', 'Tiempo, persona, modo, aspecto, voz y número.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-274', 'leng', 'tema-colmil-leng-1', 'colmil-bolivia', 3, 90, '¿Cómo se llaman a las construcciones gramaticales con dos o más verbos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-274-opt-a', 'COLMIL-LEN-274', 'A', 'Preposición', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-274-opt-b', 'COLMIL-LEN-274', 'B', 'Aquellos que tiene un objeto directo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-274-opt-c', 'COLMIL-LEN-274', 'C', 'Adjetivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-274-opt-d', 'COLMIL-LEN-274', 'D', 'Oraciones compuestas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-275', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, 'Si una palabra lleva el acento en la última sílaba y termina en vocal o consonante -n o -s, ¿a qué tipo de clasificación pertenece?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-275-opt-a', 'COLMIL-LEN-275', 'A', 'El asterisco', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-275-opt-b', 'COLMIL-LEN-275', 'B', 'Palabras agudas (u oxítonas).', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-275-opt-c', 'COLMIL-LEN-275', 'C', 'La ortografía', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-275-opt-d', 'COLMIL-LEN-275', 'D', 'Graves', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-276', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Qué tipos de palabras se acentúan sin excepción?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-276-opt-a', 'COLMIL-LEN-276', 'A', 'Los dos puntos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-276-opt-b', 'COLMIL-LEN-276', 'B', 'Acento distinto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-276-opt-c', 'COLMIL-LEN-276', 'C', 'Acento Tónico, Intensidad o Arsis.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-276-opt-d', 'COLMIL-LEN-276', 'D', 'Esdrújulas y sobreesdrújulas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-277', 'leng', 'tema-colmil-leng-4', 'colmil-bolivia', 3, 90, '¿Qué es la rima?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-277-opt-a', 'COLMIL-LEN-277', 'A', 'Es la mayor fuerza de intensidad al pronunciar una sílaba y es aquel que no lleva ninguna marca de escritura.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-277-opt-b', 'COLMIL-LEN-277', 'B', 'Son: barra oblicua (/), barra doble (//),barra inversa (\), barra vertical (|), doble barra vertical (||).', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-277-opt-c', 'COLMIL-LEN-277', 'C', 'Para una correcta expresión y comprensión de los mensajes escritos.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-277-opt-d', 'COLMIL-LEN-277', 'D', 'Semejanza o igualdad de sonidos entre dos o más palabras a partir de la última sílaba acentuada; en especial, aquella que se produce entre las palabras finales de los versos de un poema.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-278', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué son los refranes?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-278-opt-a', 'COLMIL-LEN-278', 'A', 'Lengua que una persona adquiere en su entorno familiar y mediante la cual se comunica normalmente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-278-opt-b', 'COLMIL-LEN-278', 'B', 'Término general que engloba a otro término más específico.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-278-opt-c', 'COLMIL-LEN-278', 'C', 'Es un dicho popular y anónimo de carácter sentencioso (enseñanza moral).', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-278-opt-d', 'COLMIL-LEN-278', 'D', 'Por dos o más proposiciones.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-279', 'leng', 'tema-colmil-leng-2', 'colmil-bolivia', 3, 90, '¿Cuál es la función principal de un texto informativo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-279-opt-a', 'COLMIL-LEN-279', 'A', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-279-opt-b', 'COLMIL-LEN-279', 'B', 'Convencer o persuadir al receptor para que actúe de una manera determinada.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-279-opt-c', 'COLMIL-LEN-279', 'C', 'Es la presentación de un buen contenido informativo con ideas ordenadas, claras y lo más explicativo posible que permita al lector la comprensión del texto', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-279-opt-d', 'COLMIL-LEN-279', 'D', 'Separa dos párrafos distintos de contenidos diferentes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-280', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la redacción?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-280-opt-a', 'COLMIL-LEN-280', 'A', 'Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo pequeño.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-280-opt-b', 'COLMIL-LEN-280', 'B', 'Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-280-opt-c', 'COLMIL-LEN-280', 'C', 'Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-280-opt-d', 'COLMIL-LEN-280', 'D', 'El editorial, el artículo de opinión, y sus modalidades el comentario o la columna, la crítica y las cartas al director.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-281', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la síntesis?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-281-opt-a', 'COLMIL-LEN-281', 'A', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-281-opt-b', 'COLMIL-LEN-281', 'B', 'Exposición breve y personal, escrita u oral, que similar al resumen contiene un conjunto de ideas fundamentales y relacionadas con un asunto o materia y que estaban dispersas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-281-opt-c', 'COLMIL-LEN-281', 'C', 'Son aquellos que hablan de algo que conocemos y podemos identificar.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-281-opt-d', 'COLMIL-LEN-281', 'D', 'Conjunto de reglas o principios que se refieren al arte de hablar o escribir de forma elegante y con corrección con el fin de deleitar, conmover o persuadir.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-282', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿A qué se denomina un acrónimo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-282-opt-a', 'COLMIL-LEN-282', 'A', 'Término general que engloba a otro término más específico.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-282-opt-b', 'COLMIL-LEN-282', 'B', 'Es aquel que representa algún episodio o conflicto de la vida de los seres humanos por medio del diálogo de los personajes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-282-opt-c', 'COLMIL-LEN-282', 'C', 'Es un sistema de signos ordenados en un lenguaje que producen información y significación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-282-opt-d', 'COLMIL-LEN-282', 'D', 'Un acrónimo es una sigla que se pronuncia como una palabra y que, debido al uso frecuente, acaba por convertirse en un vocablo más de la lengua.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-283', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cómo se llama a la actividad que consiste en interpretar y descifrar una serie de signos escritos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-283-opt-a', 'COLMIL-LEN-283', 'A', 'Gramática sincrónica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-283-opt-b', 'COLMIL-LEN-283', 'B', 'Nueve', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-283-opt-c', 'COLMIL-LEN-283', 'C', 'Significado claro y directo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-283-opt-d', 'COLMIL-LEN-283', 'D', 'Lectura', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-284', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Cómo son considerados los derivativos "semi y pos"?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-284-opt-a', 'COLMIL-LEN-284', 'A', 'Despectivos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-284-opt-b', 'COLMIL-LEN-284', 'B', 'Prefijos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-284-opt-c', 'COLMIL-LEN-284', 'C', 'La Morfología.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-284-opt-d', 'COLMIL-LEN-284', 'D', 'Morfema flexivo-Desinencias', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-285', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿Qué son los afijos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-285-opt-a', 'COLMIL-LEN-285', 'A', 'Independientes y dependientes (flexiones y afijos)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-285-opt-b', 'COLMIL-LEN-285', 'B', 'Son clases de morfemas que permiten crear nuevas palabras o modificar a las mismas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-285-opt-c', 'COLMIL-LEN-285', 'C', 'Relato o composición literaria en prosa que proporciona una enseñanza o consejo moral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-285-opt-d', 'COLMIL-LEN-285', 'D', 'Para modificar el significado de una palabra y eso permite crear nuevas palabras.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-286', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuáles son los tiempos verbales existentes?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-286-opt-a', 'COLMIL-LEN-286', 'A', 'Al idioma no nativo de una persona o territorio, es decir, a cualquier lengua diferente que se ha aprendido y que es distinta a la lengua materna.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-286-opt-b', 'COLMIL-LEN-286', 'B', 'Son proposiciones que están conectadas principalmente por comas "," o puntos y coma ";" o dos puntos (:) y no presentan palabras como nexos de unión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-286-opt-c', 'COLMIL-LEN-286', 'C', 'Conjunto de reglas o principios que se refieren al arte de hablar o escribir de forma elegante y con corrección con el fin de deleitar, conmover o persuadir.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-286-opt-d', 'COLMIL-LEN-286', 'D', 'De forma básica son: presente pasado y futuro. Que están representados en los 3 modos: Modo indicativo: presente, pretérito perfecto, pretérito imperfecto, condicional, futuro, pretérito perfecto compuesto. Pretérito pluscuamperfecto, pretérito anterior, condicional perfecto y futuro perfecto. Modo subjuntivo: presente, pretérito imperfecto, futuro, pretérito perfecto, Pretérito pluscuamperfecto y futuro perfecto. Modo indicativo: solo presente', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-287', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿A qué se refiere el género dramático?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-287-opt-a', 'COLMIL-LEN-287', 'A', 'Es el conjunto de palabras que conforman una determinada lengua y, por extensión, también se denomina así a los diccionarios que los recogen.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-287-opt-b', 'COLMIL-LEN-287', 'B', 'Narración popular que cuenta un hecho real o fabuloso adornado con elementos fantásticos o maravillosos del folclore, que en su origen se transmitía de forma oral.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-287-opt-c', 'COLMIL-LEN-287', 'C', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-287-opt-d', 'COLMIL-LEN-287', 'D', 'Es aquel que representa algún episodio o conflicto de la vida de los seres humanos por medio del diálogo de los personajes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-288', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, 'Dentro de los géneros periodísticos ¿A qué se denomina la editorial?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-288-opt-a', 'COLMIL-LEN-288', 'A', 'Un acrónimo es una sigla que se pronuncia como una palabra y que, debido al uso frecuente, acaba por convertirse en un vocablo más de la lengua.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-288-opt-b', 'COLMIL-LEN-288', 'B', 'Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-288-opt-c', 'COLMIL-LEN-288', 'C', 'Es un organizador gráfico de la información de un texto que nos permiten captar sus ideas más importantes y disponerla de manera que a la vista podamos llegar a la comprensión de lo que hemos leído o estudiado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-288-opt-d', 'COLMIL-LEN-288', 'D', 'Consiste en un texto expositivo-argumentativo, normalmente no firmado, que explica, valora y juzga un hecho noticioso de especial importancia.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-289', 'leng', 'tema-colmil-leng-14', 'colmil-bolivia', 3, 90, '¿Cuáles son los tipos de oraciones subordinadas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-289-opt-a', 'COLMIL-LEN-289', 'A', 'Sustantivas, adjetivas y adverbiales.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-289-opt-b', 'COLMIL-LEN-289', 'B', 'Acción recae sobre el mismo sujeto que la realiza.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-289-opt-c', 'COLMIL-LEN-289', 'C', 'El dequeísmo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-289-opt-d', 'COLMIL-LEN-289', 'D', 'Los que no tienen un sujeto que realiza la acción.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-290', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué son las palabras derivadas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-290-opt-a', 'COLMIL-LEN-290', 'A', 'Es un sistema de signos ordenados en un lenguaje que producen información y significación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-290-opt-b', 'COLMIL-LEN-290', 'B', 'Modo indicativo (10), subjuntivo (6) e imperativo (1).', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-290-opt-c', 'COLMIL-LEN-290', 'C', 'Son palabras que derivan de otra palabra conocida como primitiva.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-290-opt-d', 'COLMIL-LEN-290', 'D', 'Palabras con escritura diferente y mismo significado. Puerco/cerdo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-291', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Cuál es el otro nombre con el que se conoce a las palabras derivadas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-291-opt-a', 'COLMIL-LEN-291', 'A', 'Homógrafas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-291-opt-b', 'COLMIL-LEN-291', 'B', 'Compuestas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-291-opt-c', 'COLMIL-LEN-291', 'C', 'Indica la procedencia geográfica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-291-opt-d', 'COLMIL-LEN-291', 'D', 'Nueve', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-292', 'leng', 'tema-colmil-leng-8', 'colmil-bolivia', 3, 90, '¿A qué tipo de morfemas pertenecen el género y número de una palabra?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-292-opt-a', 'COLMIL-LEN-292', 'A', 'Composición.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-292-opt-b', 'COLMIL-LEN-292', 'B', 'Flexiones', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-292-opt-c', 'COLMIL-LEN-292', 'C', 'Despectivos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-292-opt-d', 'COLMIL-LEN-292', 'D', 'Morfema flexivo-Desinencias', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-293', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es el eufemismo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-293-opt-a', 'COLMIL-LEN-293', 'A', 'El resumen es la exposición breve oral o escrita, de lo esencial de un tema o materia.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-293-opt-b', 'COLMIL-LEN-293', 'B', 'Palabra o expresión más suave o decorosa con que se sustituye otra considerada tabú, de mal gusto, grosera o demasiado franca.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-293-opt-c', 'COLMIL-LEN-293', 'C', 'Es una construcción elementos que se encuentra entre comas y donde uno especifica al otro.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-293-opt-d', 'COLMIL-LEN-293', 'D', 'Es un organizador gráfico de la información de un texto que nos permiten captar sus ideas más importantes y disponerla de manera que a la vista podamos llegar a la comprensión de lo que hemos leído o estudiado.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-294', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué tipo de texto es aquel que narra por medio de relatos hechos reales y ficticios?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-294-opt-a', 'COLMIL-LEN-294', 'A', 'Proceso cognitivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-294-opt-b', 'COLMIL-LEN-294', 'B', 'Texto narrativo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-294-opt-c', 'COLMIL-LEN-294', 'C', 'Indica la procedencia geográfica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-294-opt-d', 'COLMIL-LEN-294', 'D', 'Del, al', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-295', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es el idioma?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-295-opt-a', 'COLMIL-LEN-295', 'A', 'Uso habitual de dos lenguas indistintamente por parte de un individuo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-295-opt-b', 'COLMIL-LEN-295', 'B', 'Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-295-opt-c', 'COLMIL-LEN-295', 'C', '3 tipos de puntos que son: seguido, aparte y final.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-295-opt-d', 'COLMIL-LEN-295', 'D', 'A qué nos referimos cuándo hablamos de un sistema de signos ordenados en un lenguaje que producen información y significación.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-296', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿Qué es la lengua materna?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-296-opt-a', 'COLMIL-LEN-296', 'A', 'Son: género masculino, femenino, heterónimo, epiceno y ambiguo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-296-opt-b', 'COLMIL-LEN-296', 'B', 'Son herramientas gráficas para organizar y representar el conocimiento.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-296-opt-c', 'COLMIL-LEN-296', 'C', 'Lengua que una persona adquiere en su entorno familiar y mediante la cual se comunica normalmente.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-296-opt-d', 'COLMIL-LEN-296', 'D', 'Forma de expresión lingüística habitual, no sujeta a la medida y cadencia del verso.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-297', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿A qué se le llama segunda lengua?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-297-opt-a', 'COLMIL-LEN-297', 'A', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-297-opt-b', 'COLMIL-LEN-297', 'B', 'Son los distintos grupos o categorías en que podemos clasificar las obras literarias atendiendo a su contenido.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-297-opt-c', 'COLMIL-LEN-297', 'C', 'Al idioma no nativo de una persona o territorio, es decir, a cualquier lengua diferente que se ha aprendido y que es distinta a la lengua materna.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-297-opt-d', 'COLMIL-LEN-297', 'D', 'De llaves, de rayas, de números y de letras, diagramas, barras y desarrollo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-298', 'leng', 'tema-colmil-leng-6', 'colmil-bolivia', 3, 90, '¿A qué se llama idiolecto?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-298-opt-a', 'COLMIL-LEN-298', 'A', 'Son palabras con significado contrario/opuesto y escritura diferente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-298-opt-b', 'COLMIL-LEN-298', 'B', 'Modo indicativo (10), subjuntivo (6) e imperativo (1).', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-298-opt-c', 'COLMIL-LEN-298', 'C', 'Es la forma de hablar característica de cada persona.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-298-opt-d', 'COLMIL-LEN-298', 'D', 'Son palabras que no deriva de ninguna otra palabra.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-299', 'leng', 'tema-colmil-leng-12', 'colmil-bolivia', 3, 90, 'Las palabras: pizza, chef, banana e internet ¿A qué vicio de dicción pertenecen?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-299-opt-a', 'COLMIL-LEN-299', 'A', 'Arcaísmos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-299-opt-b', 'COLMIL-LEN-299', 'B', 'La semántica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-299-opt-c', 'COLMIL-LEN-299', 'C', 'Neologismos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-299-opt-d', 'COLMIL-LEN-299', 'D', 'Extranjerismos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-LEN-300', 'leng', 'tema-colmil-leng-12', 'colmil-bolivia', 3, 90, '¿Qué tipo de vicio de dicción pertenecen las palabras: anteojos, chamuscar, fogón, tunda?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-300-opt-a', 'COLMIL-LEN-300', 'A', 'La semántica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-300-opt-b', 'COLMIL-LEN-300', 'B', 'Neologismos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-300-opt-c', 'COLMIL-LEN-300', 'C', 'Extranjerismos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-LEN-300-opt-d', 'COLMIL-LEN-300', 'D', 'Arcaísmos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-LEN-001', 'leng', 'tema-colmil-leng-11', 'colmil-bolivia', 3, 90, 'Según las normas ortográficas vigentes de la RAE (señaladas en la Guía de Estudio), ¿cuál de las siguientes oraciones presenta un uso INCORRECTO de la tilde?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-001-opt-a', 'MIL-LEN-001', 'A', 'Él me dijo que sólo quería una oportunidad para postular al Colegio Militar.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-001-opt-b', 'MIL-LEN-001', 'B', 'Aun los cadetes más jóvenes completaron la marcha sin dificultad.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-001-opt-c', 'MIL-LEN-001', 'C', 'Sé disciplinado y da lo mejor de ti en cada instrucción militar.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-001-opt-d', 'MIL-LEN-001', 'D', 'El capitán nos explicó el porqué de la maniobra táctica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-LEN-002', 'leng', 'tema-colmil-leng-16', 'colmil-bolivia', 3, 90, 'En la redacción militar formal, ¿cuál de los siguientes enunciados incurre en el vicio sintáctico del DEQUEÍSMO?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-002-opt-a', 'MIL-LEN-002', 'A', 'El oficial de guardia informó de que la tropa se encontraba sin novedad.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-002-opt-b', 'MIL-LEN-002', 'B', 'El comandante se convenció de que la estrategia era viable.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-002-opt-c', 'MIL-LEN-002', 'C', 'Tengo la certeza de que alcanzaremos los objetivos trazados.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-002-opt-d', 'MIL-LEN-002', 'D', 'Los cadetes se acordaron de que debían formar a las 06:00 horas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-LEN-003', 'leng', 'tema-colmil-leng-15', 'colmil-bolivia', 3, 90, 'En la oración: "Los aspirantes que superaron la prueba aeróbica ingresaron al patio de honor", la proposición subordinada es de tipo:', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-003-opt-a', 'MIL-LEN-003', 'A', 'Subordinada adjetiva (o de relativo), que modifica al sustantivo "aspirantes"', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-003-opt-b', 'MIL-LEN-003', 'B', 'Subordinada sustantiva en función de sujeto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-003-opt-c', 'MIL-LEN-003', 'C', 'Subordinada adverbial de tiempo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-003-opt-d', 'MIL-LEN-003', 'D', 'Oración coordinada adversativa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-LEN-004', 'leng', 'tema-colmil-leng-10', 'colmil-bolivia', 3, 90, '¿Cuál es la célebre obra de la narrativa de la Guerra del Chaco, escrita por Augusto Céspedes, compuesta por relatos desgarradores como "El Pozo"?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-004-opt-a', 'MIL-LEN-004', 'A', 'Sangre de Mestizos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-004-opt-b', 'MIL-LEN-004', 'B', 'Aluvión de Fuego', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-004-opt-c', 'MIL-LEN-004', 'C', 'Prisionero de Guerra', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-004-opt-d', 'MIL-LEN-004', 'D', 'Laguna H.3', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-LEN-005', 'leng', 'tema-colmil-leng-5', 'colmil-bolivia', 3, 90, '¿Quién es el autor de "Raza de Bronce" (1919), obra precursora del indigenismo en Bolivia e incluida oficialmente entre las 15 Novelas Fundamentales?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-005-opt-a', 'MIL-LEN-005', 'A', 'Alcides Arguedas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-005-opt-b', 'MIL-LEN-005', 'B', 'Nataniel Aguirre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-005-opt-c', 'MIL-LEN-005', 'C', 'Jesús Lara', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-005-opt-d', 'MIL-LEN-005', 'D', 'Carlos Medinaceli', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-LEN-006', 'leng', 'tema-colmil-leng-7', 'colmil-bolivia', 3, 90, 'En la literatura boliviana vinculada a la Revolución Nacional de 1952 y las luchas mineras, destaca la obra "El Metal del Diablo", escrita por:', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-006-opt-a', 'MIL-LEN-006', 'A', 'Augusto Céspedes', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-006-opt-b', 'MIL-LEN-006', 'B', 'Óscar Alfaro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-006-opt-c', 'MIL-LEN-006', 'C', 'Adolfo Costa du Rels', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-006-opt-d', 'MIL-LEN-006', 'D', 'Jaime Mendoza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-LEN-007', 'leng', 'tema-colmil-leng-13', 'colmil-bolivia', 3, 90, '¿En cuál de los siguientes casos se debe utilizar obligatoriamente el signo de PUNTO Y COMA (;)?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-007-opt-a', 'MIL-LEN-007', 'A', 'Para separar proposiciones yuxtapuestas extensas que ya contienen comas internas en su estructura', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-007-opt-b', 'MIL-LEN-007', 'B', 'Para anunciar una cita textual directa entre comillas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-007-opt-c', 'MIL-LEN-007', 'C', 'Para encerrar aclaraciones o fechas de nacimiento y muerte', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-007-opt-d', 'MIL-LEN-007', 'D', 'Inmediatamente antes de una conjunción copulativa simple como "y"', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-LEN-008', 'leng', 'tema-colmil-leng-3', 'colmil-bolivia', 3, 90, 'El "Boom Latinoamericano" (década de 1960) fue un fenómeno literario y editorial que proyectó la narrativa de la región al mundo. ¿Qué novela cumbre de Gabriel García Márquez es su máximo estandarte?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-008-opt-a', 'MIL-LEN-008', 'A', 'Cien años de soledad (1967)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-008-opt-b', 'MIL-LEN-008', 'B', 'La ciudad y los perros (1963)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-008-opt-c', 'MIL-LEN-008', 'C', 'Rayuela (1963)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-008-opt-d', 'MIL-LEN-008', 'D', 'Pedro Páramo (1955)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-LEN-009', 'leng', 'tema-colmil-leng-5', 'colmil-bolivia', 3, 90, 'La novela costumbrista "La Chaskañawi" (1947), ambientada en San Javier de Chichas (Potosí) y centrada en la vida del personaje Adolfo Reyes, fue escrita por:', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-009-opt-a', 'MIL-LEN-009', 'A', 'Carlos Medinaceli', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-009-opt-b', 'MIL-LEN-009', 'B', 'Nataniel Aguirre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-009-opt-c', 'MIL-LEN-009', 'C', 'Marcelo Quiroga Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-009-opt-d', 'MIL-LEN-009', 'D', 'Armando Chirveches', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-LEN-010', 'leng', 'tema-colmil-leng-9', 'colmil-bolivia', 3, 90, 'En gramática española (Contenido Mínimo Oficial), los "verboides" son las formas no personales del verbo y corresponden a:', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-010-opt-a', 'MIL-LEN-010', 'A', 'Infinitivo (-ar, -er, -ir), Gerundio (-ando, -iendo) y Participio (-ado, -ido, -to, -so, -cho)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-010-opt-b', 'MIL-LEN-010', 'B', 'Modo indicativo, subjuntivo e imperativo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-010-opt-c', 'MIL-LEN-010', 'C', 'Primera, segunda y tercera persona gramatical', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-LEN-010-opt-d', 'MIL-LEN-010', 'D', 'Pretérito perfecto, imperfecto y pluscuamperfecto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;

COMMIT;
