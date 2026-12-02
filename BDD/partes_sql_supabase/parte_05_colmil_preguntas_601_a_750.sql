-- ============================================================================
-- PARTE 5 de 7: Preguntas COLMIL (150 reactivos: 601 al 750)
-- ============================================================================

-- Pregunta: COLMIL-GEO-538
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-538',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cómo se llama una especie de cuadricula que forman los Meridianos y Paralelos?',
  'medio',
  601,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-538', 'A', 'Zona Subandina o Valles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-538', 'B', 'Serranía de San Simón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-538', 'C', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-538', 'D', 'Se llaman Husos.', true, 'Respuesta oficial del Solucionario COLMIL: "Se llaman Husos.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-538', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se llaman Husos.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-539
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-539',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Qué significa el Meridian o d Greenwich?',
  'medio',
  602,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-539', 'A', 'Es una línea imaginaria que une los polos y divide la tierra en dos circunferencias.', true, 'Respuesta oficial del Solucionario COLMIL: "Es una línea imaginaria que une los polos y divide la tierra en dos circunferencias.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-539', 'B', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-539', 'C', '2.363.769 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-539', 'D', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-539', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es una línea imaginaria que une los polos y divide la tierra en dos circunferencias.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-540
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-540',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Qué significa la línea del Ecuador?',
  'medio',
  603,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-540', 'A', 'Es plano imaginario que divide la tierra en 2 hemisferios norte y sur.', true, 'Respuesta oficial del Solucionario COLMIL: "Es plano imaginario que divide la tierra en 2 hemisferios norte y sur.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-540', 'B', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-540', 'C', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-540', 'D', 'Cerro Rico de Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-540', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es plano imaginario que divide la tierra en 2 hemisferios norte y sur.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-541
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-541',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cómo se llama el conjunto de tierras cuya s aguas van al mismo Mar?',
  'medio',
  604,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-541', 'A', 'Son llamadas Cuencas.', true, 'Respuesta oficial del Solucionario COLMIL: "Son llamadas Cuencas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-541', 'B', 'Río Bermejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-541', 'C', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-541', 'D', '1.098.581 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-541', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Son llamadas Cuencas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-542
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-542',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Qué ríos pasan por Huelva formando una es pecie de Península?',
  'medio',
  605,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-542', 'A', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-542', 'B', 'Rio Everest', true, 'Respuesta oficial del Solucionario COLMIL: "Rio Everest".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-542', 'C', 'Zona Subandina o Valles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-542', 'D', '2.363.769 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-542', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Rio Everest".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-543
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-543',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Quién descubrió Brasil?',
  'medio',
  606,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-543', 'A', '3.423 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-543', 'B', 'Nevado Huayna Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-543', 'C', 'El comandante militar Pedro Alvares Cabral.', true, 'Respuesta oficial del Solucionario COLMIL: "El comandante militar Pedro Alvares Cabral.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-543', 'D', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-543', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El comandante militar Pedro Alvares Cabral.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-544
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-544',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿En tre qué países hace frontera el Rio Grande del Norte?',
  'medio',
  607,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-544', 'A', 'Zona de los Llanos u Oriente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-544', 'B', 'Río Mamoré', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-544', 'C', 'Cordillera Oriental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-544', 'D', 'CEPRA', true, 'Respuesta oficial del Solucionario COLMIL: "CEPRA".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-544', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "CEPRA".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-545
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-545',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cómo se llama el Puerto de la Capital del Perú?',
  'medio',
  608,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-545', 'A', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-545', 'B', 'Puerto Callao.', true, 'Respuesta oficial del Solucionario COLMIL: "Puerto Callao.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-545', 'C', 'Río Beni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-545', 'D', '3.423 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-545', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Puerto Callao.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-546
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-546',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Quién mandaba la expedición que exploro el Amazonas?',
  'medio',
  609,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-546', 'A', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-546', 'B', 'Francisco de Orellana.', true, 'Respuesta oficial del Solucionario COLMIL: "Francisco de Orellana.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-546', 'C', '1.265.188 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-546', 'D', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-546', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Francisco de Orellana.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-547
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-547',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cuál es el túnel más largo del Mundo?',
  'medio',
  610,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-547', 'A', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-547', 'B', 'Cordillera Occidental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-547', 'C', 'El túnel San Gotardo alcanza 57 km de longitud. (ITALIA)', true, 'Respuesta oficial del Solucionario COLMIL: "El túnel San Gotardo alcanza 57 km de longitud. (ITALIA)".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-547', 'D', 'Cuenca del Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-547', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El túnel San Gotardo alcanza 57 km de longitud. (ITALIA)".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-548
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-548',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Qué nombre recibe la disminución del caudal de los Ríos en Verano?',
  'medio',
  611,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-548', 'A', 'Régimen Fluvial.', true, 'Respuesta oficial del Solucionario COLMIL: "Régimen Fluvial.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-548', 'B', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-548', 'C', 'Nevado Sajama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-548', 'D', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-548', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Régimen Fluvial.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-549
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-549',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cuál de estas ciudades está más al norte en Chile? ¿Santiago, Valdivia, Iquique, Antofagasta y Concepción?',
  'medio',
  612,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-549', 'A', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-549', 'B', '1.265.188 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-549', 'C', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-549', 'D', 'La Ciudad de Antofagasta.', true, 'Respuesta oficial del Solucionario COLMIL: "La Ciudad de Antofagasta.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-549', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La Ciudad de Antofagasta.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-550
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-550',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cuál es el Lago más Profundo del Mundo?',
  'medio',
  613,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-550', 'A', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-550', 'B', 'El Lago Baikal (Asia)', true, 'Respuesta oficial del Solucionario COLMIL: "El Lago Baikal (Asia)".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-550', 'C', 'Nevado Sajama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-550', 'D', 'Río Beni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-550', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Lago Baikal (Asia)".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-551
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-551',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Dónde está el Yacimiento más importante de Oro?',
  'medio',
  614,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-551', 'A', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-551', 'B', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-551', 'C', '2.363.769 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-551', 'D', 'En Sudáfrica Up Vaa River', true, 'Respuesta oficial del Solucionario COLMIL: "En Sudáfrica Up Vaa River".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-551', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En Sudáfrica Up Vaa River".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-552
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-552',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿A qué rio se une el Amazonas en la Isla de Narajó?',
  'medio',
  615,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-552', 'A', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-552', 'B', 'Zona de los Llanos u Oriente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-552', 'C', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-552', 'D', 'Al Antártico.', true, 'Respuesta oficial del Solucionario COLMIL: "Al Antártico.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-552', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Al Antártico.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-553
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-553',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cuál es la montaña más alta de Sud América?',
  'medio',
  616,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-553', 'A', 'Montaña Aconcagua (Argentina)', true, 'Respuesta oficial del Solucionario COLMIL: "Montaña Aconcagua (Argentina)".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-553', 'B', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-553', 'C', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-553', 'D', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-553', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Montaña Aconcagua (Argentina)".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Comunicación y Teoría del Lenguaje', 'Comunicación y Teoría del Lenguaje'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'LEN'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Comunicación y Teoría del Lenguaje' AND area_id = academico_area_conocimiento.id);

-- Pregunta: COLMIL-LEN-001
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-001',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Qué es el elemento que interfiere con el proceso comunicativo obstaculizando la viabilidad del canal que se utiliza en el dialogo?',
  'medio',
  617,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-001', 'A', 'Fonética', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-001', 'B', 'El verbo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-001', 'C', 'Como interferencias.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-001', 'D', 'Es el ruido.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el ruido.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-001', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el ruido.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-002
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-002',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál es el elemento de la comunicación referido a las situaciones extralingüísticas que nos ayudan a precisar el significado de un término o de la totalidad de un mensaje y suelen relacionarse con el ambiente que rodea al dialogo?',
  'medio',
  618,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-002', 'A', 'Es el contexto', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el contexto".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-002', 'B', 'Por Ferdinand Saussure', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-002', 'C', 'La comunicación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-002', 'D', 'Como interferencias.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-002', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el contexto".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-003
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-003',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Qué busca la función apelativa?',
  'medio',
  619,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-003', 'A', 'Es cualquier problema fisiológico, que sea en el cuerpo del receptor o emisor, que interfiera con la comunicación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-003', 'B', 'Es el medio por el cual se envía el mensaje.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-003', 'C', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-003', 'D', 'Convencer o persuadir al receptor para que actúe de una manera determinada.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Convencer o persuadir al receptor para que actúe de una manera determinada.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-003', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Convencer o persuadir al receptor para que actúe de una manera determinada.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Semántica y Vicios de Dicción', 'Semántica y Vicios de Dicción'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'LEN'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Semántica y Vicios de Dicción' AND area_id = academico_area_conocimiento.id);

-- Pregunta: COLMIL-LEN-004
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-004',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Semántica y Vicios de Dicción' LIMIT 1),
  '¿Cuál es la disciplina que se ocupa del estudio del significado de los signos lingüísticos?',
  'medio',
  620,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-004', 'A', 'Los verbos transitivos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-004', 'B', 'Diptongo Creciente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-004', 'C', 'La sílaba que lleva la mayor entonación de voz.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-004', 'D', 'La semántica.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La semántica.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-004', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La semántica.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Morfología y Formación de Palabras', 'Morfología y Formación de Palabras'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'LEN'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Morfología y Formación de Palabras' AND area_id = academico_area_conocimiento.id);

-- Pregunta: COLMIL-LEN-005
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-005',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfología y Formación de Palabras' LIMIT 1),
  '¿Cuál es la ciencia que describe y clasifica a las palabras recurriendo al monema?',
  'medio',
  621,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-005', 'A', 'La Morfología.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La Morfología.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-005', 'B', 'Despectivos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-005', 'C', 'Flexiones', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-005', 'D', 'Morfema flexivo-Desinencias', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-005', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La Morfología.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Fonética, Acentuación y Ortografía', 'Fonética, Acentuación y Ortografía'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'LEN'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Fonética, Acentuación y Ortografía' AND area_id = academico_area_conocimiento.id);

-- Pregunta: COLMIL-LEN-006
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-006',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Para qué sirven los signos de puntuación?',
  'medio',
  622,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-006', 'A', 'Esdrújulas y sobreesdrújulas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-006', 'B', 'Monosílaba, bisílaba, trisílaba y polisílaba.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-006', 'C', 'Son dos vocales juntas pronunciadas en una misma silaba.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-006', 'D', 'Para una correcta expresión y comprensión de los mensajes escritos.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Para una correcta expresión y comprensión de los mensajes escritos.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-006', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Para una correcta expresión y comprensión de los mensajes escritos.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-007
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-007',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se llama el conjunto de tres vocales que se pronuncian en una misma sílaba?',
  'medio',
  623,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-007', 'A', 'Diéresis', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-007', 'B', 'Triptongo', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Triptongo".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-007', 'C', 'Los dos puntos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-007', 'D', 'Esdrújulas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-007', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Triptongo".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-008
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-008',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se llama el conjunto de dos vocales que se pronuncian en una misma sílaba?',
  'medio',
  624,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-008', 'A', 'Sobresdrújulas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-008', 'B', 'Hiato o Adiptongo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-008', 'C', 'Diptongo.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Diptongo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-008', 'D', 'La coma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-008', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Diptongo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-009
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-009',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfología y Formación de Palabras' LIMIT 1),
  '¿Cómo se llama la acción de descomponer y derivar al mismo tiempo una misma palabra?',
  'medio',
  625,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-009', 'A', 'Porque el lexema no sufre ninguna modificación', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-009', 'B', 'Porque el lexema sufre una modificación total o parcial', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-009', 'C', 'Afijo que se añade al final de una palabra para formar una palabra derivada.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-009', 'D', 'Parasíntesis, dando lugar a las palabras parasintéticas', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Parasíntesis, dando lugar a las palabras parasintéticas".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-009', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Parasíntesis, dando lugar a las palabras parasintéticas".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Lengua y Gramática General', 'Lengua y Gramática General'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'LEN'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Lengua y Gramática General' AND area_id = academico_area_conocimiento.id);

-- Pregunta: COLMIL-LEN-010
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-010',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cómo se llama la acción de imitar los sonidos de la naturaleza o los gritos de los animales?',
  'medio',
  626,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-010', 'A', 'Onomatopeya', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Onomatopeya".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-010', 'B', 'Modo Imperativo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-010', 'C', 'Por dos o más proposiciones.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-010', 'D', 'Significado claro y directo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-010', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Onomatopeya".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-011
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-011',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfología y Formación de Palabras' LIMIT 1),
  '¿Cuál es el proceso que consiste en formar palabras compuestas?',
  'medio',
  627,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-011', 'A', 'Composición.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-011', 'B', 'Flexiones', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-011', 'C', 'Prefijos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-011', 'D', 'Es la composición.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la composición.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-011', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la composición.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-012
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-012',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Qué estudia la correcta escritura de las palabras?',
  'medio',
  628,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-012', 'A', 'Los paréntesis', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-012', 'B', 'Esdrújulas y sobreesdrújulas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-012', 'C', 'Acento diacrítico.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-012', 'D', 'La ortografía', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La ortografía".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-012', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La ortografía".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Sintaxis y Estructura Oracional', 'Sintaxis y Estructura Oracional'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'LEN'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Sintaxis y Estructura Oracional' AND area_id = academico_area_conocimiento.id);

-- Pregunta: COLMIL-LEN-013
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-013',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Cuál es la rama de la lingüística que estudia la forma en la que se combinan las palabras, así como las relaciones sintagmáticas y paradigmáticas existentes entre ellas?',
  'medio',
  629,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-013', 'A', 'El dequeísmo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-013', 'B', 'La sintaxis', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La sintaxis".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-013', 'C', 'El verbo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-013', 'D', 'Aquella que tiene dos o más verbos.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-013', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La sintaxis".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-014
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-014',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Es el conjunto de palabras que forman al menos la unidad de habla con sentido propio o sentido en la misma?',
  'medio',
  630,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-014', 'A', 'La oración.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La oración.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-014', 'B', 'La sintaxis', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-014', 'C', 'El dequeísmo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-014', 'D', 'Oración.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-014', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La oración.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-015
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-015',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cómo se denomina al conjunto de reglas que rigen a un idioma o lengua en un momento concreto de su evolución?',
  'medio',
  631,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-015', 'A', 'Gramática sincrónica.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Gramática sincrónica.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-015', 'B', 'Palabras compuestas y palabras simples.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-015', 'C', 'Antónimas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-015', 'D', 'El estudio del significado de las palabras.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-015', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Gramática sincrónica.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Categorías Gramaticales', 'Categorías Gramaticales'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'LEN'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Categorías Gramaticales' AND area_id = academico_area_conocimiento.id);

-- Pregunta: COLMIL-LEN-016
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-016',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Qué tipo de sustantivo son Tropa, rebaño, docena?',
  'medio',
  632,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-016', 'A', 'Adverbios', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-016', 'B', 'Sustantivo colectivo', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sustantivo colectivo".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-016', 'C', 'Los verbos transitivos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-016', 'D', 'A las desinencias.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-016', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sustantivo colectivo".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-017
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-017',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cómo son llamadas las expresiones de ideas o pensamientos completos?',
  'medio',
  633,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-017', 'A', 'Las oraciones.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Las oraciones.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-017', 'B', 'Gramática sincrónica.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-017', 'C', 'La lengua.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-017', 'D', 'Lectura', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-017', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Las oraciones.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-018
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-018',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué son las palabras antónimas?',
  'medio',
  634,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-018', 'A', 'Son palabras con significado contrario/opuesto y escritura diferente.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son palabras con significado contrario/opuesto y escritura diferente.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-018', 'B', 'Conjunto de enunciados que componen un documento escrito.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-018', 'C', 'Son palabras moralmente inaceptables por una sociedad o religión.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-018', 'D', 'Son palabras que tiene un significado diferente pero pueden tener una escritura o una pronunciación igual.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-018', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son palabras con significado contrario/opuesto y escritura diferente.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-019
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-019',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Dónde recibe el acento el hiato?',
  'medio',
  635,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-019', 'A', 'En la sílaba débil que tenga elevación de voz.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "En la sílaba débil que tenga elevación de voz.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-019', 'B', 'Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-019', 'C', 'Monosílaba, bisílaba, trisílaba y polisílaba.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-019', 'D', 'Palabras agudas (u oxítonas).', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-019', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "En la sílaba débil que tenga elevación de voz.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-020
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-020',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cuál es el signo de puntuación que se usa después de las expresiones que sirven para empezar cartas, discursos, etc.?',
  'medio',
  636,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-020', 'A', 'Tilde', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-020', 'B', 'Los dos puntos', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los dos puntos".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-020', 'C', 'Palabras agudas (u oxítonas).', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-020', 'D', 'Sílaba Tónica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-020', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los dos puntos".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-021
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-021',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuáles son las principales clases de género?',
  'medio',
  637,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-021', 'A', 'Son: género masculino, femenino, heterónimo, epiceno y ambiguo.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son: género masculino, femenino, heterónimo, epiceno y ambiguo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-021', 'B', 'La fonética articulatoria', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-021', 'C', 'Es una expresión fija cuyo significado no puede deducirse de las palabras que la componen.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-021', 'D', 'Son palabras que derivan de otra palabra conocida como primitiva.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-021', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son: género masculino, femenino, heterónimo, epiceno y ambiguo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-022
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-022',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cómo se llama a los vocablos que siendo iguales por su forma tiene distinto significado?',
  'medio',
  638,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-022', 'A', 'Del, al', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-022', 'B', 'Homógrafas', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Homógrafas".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-022', 'C', 'Modo Imperativo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-022', 'D', 'Por dos o más proposiciones.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-022', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Homógrafas".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-023
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-023',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cómo se denominan a las palabras que ejercen el mismo oficio que un nombre?',
  'medio',
  639,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-023', 'A', 'Preposición', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-023', 'B', 'Son: Coordinantes y subordinantes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-023', 'C', 'Sustantivo colectivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-023', 'D', 'Los Pronombre', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los Pronombre".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-023', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los Pronombre".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-024
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-024',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuáles son las funciones del lenguaje?',
  'medio',
  640,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-024', 'A', 'Se utilizan para expresar: un consejo, un ruego o petición, un mandato o una orden, una prohibición o negativa.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-024', 'B', 'Separa dos párrafos distintos de contenidos diferentes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-024', 'C', 'Se interesa en la historia de la lengua, y estudia su evolución.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-024', 'D', 'El lenguaje tiene seis funciones: función emotiva o expresiva, función conativa o apelativa, función referencial, función metalingüística, función fática, función poética.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El lenguaje tiene seis funciones: función emotiva o expresiva, función conativa o apelativa, función referencial, función metalingüística, función fática, función poética.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-024', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El lenguaje tiene seis funciones: función emotiva o expresiva, función conativa o apelativa, función referencial, función metalingüística, función fática, función poética.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-025
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-025',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué estudia la gramática?',
  'medio',
  641,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-025', 'A', 'El estudio de las reglas y principios que gobiernan el uso de las lenguas.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El estudio de las reglas y principios que gobiernan el uso de las lenguas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-025', 'B', 'Palabras compuestas y palabras simples.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-025', 'C', 'Son palabras con significado contrario/opuesto y escritura diferente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-025', 'D', 'Variedad de una lengua que se habla en un territorio determinado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-025', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El estudio de las reglas y principios que gobiernan el uso de las lenguas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-026
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-026',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cómo se llama la categoría gramatical que funciona como núcleo del predicado e indica proceso, estado o acción?',
  'medio',
  642,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-026', 'A', 'Son las que afirman o niegan.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-026', 'B', 'El verbo', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El verbo".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-026', 'C', 'El Emisor.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-026', 'D', 'Concluye un texto.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-026', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El verbo".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-027
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-027',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cómo se llama la categoría gramatical que califica, determina al sustantivo y concuerda en género y número?',
  'medio',
  643,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-027', 'A', 'Los Pronombre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-027', 'B', 'Conjunción', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-027', 'C', 'Los adjetivos', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los adjetivos".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-027', 'D', 'Modo subjuntivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-027', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los adjetivos".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-028
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-028',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cómo están integradas las oraciones compuestas?',
  'medio',
  644,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-028', 'A', 'Es divertir y enseñar.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-028', 'B', 'Por dos o más proposiciones.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Por dos o más proposiciones.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-028', 'C', 'Antónimas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-028', 'D', 'Compuestas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-028', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Por dos o más proposiciones.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-029
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-029',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se llama la mayor fuerza o intensidad con la que pronunciamos una sílaba en una palabra?',
  'medio',
  645,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-029', 'A', 'Los corchetes', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-029', 'B', 'Triptongo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-029', 'C', 'Sílaba Tónica', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sílaba Tónica".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-029', 'D', 'Los dos puntos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-029', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sílaba Tónica".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-030
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-030',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿En que se clasifican las palabras, dependiendo de la sílaba en la que se acentúan?',
  'medio',
  646,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-030', 'A', 'Esdrújulas y sobreesdrújulas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-030', 'B', 'Monosílaba, bisílaba, trisílaba y polisílaba.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-030', 'C', 'Mala ubicación de los signos de puntuación', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-030', 'D', 'Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-030', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-031
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-031',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfología y Formación de Palabras' LIMIT 1),
  '¿Qué estudia la morfología?',
  'medio',
  647,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-031', 'A', 'Porque el lexema sufre una modificación total o parcial', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-031', 'B', 'Afijo que se añade al final de una palabra para formar una palabra derivada.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-031', 'C', 'Es la ciencia que describe y clasifica a las palabras recurriendo al monema.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la ciencia que describe y clasifica a las palabras recurriendo al monema.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-031', 'D', 'Afijo que se añade al comienzo de una palabra para formar una palabra derivada.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-031', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la ciencia que describe y clasifica a las palabras recurriendo al monema.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-032
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-032',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfología y Formación de Palabras' LIMIT 1),
  '¿Cómo se clasifican los morfemas?',
  'medio',
  648,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-032', 'A', 'Independientes y dependientes (flexiones y afijos)', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Independientes y dependientes (flexiones y afijos)".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-032', 'B', 'Es la ciencia que describe y clasifica a las palabras recurriendo al monema.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-032', 'C', 'Para modificar el significado de una palabra y eso permite crear nuevas palabras.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-032', 'D', 'Porque el lexema sufre una modificación total o parcial', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-032', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Independientes y dependientes (flexiones y afijos)".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-033
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-033',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Dónde se encuentra el ruido fisiológico?',
  'medio',
  649,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-033', 'A', 'Función emotiva, sintomática o expresiva. (Según funciones del lenguaje) Es quien habla y codifica el mensaje. (Dentro de un proceso comunicativo)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-033', 'B', 'La crítica periodística cumple tres funciones simultáneas: informa, orienta y educa a los lectores.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-033', 'C', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-033', 'D', 'Es cualquier problema fisiológico, que sea en el cuerpo del receptor o emisor, que interfiera con la comunicación.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es cualquier problema fisiológico, que sea en el cuerpo del receptor o emisor, que interfiera con la comunicación.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-033', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es cualquier problema fisiológico, que sea en el cuerpo del receptor o emisor, que interfiera con la comunicación.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-034
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-034',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Quién es el codificador?',
  'medio',
  650,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-034', 'A', 'Función poética o estética.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-034', 'B', 'Ruido fisiológico', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-034', 'C', 'El Emisor.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El Emisor.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-034', 'D', 'Es el ruido.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-034', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El Emisor.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-035
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-035',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es el código?',
  'medio',
  651,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-035', 'A', 'Es aquel que representa algún episodio o conflicto de la vida de los seres humanos por medio del diálogo de los personajes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-035', 'B', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-035', 'C', 'Género literario constituido por las obras que se caracterizan por expresar sentimientos y emociones profundas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-035', 'D', 'Expresar el punto de vista de quién escribe, que interpreta y comenta la realidad, evalúa las circunstancias en que se han producido los hechos, y expresa juicios sobre los motivos y sobre las consecuencias que puedan derivarse de ellas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-035', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-036
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-036',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es el mensaje?',
  'medio',
  652,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-036', 'A', 'Significado claro y directo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-036', 'B', 'Es lo que se quiere transmitir, la información.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es lo que se quiere transmitir, la información.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-036', 'C', 'Son palabras que derivan de otra palabra conocida como primitiva.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-036', 'D', 'Es destacar, resaltar las ideas o palabras esenciales de un texto.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-036', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es lo que se quiere transmitir, la información.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-037
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-037',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Qué es un sustantivo?',
  'medio',
  653,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-037', 'A', 'El que nombra o designa: personas, animas, cosas, pensamientos, sentimientos, alimentos e ideales.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El que nombra o designa: personas, animas, cosas, pensamientos, sentimientos, alimentos e ideales.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-037', 'B', 'Cuando la acción la realizan varias personas y ellos mismos se benefician recíprocamente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-037', 'C', 'Existen 12 clases de sustantivo: primitivas, derivadas, simples, compuestas, común, propias, concreto, abstracto, contable, incontable, individual y colectivas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-037', 'D', 'Indican si el objeto pertenece a una o varias personas que se llaman poseedores.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-037', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El que nombra o designa: personas, animas, cosas, pensamientos, sentimientos, alimentos e ideales.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-038
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-038',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cómo se llama la ciencia que tiene a la lengua como objeto de estudio?',
  'medio',
  654,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-038', 'A', 'Indicio, icono y símbolo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-038', 'B', 'Lingüística y antiguamente era la gramática.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Lingüística y antiguamente era la gramática.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-038', 'C', 'Indica la procedencia geográfica.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-038', 'D', 'La fonética articulatoria', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-038', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Lingüística y antiguamente era la gramática.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-039
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-039',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se llama el acento que tiene que ver con el cambio de significado en dos palabras con la misma forma?',
  'medio',
  655,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-039', 'A', 'Acento diacrítico.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Acento diacrítico.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-039', 'B', 'Tilde', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-039', 'C', 'El guion corto.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-039', 'D', 'Agudas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-039', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Acento diacrítico.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-040
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-040',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuáles son los niveles del signo lingüístico?',
  'medio',
  656,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-040', 'A', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-040', 'B', 'Significante (forma física/escritura) y el significado (definición o imagen)', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Significante (forma física/escritura) y el significado (definición o imagen)".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-040', 'C', 'Consiste en contar hechos, reales o ficticios, que suceden a los personajes en espacio y tiempo determinado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-040', 'D', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-040', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Significante (forma física/escritura) y el significado (definición o imagen)".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-041
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-041',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  'Cuando hay problemas en el habla del emisor o en el oído del receptor, ejemplo: persona que no oye bien, que no ve bien o que tartamudea ¿Cómo se llama a ese tipo de barrera de comunicación?',
  'medio',
  657,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-041', 'A', 'Como interferencias.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-041', 'B', 'Son las que afirman o niegan.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-041', 'C', 'Ruido fisiológico', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Ruido fisiológico".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-041', 'D', 'Por Ferdinand Saussure', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-041', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Ruido fisiológico".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-042
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-042',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  'Cuando en el proceso de comunicación participan aparatos electrónicos y eléctricos que interfieran en la claridad del mensaje a ¿Qué tipo de barrera nos referimos?',
  'medio',
  658,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-042', 'A', 'Barreras físicas', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Barreras físicas".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-042', 'B', 'El Emisor.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-042', 'C', 'Es el ruido.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-042', 'D', 'Es el contexto', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-042', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Barreras físicas".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-043
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-043',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cómo se llama a la capacidad que el hombre tiene para transmitir sus intenciones, deseos, sentimientos, saberes y experiencias de persona a persona?',
  'medio',
  659,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-043', 'A', 'Son las que afirman o niegan.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-043', 'B', 'La comunicación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-043', 'C', 'Por Ferdinand Saussure', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-043', 'D', 'Es la comunicación Humana a través del lenguaje.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la comunicación Humana a través del lenguaje.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-043', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la comunicación Humana a través del lenguaje.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-044
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-044',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿A qué nos referimos cuándo hablamos de un sistema de signos ordenados en un lenguaje que producen información y significación?',
  'medio',
  660,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-044', 'A', 'Antónimas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-044', 'B', 'Compuestas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-044', 'C', 'La lengua.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La lengua.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-044', 'D', 'Indica la procedencia geográfica.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-044', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La lengua.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-045
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-045',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfología y Formación de Palabras' LIMIT 1),
  '¿Cómo se llaman los morfemas que indican número, género, tiempo y persona?',
  'medio',
  661,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-045', 'A', 'Despectivos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-045', 'B', 'Morfema flexivo-Desinencias', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Morfema flexivo-Desinencias".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-045', 'C', 'Independientes y dependientes (flexiones y afijos)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-045', 'D', 'Composición.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-045', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Morfema flexivo-Desinencias".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-046
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-046',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cómo se llama la ciencia que estudia la función que cumplen los órganos humanos en el lenguaje?',
  'medio',
  662,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-046', 'A', 'Por Ferdinand Saussure', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-046', 'B', 'Ruido fisiológico', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-046', 'C', 'Es el contexto', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-046', 'D', 'Fonética', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Fonética".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-046', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Fonética".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-047
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-047',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la lengua?',
  'medio',
  663,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-047', 'A', 'Descriptivo, narrativo, argumentativo, expositivo, dialogado e instructivo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-047', 'B', 'Es un sistema de signos ordenados en un lenguaje que producen información y significación.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un sistema de signos ordenados en un lenguaje que producen información y significación.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-047', 'C', 'Es un conjunto de letras orales o escritas que tiene significado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-047', 'D', 'Lineal Horizontal, Estructural, de Realce y Lateral.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-047', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un sistema de signos ordenados en un lenguaje que producen información y significación.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-048
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-048',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es el lenguaje?',
  'medio',
  664,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-048', 'A', 'Su objetivo es entregar información de actualidad.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-048', 'B', 'Son: informativo, opinión, interpretativo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-048', 'C', 'Forma de expresión lingüística habitual, no sujeta a la medida y cadencia del verso.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-048', 'D', 'Es el sistema a través del cual el hombre o los animales comunican sus sentimientos e ideas.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el sistema a través del cual el hombre o los animales comunican sus sentimientos e ideas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-048', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el sistema a través del cual el hombre o los animales comunican sus sentimientos e ideas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-049
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-049',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿A qué tipo de comunicación pertenecen los gestos faciales, visuales y movimientos?',
  'medio',
  665,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-049', 'A', 'Ruido fisiológico', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-049', 'B', 'El verbo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-049', 'C', 'Argumentativo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-049', 'D', 'A la mímica', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "A la mímica".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-049', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "A la mímica".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-050
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-050',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuál es la ciencia que estudia la producción de sonidos, las articulaciones relacionadas con la estructura que intervienen en el proceso de emisión de los sonidos?',
  'medio',
  666,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-050', 'A', 'Texto narrativo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-050', 'B', 'La jerga', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-050', 'C', 'La fonética articulatoria', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La fonética articulatoria".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-050', 'D', 'Del, al', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-050', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La fonética articulatoria".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-051
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-051',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cómo se llama a la ciencia general que estudia los signos?',
  'medio',
  667,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-051', 'A', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-051', 'B', 'El estudio de las reglas y principios que gobiernan el uso de las lenguas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-051', 'C', 'La semiología es una ciencia que se encarga del estudio de los signos en la vida social.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La semiología es una ciencia que se encarga del estudio de los signos en la vida social.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-051', 'D', 'Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-051', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La semiología es una ciencia que se encarga del estudio de los signos en la vida social.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-052
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-052',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es un código?',
  'medio',
  668,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-052', 'A', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-052', 'B', 'Narración popular que cuenta un hecho real o fabuloso adornado con elementos fantásticos o maravillosos del folclore, que en su origen se transmitía de forma oral.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-052', 'C', 'Abreviatura formada por las letras iniciales de una frase o de una expresión que son normalmente nombres de instituciones, empresas, etc.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-052', 'D', 'Relato oral o escrito en el que se cuenta algo que ha sucedido realmente, hechos o historias ficticias.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-052', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-053
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-053',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la palabra?',
  'medio',
  669,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-053', 'A', 'Es un conjunto de letras orales o escritas que tiene significado.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un conjunto de letras orales o escritas que tiene significado.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-053', 'B', 'Son: informativo, opinión, interpretativo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-053', 'C', 'Es el significado o definición comprensiva de un término no directo pero asociado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-053', 'D', 'Por dos o más proposiciones.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-053', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un conjunto de letras orales o escritas que tiene significado.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-054
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-054',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cómo se llama a la interferencia que impide la comunicación eficaz del mensaje?',
  'medio',
  670,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-054', 'A', 'Las barreras en el proceso de comunicación.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Las barreras en el proceso de comunicación.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-054', 'B', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-054', 'C', 'Separa dos párrafos distintos de contenidos diferentes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-054', 'D', 'Es la comunicación Humana a través del lenguaje.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-054', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Las barreras en el proceso de comunicación.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-055
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-055',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál es la función primordial del lenguaje?',
  'medio',
  671,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-055', 'A', 'Barreras físicas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-055', 'B', 'Fonética', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-055', 'C', 'Ruido fisiológico', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-055', 'D', 'La comunicación.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La comunicación.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-055', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La comunicación.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-056
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-056',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué estudia la gramática sincrónica?',
  'medio',
  672,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-056', 'A', 'Es lo que se quiere transmitir, la información.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-056', 'B', 'Estudia el conjunto de reglas que rigen a un idioma o lengua en un momento concreto de su evolución.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Estudia el conjunto de reglas que rigen a un idioma o lengua en un momento concreto de su evolución.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-056', 'C', 'Son aquellos en los que, además de informar de un suceso o acontecimiento, el periodista expresa su opinión.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-056', 'D', 'Actividad que consiste en construir, descifrar e interpretar el significado de cualquier tipo de signo que nos proporciona conocimiento.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-056', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Estudia el conjunto de reglas que rigen a un idioma o lengua en un momento concreto de su evolución.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-057
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-057',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál es la función de la gramática diacrónica?',
  'medio',
  673,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-057', 'A', 'La crítica periodística cumple tres funciones simultáneas: informa, orienta y educa a los lectores.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-057', 'B', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-057', 'C', 'Son oraciones excluyentes que son separadas por la conjunción disyuntiva', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-057', 'D', 'Se interesa en la historia de la lengua, y estudia su evolución.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Se interesa en la historia de la lengua, y estudia su evolución.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-057', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Se interesa en la historia de la lengua, y estudia su evolución.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-058
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-058',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Semántica y Vicios de Dicción' LIMIT 1),
  '¿Cuáles son las partes de la gramática?',
  'medio',
  674,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-058', 'A', 'Palabras con significado parecido o igual con una escritura diferente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-058', 'B', 'Palabras con significado y escritura diferente pero con un sonido igual.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-058', 'C', 'Palabras con significado contrario, opuesto y diferente escritura.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-058', 'D', 'Fonética, fonología, morfología, sintaxis y semántica.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Fonética, fonología, morfología, sintaxis y semántica.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-058', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Fonética, fonología, morfología, sintaxis y semántica.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-059
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-059',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué estudia la fonética?',
  'medio',
  675,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-059', 'A', 'Es la ciencia que estudia cómo se producen y se perciben los sonidos de una lengua.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la ciencia que estudia cómo se producen y se perciben los sonidos de una lengua.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-059', 'B', 'De llaves, de rayas, de números y de letras, diagramas, barras y desarrollo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-059', 'C', 'El resumen es la exposición breve oral o escrita, de lo esencial de un tema o materia.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-059', 'D', 'Es lo que se quiere transmitir, la información.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-059', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la ciencia que estudia cómo se producen y se perciben los sonidos de una lengua.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-060
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-060',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es el párrafo?',
  'medio',
  676,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-060', 'A', 'Es una unidad comunicativa formada por un conjunto de oraciones secuenciales que trata un mismo tema.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una unidad comunicativa formada por un conjunto de oraciones secuenciales que trata un mismo tema.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-060', 'B', 'Palabras con escritura diferente y mismo significado. Puerco/cerdo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-060', 'C', 'A qué nos referimos cuándo hablamos de un sistema de signos ordenados en un lenguaje que producen información y significación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-060', 'D', 'Es lo que se quiere transmitir, la información.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-060', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una unidad comunicativa formada por un conjunto de oraciones secuenciales que trata un mismo tema.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-061
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-061',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál es la principal función del párrafo narrativo?',
  'medio',
  677,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-061', 'A', 'Es un documento escrito que tiene la función de informar de forma argumentativa sobre un tema.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-061', 'B', 'Consiste en contar hechos, reales o ficticios, que suceden a los personajes en espacio y tiempo determinado.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Consiste en contar hechos, reales o ficticios, que suceden a los personajes en espacio y tiempo determinado.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-061', 'C', 'Función emotiva, sintomática o expresiva. (Según funciones del lenguaje) Es quien habla y codifica el mensaje. (Dentro de un proceso comunicativo)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-061', 'D', 'Disciplina lingüística que estudia el orden y la relación de las palabras o sintagmas en la oración, así como las funciones que cumplen', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-061', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Consiste en contar hechos, reales o ficticios, que suceden a los personajes en espacio y tiempo determinado.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-062
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-062',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Cuáles son las características principales de un párrafo?',
  'medio',
  678,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-062', 'A', 'O enunciado es un conjunto organizado de palabras que expresan juntas una oración de idea completa.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-062', 'B', 'Sustantivas, adjetivas y adverbiales.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-062', 'C', 'Son las que poseen dos miembros: Sujeto y Predicado', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-062', 'D', 'Oración principal, oraciones secundarias, coherencia y cohesión.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Oración principal, oraciones secundarias, coherencia y cohesión.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-062', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Oración principal, oraciones secundarias, coherencia y cohesión.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-063
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-063',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cómo se conoce a las barreras en la comunicación?',
  'medio',
  679,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-063', 'A', 'Ruido fisiológico', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-063', 'B', 'Las barreras en el proceso de comunicación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-063', 'C', 'El Emisor.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-063', 'D', 'Como interferencias.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Como interferencias.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-063', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Como interferencias.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-064
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-064',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál es la función del lenguaje?',
  'medio',
  680,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-064', 'A', 'Fonética', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-064', 'B', 'La comunicación.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La comunicación.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-064', 'C', 'Como interferencias.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-064', 'D', 'A la mímica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-064', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La comunicación.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-065
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-065',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál de las funciones del lenguaje se refiere a la parte estética del mensaje?',
  'medio',
  681,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-065', 'A', 'Función poética o estética.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Función poética o estética.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-065', 'B', 'Es el contexto', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-065', 'C', 'El verbo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-065', 'D', 'Barreras físicas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-065', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Función poética o estética.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-066
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-066',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cuántos tipos de barras existen como signo de puntuación y cuáles son?',
  'medio',
  682,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-066', 'A', 'Monosílaba, bisílaba, trisílaba y polisílaba.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-066', 'B', 'Son: barra oblicua (/), barra doble (//),barra inversa (\), barra vertical (|), doble barra vertical (||).', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son: barra oblicua (/), barra doble (//),barra inversa (\), barra vertical (|), doble barra vertical (||).".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-066', 'C', 'Un verso es un conjunto de palabras que están sujetas a un ritmo y que están determinadas por una cierta cantidad de sílabas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-066', 'D', 'Para una correcta expresión y comprensión de los mensajes escritos.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-066', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son: barra oblicua (/), barra doble (//),barra inversa (\), barra vertical (|), doble barra vertical (||).".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-067
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-067',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Qué signo de puntuación de utiliza para encerrar una cita o frase textual?',
  'medio',
  683,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-067', 'A', 'Las comillas', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Las comillas".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-067', 'B', 'Graves', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-067', 'C', 'Acento distinto', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-067', 'D', 'Apóstrofo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-067', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Las comillas".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-068
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-068',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es el subrayado?',
  'medio',
  684,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-068', 'A', 'Palabra o expresión más suave o decorosa con que se sustituye otra considerada tabú, de mal gusto, grosera o demasiado franca.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-068', 'B', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-068', 'C', 'Son palabras moralmente inaceptables por una sociedad o religión.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-068', 'D', 'Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-068', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-069
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-069',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuál es el objetivo del subrayado?',
  'medio',
  685,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-069', 'A', 'Es destacar, resaltar las ideas o palabras esenciales de un texto.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es destacar, resaltar las ideas o palabras esenciales de un texto.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-069', 'B', 'Son palabras moralmente inaceptables por una sociedad o religión.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-069', 'C', 'Palabras compuestas y palabras simples.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-069', 'D', 'Son palabras que no deriva de ninguna otra palabra.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-069', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es destacar, resaltar las ideas o palabras esenciales de un texto.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-070
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-070',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuáles son los tipos de subrayados existentes?',
  'medio',
  686,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-070', 'A', 'Significado claro y directo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-070', 'B', 'El estudio del significado de las palabras.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-070', 'C', 'Lineal Horizontal, Estructural, de Realce y Lateral.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Lineal Horizontal, Estructural, de Realce y Lateral.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-070', 'D', 'Uso habitual de dos lenguas indistintamente por parte de un individuo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-070', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Lineal Horizontal, Estructural, de Realce y Lateral.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-071
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-071',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿En qué consiste el esquema?',
  'medio',
  687,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-071', 'A', 'Es un organizador gráfico de la información de un texto que nos permiten captar sus ideas más importantes y disponerla de manera que a la vista podamos llegar a la comprensión de lo que hemos leído o estudiado.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un organizador gráfico de la información de un texto que nos permiten captar sus ideas más importantes y disponerla de manera que a la vista podamos llegar a la comprensión de lo que hemos leído o estudiado.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-071', 'B', 'Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo pequeño.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-071', 'C', 'Son palabras con significado contrario/opuesto y escritura diferente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-071', 'D', 'Consiste en un texto expositivo-argumentativo, normalmente no firmado, que explica, valora y juzga un hecho noticioso de especial importancia.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-071', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un organizador gráfico de la información de un texto que nos permiten captar sus ideas más importantes y disponerla de manera que a la vista podamos llegar a la comprensión de lo que hemos leído o estudiado.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-072
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-072',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué tipos de esquemas existen?',
  'medio',
  688,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-072', 'A', 'De llaves, de rayas, de números y de letras, diagramas, barras y desarrollo.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "De llaves, de rayas, de números y de letras, diagramas, barras y desarrollo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-072', 'B', 'Es un conjunto de letras orales o escritas que tiene significado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-072', 'C', 'Es lo que se quiere transmitir, la información.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-072', 'D', 'Para diferenciar el significado y dar entonación en cada palabra.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-072', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "De llaves, de rayas, de números y de letras, diagramas, barras y desarrollo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-073
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-073',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es el resumen?',
  'medio',
  689,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-073', 'A', 'El resumen es la exposición breve oral o escrita, de lo esencial de un tema o materia.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El resumen es la exposición breve oral o escrita, de lo esencial de un tema o materia.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-073', 'B', 'El estudio de las reglas y principios que gobiernan el uso de las lenguas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-073', 'C', 'Es una unidad comunicativa formada por un conjunto de oraciones secuenciales que trata un mismo tema.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-073', 'D', 'Son herramientas gráficas para organizar y representar el conocimiento.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-073', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El resumen es la exposición breve oral o escrita, de lo esencial de un tema o materia.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-074
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-074',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es un mapa conceptual?',
  'medio',
  690,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-074', 'A', 'Es aquella obra de arte que se presenta en forma escrita, táctil u oral.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-074', 'B', 'Son herramientas gráficas para organizar y representar el conocimiento.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son herramientas gráficas para organizar y representar el conocimiento.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-074', 'C', 'Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-074', 'D', 'Lingüística y antiguamente era la gramática.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-074', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son herramientas gráficas para organizar y representar el conocimiento.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-075
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-075',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Cuáles son los signos gráficos del mapa conceptual?',
  'medio',
  691,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-075', 'A', 'Concepto, proposición y palabras de enlace y líneas de conexión.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Concepto, proposición y palabras de enlace y líneas de conexión.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-075', 'B', 'Son las que contienen un solo elemento sintáctico: Sujeto o Predicado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-075', 'C', 'Son verbos que sirven para conectar al sujeto con su descripción denominado como atributo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-075', 'D', 'Son las que poseen dos miembros: Sujeto y Predicado', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-075', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Concepto, proposición y palabras de enlace y líneas de conexión.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-076
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-076',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es un mapa mental?',
  'medio',
  692,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-076', 'A', 'Es un diagrama usado para representar palabras, ideas, tareas, dibujos, u otros conceptos ligados y dispuestos radialmente alrededor de una palabra clave o de una idea central. Utiliza colores e imágenes.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un diagrama usado para representar palabras, ideas, tareas, dibujos, u otros conceptos ligados y dispuestos radialmente alrededor de una palabra clave o de una idea central. Utiliza colores e imágenes.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-076', 'B', 'Es el sistema a través del cual el hombre o los animales comunican sus sentimientos e ideas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-076', 'C', 'Está asociada a las relaciones que se establecen entre los propios elementos que componen el texto(es decir, las oraciones) y los vínculos que establecen entre sí para asegurar la correcta transmisión del mensaje.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-076', 'D', 'Son palabras moralmente inaceptables por una sociedad o religión.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-076', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un diagrama usado para representar palabras, ideas, tareas, dibujos, u otros conceptos ligados y dispuestos radialmente alrededor de una palabra clave o de una idea central. Utiliza colores e imágenes.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-077
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-077',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es el dialecto?',
  'medio',
  693,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-077', 'A', 'Su objetivo es entregar información de actualidad.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-077', 'B', 'Descriptivo, narrativo, argumentativo, expositivo, dialogado e instructivo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-077', 'C', 'Variedad de una lengua que se habla en un territorio determinado.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Variedad de una lengua que se habla en un territorio determinado.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-077', 'D', 'Lineal Horizontal, Estructural, de Realce y Lateral.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-077', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Variedad de una lengua que se habla en un territorio determinado.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-078
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-078',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Qué es el artículo?',
  'medio',
  694,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-078', 'A', 'Indican si el objeto pertenece a una o varias personas que se llaman poseedores.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-078', 'B', 'Es un determinante que precisa al sustantivo y concuerda con este en género y número.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un determinante que precisa al sustantivo y concuerda con este en género y número.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-078', 'C', 'En tres formas: superioridad, inferioridad, igualdad', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-078', 'D', 'Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-078', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un determinante que precisa al sustantivo y concuerda con este en género y número.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-079
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-079',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuáles son las contracciones del artículo?',
  'medio',
  695,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-079', 'A', 'Antónimas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-079', 'B', 'Del, al', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Del, al".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-079', 'C', 'La lengua.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-079', 'D', 'Onomatopeya', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-079', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Del, al".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-080
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-080',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Qué categoría gramatical es la más importante en la oración?',
  'medio',
  696,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-080', 'A', 'La sintaxis', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-080', 'B', 'Oración.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-080', 'C', 'La oración.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-080', 'D', 'El verbo', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El verbo".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-080', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El verbo".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-081
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-081',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cuáles son los accidentes gramaticales del verbo?',
  'medio',
  697,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-081', 'A', 'Los que carecen de alguna conjugación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-081', 'B', 'Tiempo, persona, modo, aspecto, voz y número.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Tiempo, persona, modo, aspecto, voz y número.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-081', 'C', 'Los adjetivos calificativos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-081', 'D', 'A las preposiciones', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-081', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Tiempo, persona, modo, aspecto, voz y número.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-082
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-082',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cuáles son los verboides?',
  'medio',
  698,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-082', 'A', 'Lugar, tiempo, modo, causa, cantidad, interrogativos, afirmativos, negación, duda.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-082', 'B', 'La palabra que remplaza, sustituye o va en lugar de un sustantivo anteriormente mencionado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-082', 'C', 'Son las formas no personales del verbo: infinitivo, gerundio y participio.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son las formas no personales del verbo: infinitivo, gerundio y participio.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-082', 'D', 'Cuando la acción la realizan varias personas y ellos mismos se benefician recíprocamente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-082', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son las formas no personales del verbo: infinitivo, gerundio y participio.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-083
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-083',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Qué es el pronombre?',
  'medio',
  699,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-083', 'A', 'Es la clase de verbo cuyo significado denota una acción.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-083', 'B', 'La palabra que remplaza, sustituye o va en lugar de un sustantivo anteriormente mencionado.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La palabra que remplaza, sustituye o va en lugar de un sustantivo anteriormente mencionado.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-083', 'C', 'En tres formas: superioridad, inferioridad, igualdad', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-083', 'D', 'Aquellos que tiene un objeto directo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-083', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La palabra que remplaza, sustituye o va en lugar de un sustantivo anteriormente mencionado.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-084
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-084',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿La palabra “de” a que categoría gramatical pertenece?',
  'medio',
  700,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-084', 'A', 'Son: Coordinantes y subordinantes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-084', 'B', 'Pronombres reflexivos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-084', 'C', 'Modo subjuntivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-084', 'D', 'Preposición', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Preposición".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-084', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Preposición".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-085
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-085',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Qué función cumple el emisor?',
  'medio',
  701,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-085', 'A', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-085', 'B', 'Es quien realiza la acción o de lo que se habla en la oración.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-085', 'C', 'Función emotiva, sintomática o expresiva. (Según funciones del lenguaje) Es quien habla y codifica el mensaje. (Dentro de un proceso comunicativo)', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Función emotiva, sintomática o expresiva. (Según funciones del lenguaje) Es quien habla y codifica el mensaje. (Dentro de un proceso comunicativo)".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-085', 'D', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-085', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Función emotiva, sintomática o expresiva. (Según funciones del lenguaje) Es quien habla y codifica el mensaje. (Dentro de un proceso comunicativo)".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-086
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-086',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Qué función cumple el receptor?',
  'medio',
  702,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-086', 'A', 'Función apelativa o conativa. (Según funciones del lenguaje) Es quien escucha y decodifica el mensaje. (Dentro de un proceso comunicativo)', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Función apelativa o conativa. (Según funciones del lenguaje) Es quien escucha y decodifica el mensaje. (Dentro de un proceso comunicativo)".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-086', 'B', 'Es cualquier problema fisiológico, que sea en el cuerpo del receptor o emisor, que interfiera con la comunicación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-086', 'C', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-086', 'D', 'Es una combinación de palabras que desempeña alguna función sintáctica dentro de la oración.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-086', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Función apelativa o conativa. (Según funciones del lenguaje) Es quien escucha y decodifica el mensaje. (Dentro de un proceso comunicativo)".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-087
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-087',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Qué es el canal?',
  'medio',
  703,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-087', 'A', 'Es el medio por el cual se envía el mensaje.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el medio por el cual se envía el mensaje.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-087', 'B', 'La comunicación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-087', 'C', 'Es la comunicación Humana a través del lenguaje.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-087', 'D', 'Se interesa en la historia de la lengua, y estudia su evolución.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-087', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el medio por el cual se envía el mensaje.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-088
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-088',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se llaman los signos de puntuación que se utilizan para cualquier interrogante?',
  'medio',
  704,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-088', 'A', 'Signos de interrogación.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Signos de interrogación.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-088', 'B', 'Palabras agudas (u oxítonas).', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-088', 'C', 'Diéresis', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-088', 'D', 'Los paréntesis', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-088', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Signos de interrogación.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-089
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-089',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se llama el signo de puntuación que se utiliza para omitir palabras malsonantes?',
  'medio',
  705,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-089', 'A', 'Las comillas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-089', 'B', 'Acento diacrítico.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-089', 'C', 'Apóstrofo.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Apóstrofo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-089', 'D', 'Palabras agudas (u oxítonas).', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-089', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Apóstrofo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-090
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-090',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se llama el signo de puntuación que utiliza para separar los dos elementos que integran una palabra compuesta?',
  'medio',
  706,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-090', 'A', 'El guion corto.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El guion corto.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-090', 'B', 'Los paréntesis', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-090', 'C', 'Palabras agudas (u oxítonas).', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-090', 'D', 'La coma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-090', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El guion corto.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-091
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-091',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se llama el signo de puntuación que se utiliza para señalar la pronunciación de la vocal u en las combinaciones gue, gui?',
  'medio',
  707,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-091', 'A', 'Diéresis', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Diéresis".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-091', 'B', 'Sílaba Tónica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-091', 'C', 'Tilde', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-091', 'D', 'Las comillas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-091', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Diéresis".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-092
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-092',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se llama el signo de puntuación que se utiliza para señalar una nota al margen o al pie de la página dentro de un texto?',
  'medio',
  708,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-092', 'A', 'El asterisco', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El asterisco".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-092', 'B', 'Los dos puntos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-092', 'C', 'Diéresis', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-092', 'D', 'Esdrújulas y sobreesdrújulas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-092', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El asterisco".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-093
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-093',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se llama el signo de puntuación que se utiliza para separar los elementos de una enumeración?',
  'medio',
  709,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-093', 'A', 'Esdrújulas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-093', 'B', 'Apóstrofo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-093', 'C', 'La coma', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La coma".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-093', 'D', 'Sílaba Tónica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-093', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La coma".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-094
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-094',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuántos tipos de puntos existen?',
  'medio',
  710,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-094', 'A', '3 tipos de puntos que son: seguido, aparte y final.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "3 tipos de puntos que son: seguido, aparte y final.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-094', 'B', 'La fonética articulatoria', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-094', 'C', 'Es la ciencia que estudia cómo se producen y se perciben los sonidos de una lengua.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-094', 'D', 'Es el significado o definición comprensiva de un término no directo pero asociado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-094', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "3 tipos de puntos que son: seguido, aparte y final.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-095
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-095',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál es la función del punto aparte?',
  'medio',
  711,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-095', 'A', 'Separa dos párrafos distintos de contenidos diferentes.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Separa dos párrafos distintos de contenidos diferentes.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-095', 'B', 'La función copulativa es la de unir dos o más proposiciones con conjunción coordinantes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-095', 'C', 'Convencer o persuadir al receptor para que actúe de una manera determinada.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-095', 'D', 'Es una combinación de palabras que desempeña alguna función sintáctica dentro de la oración.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-095', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Separa dos párrafos distintos de contenidos diferentes.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-096
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-096',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál es la función del punto final?',
  'medio',
  712,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-096', 'A', 'Barreras físicas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-096', 'B', 'Concluye un texto.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Concluye un texto.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-096', 'C', 'Es el contexto', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-096', 'D', 'La comunicación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-096', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Concluye un texto.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-097
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-097',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se llama el signo de puntuación que se utiliza dentro de un enunciado que va ya entre paréntesis y es para introducir una precisión?',
  'medio',
  713,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-097', 'A', 'Hiato o Adiptongo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-097', 'B', 'Virgulilla', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-097', 'C', 'Los corchetes', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los corchetes".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-097', 'D', 'El asterisco', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-097', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los corchetes".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-098
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-098',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cuál es el otro nombre con el que se conoce la tilde?',
  'medio',
  714,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-098', 'A', 'Virgulilla', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Virgulilla".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-098', 'B', 'La coma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-098', 'C', 'Triptongo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-098', 'D', 'Acento diacrítico.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-098', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Virgulilla".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-099
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-099',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Con que otro nombre se conoce el acento ortográfico?',
  'medio',
  715,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-099', 'A', 'Tilde', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Tilde".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-099', 'B', 'Diéresis', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-099', 'C', 'Sílaba Tónica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-099', 'D', 'Sobresdrújulas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-099', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Tilde".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-100
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-100',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se clasifican las palabras según la posición de la sílaba acentuada?',
  'medio',
  716,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-100', 'A', 'En la sílaba débil que tenga elevación de voz.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-100', 'B', 'Agudas, graves o llanas, esdrújulas y sobresdrújulas.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Agudas, graves o llanas, esdrújulas y sobresdrújulas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-100', 'C', 'Para una correcta expresión y comprensión de los mensajes escritos.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-100', 'D', 'La sílaba que no tiene fuerza en su pronunciación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-100', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Agudas, graves o llanas, esdrújulas y sobresdrújulas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-101
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-101',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se llaman las palabras que llevan tilde en la última sílaba?',
  'medio',
  717,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-101', 'A', 'Apóstrofo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-101', 'B', 'Acento distinto', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-101', 'C', 'Diéresis', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-101', 'D', 'Agudas', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Agudas".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-101', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Agudas".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-102
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-102',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se llaman las palabras que llevan tilde en la penúltima sílaba?',
  'medio',
  718,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-102', 'A', 'Agudas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-102', 'B', 'Diptongo Creciente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-102', 'C', 'Graves', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Graves".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-102', 'D', 'Apóstrofo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-102', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Graves".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-103
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-103',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se llaman las palabras que llevan tilde en la antepenúltima sílaba?',
  'medio',
  719,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-103', 'A', 'Los paréntesis', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-103', 'B', 'Graves', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-103', 'C', 'Triptongo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-103', 'D', 'Esdrújulas', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Esdrújulas".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-103', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Esdrújulas".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-104
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-104',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se llaman las palabras que llevan tilde en la anterior a la antepenúltima sílaba?',
  'medio',
  720,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-104', 'A', 'Sobresdrújulas', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sobresdrújulas".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-104', 'B', 'Las comillas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-104', 'C', 'Virgulilla', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-104', 'D', 'Signos de interrogación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-104', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sobresdrújulas".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-105
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-105',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Qué es el acento prosódico?',
  'medio',
  721,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-105', 'A', 'Es una vocal o grupo de letras que se pronuncian en un golpe de voz.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-105', 'B', 'Acento Tónico, Intensidad o Arsis.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-105', 'C', 'Es la mayor fuerza de intensidad al pronunciar una sílaba y es aquel que no lleva ninguna marca de escritura.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la mayor fuerza de intensidad al pronunciar una sílaba y es aquel que no lleva ninguna marca de escritura.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-105', 'D', 'En la sílaba débil que tenga elevación de voz.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-105', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la mayor fuerza de intensidad al pronunciar una sílaba y es aquel que no lleva ninguna marca de escritura.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-106
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-106',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Qué es el acento diacrítico?',
  'medio',
  722,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-106', 'A', 'Para una correcta expresión y comprensión de los mensajes escritos.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-106', 'B', 'Se emplea para distinguir significados en pares de palabras, frecuentemente monosílabas.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Se emplea para distinguir significados en pares de palabras, frecuentemente monosílabas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-106', 'C', 'Mala ubicación de los signos de puntuación', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-106', 'D', 'La sílaba que no tiene fuerza en su pronunciación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-106', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Se emplea para distinguir significados en pares de palabras, frecuentemente monosílabas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-107
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-107',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Cómo se llama a la unidad con sentido que expresa coherencia gramatical completa?',
  'medio',
  723,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-107', 'A', 'Oración.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Oración.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-107', 'B', 'La oración.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-107', 'C', 'El dequeísmo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-107', 'D', 'El verbo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-107', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Oración.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-108
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-108',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es el extranjerismo?',
  'medio',
  724,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-108', 'A', 'Es una palabra o frase que se toma de otro idioma.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una palabra o frase que se toma de otro idioma.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-108', 'B', 'Descriptivo, narrativo, argumentativo, expositivo, dialogado e instructivo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-108', 'C', 'Expresa el destinatario o beneficiario de la acción.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-108', 'D', 'Proceso cognitivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-108', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una palabra o frase que se toma de otro idioma.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-109
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-109',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cómo se define al proceso que asocia un objeto, un acontecimiento, un ser o un signo que evoca, el cual es psíquico y construye el conocimiento?',
  'medio',
  725,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-109', 'A', 'Primitivas y derivadas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-109', 'B', 'Palabras compuestas y palabras simples.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-109', 'C', 'Proceso cognitivo', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Proceso cognitivo".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-109', 'D', 'Gramática sincrónica.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-109', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Proceso cognitivo".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-110
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-110',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Cuál es el fenómeno lingüístico que consiste en la omisión de la preposición al momento de conjugar palabras para componer una oración clara?',
  'medio',
  726,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-110', 'A', 'El dequeísmo.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El dequeísmo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-110', 'B', 'Sustantivas, adjetivas y adverbiales.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-110', 'C', 'Oración.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-110', 'D', 'El verbo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-110', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El dequeísmo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-111
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-111',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Para qué nos ayuda la acentuación?',
  'medio',
  727,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-111', 'A', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-111', 'B', 'Es la coherencia entre palabras acorde al género y número.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-111', 'C', 'Es el significado o definición comprensiva de un término no directo pero asociado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-111', 'D', 'Para diferenciar el significado y dar entonación en cada palabra.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Para diferenciar el significado y dar entonación en cada palabra.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-111', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Para diferenciar el significado y dar entonación en cada palabra.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-112
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-112',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué son los diminutivos?',
  'medio',
  728,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-112', 'A', 'Género literario constituido por las obras que se caracterizan por expresar sentimientos y emociones profundas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-112', 'B', 'Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo pequeño.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo pequeño.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-112', 'C', 'Es un dicho popular y anónimo de carácter sentencioso (enseñanza moral).', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-112', 'D', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-112', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo pequeño.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-113
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-113',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfología y Formación de Palabras' LIMIT 1),
  '¿Qué indican los sufijos aumentativos?',
  'medio',
  729,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-113', 'A', 'Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo más grande.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo más grande.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-113', 'B', 'Son clases de morfemas que permiten crear nuevas palabras o modificar a las mismas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-113', 'C', 'Relato o composición literaria en prosa que proporciona una enseñanza o consejo moral.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-113', 'D', 'Porque el lexema no sufre ninguna modificación', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-113', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo más grande.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-114
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-114',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfología y Formación de Palabras' LIMIT 1),
  '¿Cómo se llaman los sufijos que indican desprecio?',
  'medio',
  730,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-114', 'A', 'Despectivos', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Despectivos".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-114', 'B', 'Es la composición.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-114', 'C', 'La Morfología.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-114', 'D', 'Morfema flexivo-Desinencias', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-114', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Despectivos".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-115
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-115',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cómo se llaman a las palabras que son formadas por la unión de palabras compuestas y derivadas a la vez?',
  'medio',
  731,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-115', 'A', 'Homógrafas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-115', 'B', 'La jerga', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-115', 'C', 'Parasintéticas', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Parasintéticas".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-115', 'D', 'Lectura', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-115', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Parasintéticas".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-116
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-116',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuáles son las vocales débiles?',
  'medio',
  732,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-116', 'A', 'Nueve', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-116', 'B', 'I, u', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "I, u".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-116', 'C', 'La fonética articulatoria', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-116', 'D', 'Del, al', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-116', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "I, u".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-117
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-117',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuáles son las vocales fuertes?',
  'medio',
  733,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-117', 'A', 'a, e, o', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "a, e, o".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-117', 'B', 'Por dos o más proposiciones.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-117', 'C', 'Proceso cognitivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-117', 'D', 'Significado claro y directo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-117', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "a, e, o".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-118
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-118',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se llama al fenómeno donde existe la unión de una vocal débil y una fuerte?',
  'medio',
  734,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-118', 'A', 'La coma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-118', 'B', 'Sobresdrújulas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-118', 'C', 'Diptongo Creciente', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Diptongo Creciente".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-118', 'D', 'Graves', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-118', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Diptongo Creciente".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-119
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-119',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cómo se llama el fenómeno en el cual existe la unión de dos vocales fuertes?',
  'medio',
  735,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-119', 'A', 'La coma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-119', 'B', 'Palabras agudas (u oxítonas).', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-119', 'C', 'Sílaba Tónica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-119', 'D', 'Hiato o Adiptongo', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Hiato o Adiptongo".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-119', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Hiato o Adiptongo".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-120
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-120',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfología y Formación de Palabras' LIMIT 1),
  '¿Cómo se llama al proceso que consiste en la creación de palabras a partir de la unión de dos vocablos?',
  'medio',
  736,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-120', 'A', 'Composición.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Composición.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-120', 'B', 'Flexiones', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-120', 'C', 'Es la composición.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-120', 'D', 'Morfema flexivo-Desinencias', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-120', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Composición.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-121
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-121',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Por quién el signo lingüístico fue introducido?',
  'medio',
  737,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-121', 'A', 'El verbo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-121', 'B', 'Por Ferdinand Saussure', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Por Ferdinand Saussure".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-121', 'C', 'Concluye un texto.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-121', 'D', 'Ruido fisiológico', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-121', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Por Ferdinand Saussure".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-122
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-122',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es el signo?',
  'medio',
  738,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-122', 'A', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-122', 'B', 'De llaves, de rayas, de números y de letras, diagramas, barras y desarrollo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-122', 'C', 'Abreviatura formada por las letras iniciales de una frase o de una expresión que son normalmente nombres de instituciones, empresas, etc.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-122', 'D', 'Género literario constituido por las obras que se caracterizan por expresar sentimientos y emociones profundas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-122', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-123
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-123',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cómo se llama a la categoría gramatical que expresa circunstancias de diversos tipos?',
  'medio',
  739,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-123', 'A', 'Adverbios', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Adverbios".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-123', 'B', 'Conjunción', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-123', 'C', 'Sustantivo colectivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-123', 'D', 'Los verbos transitivos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-123', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Adverbios".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-124
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-124',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Qué tipos de adverbios existen?',
  'medio',
  740,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-124', 'A', 'Tiempo, persona, modo, aspecto, voz y número.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-124', 'B', 'Son: Coordinantes y subordinantes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-124', 'C', 'Lugar, tiempo, modo, causa, cantidad, interrogativos, afirmativos, negación, duda.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Lugar, tiempo, modo, causa, cantidad, interrogativos, afirmativos, negación, duda.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-124', 'D', 'Es la sustitución de los pronombres personales “lo” y “la” (que representa al objeto directo) por “le”', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-124', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Lugar, tiempo, modo, causa, cantidad, interrogativos, afirmativos, negación, duda.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-125
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-125',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Semántica y Vicios de Dicción' LIMIT 1),
  '¿Qué son los antónimos?',
  'medio',
  741,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-125', 'A', 'Es cuando una palabra tiene varios significados.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-125', 'B', 'Palabras con significado y escritura diferente pero con un sonido igual.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-125', 'C', 'Palabras con significado parecido o igual con una escritura diferente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-125', 'D', 'Palabras con significado contrario, opuesto y diferente escritura.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras con significado contrario, opuesto y diferente escritura.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-125', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras con significado contrario, opuesto y diferente escritura.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-126
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-126',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Semántica y Vicios de Dicción' LIMIT 1),
  '¿Qué son los sinónimos?',
  'medio',
  742,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-126', 'A', 'Palabras con significado diferente y escritura casi parecida.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-126', 'B', 'Palabras con significado parecido o igual con una escritura diferente.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras con significado parecido o igual con una escritura diferente.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-126', 'C', 'Fonética, fonología, morfología, sintaxis y semántica.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-126', 'D', 'Aquella que depende sintácticamente y semántica de una proposición principal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-126', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras con significado parecido o igual con una escritura diferente.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-127
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-127',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Semántica y Vicios de Dicción' LIMIT 1),
  '¿Qué son los parónimos?',
  'medio',
  743,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-127', 'A', 'Aquella que depende sintácticamente y semántica de una proposición principal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-127', 'B', 'Palabras con significado y escritura diferente pero con un sonido igual.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-127', 'C', 'Palabras con significado contrario, opuesto y diferente escritura.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-127', 'D', 'Palabras con significado diferente y escritura casi parecida.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras con significado diferente y escritura casi parecida.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-127', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras con significado diferente y escritura casi parecida.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-128
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-128',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Semántica y Vicios de Dicción' LIMIT 1),
  '¿Qué son los homógrafos?',
  'medio',
  744,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-128', 'A', 'Palabras con significado diferente y escritura igual.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras con significado diferente y escritura igual.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-128', 'B', 'Es cuando una palabra tiene varios significados.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-128', 'C', 'Aquella que depende sintácticamente y semántica de una proposición principal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-128', 'D', 'Palabras con significado contrario, opuesto y diferente escritura.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-128', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras con significado diferente y escritura igual.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-129
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-129',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Semántica y Vicios de Dicción' LIMIT 1),
  '¿Qué son los homófonos?',
  'medio',
  745,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-129', 'A', 'Palabras con significado y escritura diferente pero con un sonido igual.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras con significado y escritura diferente pero con un sonido igual.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-129', 'B', 'Palabras con significado contrario, opuesto y diferente escritura.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-129', 'C', 'Palabras con significado parecido o igual con una escritura diferente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-129', 'D', 'Aquella que depende sintácticamente y semántica de una proposición principal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-129', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras con significado y escritura diferente pero con un sonido igual.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-130
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-130',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Qué es la sílaba?',
  'medio',
  746,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-130', 'A', 'Es una vocal o grupo de letras que se pronuncian en un golpe de voz.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una vocal o grupo de letras que se pronuncian en un golpe de voz.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-130', 'B', 'Monosílaba, bisílaba, trisílaba y polisílaba.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-130', 'C', 'Palabras agudas (u oxítonas).', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-130', 'D', 'Mala ubicación de los signos de puntuación', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-130', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una vocal o grupo de letras que se pronuncian en un golpe de voz.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-131
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-131',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Cuántas clases de oraciones existen?',
  'medio',
  747,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-131', 'A', 'Es la sustitución de los pronombres personales “lo” y “la” (que representa al objeto directo) por “le”', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-131', 'B', 'La palabra que remplaza, sustituye o va en lugar de un sustantivo anteriormente mencionado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-131', 'C', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-131', 'D', 'Existen distintos tipos de oraciones: a) Según la actitud del hablante: Declarativas, admirativas, interrogativas, dubitativas, imperativas y desiderativas. b) Por su predicado: simples y compuestas c) Por la presencia o no de verbo: unimembre y bimembre d) Según la forma del sujeto: Impersonal, personal, activa y pasiva. e) Según el tipo de verbo: transitiva, intransitiva, reflexiva, reciproca, copulativa y predicativa.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Existen distintos tipos de oraciones: a) Según la actitud del hablante: Declarativas, admirativas, interrogativas, dubitativas, imperativas y desiderativas. b) Por su predicado: simples y compuestas c) Por la presencia o no de verbo: unimembre y bimembre d) Según la forma del sujeto: Impersonal, personal, activa y pasiva. e) Según el tipo de verbo: transitiva, intransitiva, reflexiva, reciproca, copulativa y predicativa.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-131', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Existen distintos tipos de oraciones: a) Según la actitud del hablante: Declarativas, admirativas, interrogativas, dubitativas, imperativas y desiderativas. b) Por su predicado: simples y compuestas c) Por la presencia o no de verbo: unimembre y bimembre d) Según la forma del sujeto: Impersonal, personal, activa y pasiva. e) Según el tipo de verbo: transitiva, intransitiva, reflexiva, reciproca, copulativa y predicativa.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-132
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-132',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿A qué se refiere el campo semántico?',
  'medio',
  748,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-132', 'A', 'Término general que engloba a otro término más específico.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-132', 'B', 'Es lo que se quiere transmitir, la información.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-132', 'C', 'El estudio del significado de las palabras.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El estudio del significado de las palabras.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-132', 'D', 'La fonética articulatoria', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-132', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El estudio del significado de las palabras.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-133
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-133',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es el texto?',
  'medio',
  749,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-133', 'A', 'Es divertir y enseñar.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-133', 'B', 'Conjunto de enunciados que componen un documento escrito.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Conjunto de enunciados que componen un documento escrito.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-133', 'C', 'Palabras de significado particular que son parte de otra palabra de significado general.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-133', 'D', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-133', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Conjunto de enunciados que componen un documento escrito.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-134
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-134',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cuántas y cuáles son las clases de sustantivos?',
  'medio',
  750,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-134', 'A', 'Existen 12 clases de sustantivo: primitivas, derivadas, simples, compuestas, común, propias, concreto, abstracto, contable, incontable, individual y colectivas.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Existen 12 clases de sustantivo: primitivas, derivadas, simples, compuestas, común, propias, concreto, abstracto, contable, incontable, individual y colectivas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-134', 'B', 'Indican proximidad o lejanía respecto a las personas que hablan y escuchan.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-134', 'C', 'Es la clase de verbo cuyo significado denota una acción.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-134', 'D', 'Lugar, tiempo, modo, causa, cantidad, interrogativos, afirmativos, negación, duda.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-134', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Existen 12 clases de sustantivo: primitivas, derivadas, simples, compuestas, común, propias, concreto, abstracto, contable, incontable, individual y colectivas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;
