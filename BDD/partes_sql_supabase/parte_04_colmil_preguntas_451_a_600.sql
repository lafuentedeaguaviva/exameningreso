-- ============================================================================
-- PARTE 4 de 7: Preguntas COLMIL (150 reactivos: 451 al 600)
-- ============================================================================

-- Pregunta: COLMIL-GEO-388
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-388',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿En qué cuenca se encuentra y cuál es la longitud de rio Pilcomayo?',
  'medio',
  451,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-388', 'A', 'Río Guaporé o Iténez', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-388', 'B', 'En la cuenca La Plata Con 700 km', true, 'Respuesta oficial del Solucionario COLMIL: "En la cuenca La Plata Con 700 km".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-388', 'C', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-388', 'D', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-388', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca La Plata Con 700 km".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-389
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-389',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿En qué cuenca se encuentra y cuál es la longitud de rio Pirai?',
  'medio',
  452,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-389', 'A', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-389', 'B', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-389', 'C', 'Nevado Illimani', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-389', 'D', 'En la cuenca amazónica con 280 km', true, 'Respuesta oficial del Solucionario COLMIL: "En la cuenca amazónica con 280 km".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-389', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca amazónica con 280 km".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-390
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-390',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿En qué cuenca se encuentra y cuál es la longitud de rio Yacuma?',
  'medio',
  453,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-390', 'A', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-390', 'B', 'En la cuenca amazónica con 260 km', true, 'Respuesta oficial del Solucionario COLMIL: "En la cuenca amazónica con 260 km".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-390', 'C', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-390', 'D', 'Cuenca del Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-390', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca amazónica con 260 km".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-391
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-391',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿En qué cuenca se encuentra y cuál es la longitud de rio Yata?',
  'medio',
  454,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-391', 'A', 'En la cuenca amazónica con 480 km', true, 'Respuesta oficial del Solucionario COLMIL: "En la cuenca amazónica con 480 km".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-391', 'B', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-391', 'C', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-391', 'D', '1.098.581 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-391', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca amazónica con 480 km".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-392
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-392',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde se encuentra el rio Lauca?',
  'medio',
  455,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-392', 'A', 'Nevado Sajama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-392', 'B', 'Nevado Illimani', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-392', 'C', 'Salar de Uyuni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-392', 'D', 'Se encuentra en Potosí y pasa a Chile.', true, 'Respuesta oficial del Solucionario COLMIL: "Se encuentra en Potosí y pasa a Chile.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-392', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentra en Potosí y pasa a Chile.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-393
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-393',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué países abarca el imperio incaico?',
  'medio',
  456,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-393', 'A', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-393', 'B', 'Zona Subandina o Valles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-393', 'C', 'Abarca Perú, Bolivia, al norte de Chile, Parte de Ecuador y parte de Argentina. R.Tiene un clima Tropical, clima templado, clima estepario, clima nevado.', true, 'Respuesta oficial del Solucionario COLMIL: "Abarca Perú, Bolivia, al norte de Chile, Parte de Ecuador y parte de Argentina. R.Tiene un clima Tropical, clima templado, clima estepario, clima nevado.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-393', 'D', '3.423 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-393', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Abarca Perú, Bolivia, al norte de Chile, Parte de Ecuador y parte de Argentina. R.Tiene un clima Tropical, clima templado, clima estepario, clima nevado.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-394
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-394',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿E l 29 de enero de 1826 se clarifico la división política de Bolivia gracias a que presidente?',
  'medio',
  457,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-394', 'A', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-394', 'B', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-394', 'C', 'José Antonio de Sucre y Alcala. R.Abarca La Paz, Oruro y Potosí, se subdivide en altiplano del sur.', true, 'Respuesta oficial del Solucionario COLMIL: "José Antonio de Sucre y Alcala. R.Abarca La Paz, Oruro y Potosí, se subdivide en altiplano del sur.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-394', 'D', 'Serranía de San Simón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-394', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "José Antonio de Sucre y Alcala. R.Abarca La Paz, Oruro y Potosí, se subdivide en altiplano del sur.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-395
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-395',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde nace el rio AMARU MAYU y como es conocido en Bolivia?',
  'medio',
  458,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-395', 'A', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-395', 'B', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-395', 'C', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-395', 'D', 'Madre de Dios nace en la cordillera de Villcanota.', true, 'Respuesta oficial del Solucionario COLMIL: "Madre de Dios nace en la cordillera de Villcanota.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-395', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Madre de Dios nace en la cordillera de Villcanota.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-396
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-396',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde se encuentran las ruinas de Samaipata?',
  'medio',
  459,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-396', 'A', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-396', 'B', 'Río Mamoré', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-396', 'C', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-396', 'D', 'Las ruinas de Samaipata se encuentra en Santa Cruz.', true, 'Respuesta oficial del Solucionario COLMIL: "Las ruinas de Samaipata se encuentra en Santa Cruz.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-396', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Las ruinas de Samaipata se encuentra en Santa Cruz.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-397
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-397',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué departamentos abarca la amazonia boliviana?',
  'medio',
  460,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-397', 'A', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-397', 'B', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-397', 'C', 'Zona de los Llanos u Oriente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-397', 'D', 'Abarca Santa Cruz, Beni y Pando.', true, 'Respuesta oficial del Solucionario COLMIL: "Abarca Santa Cruz, Beni y Pando.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-397', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Abarca Santa Cruz, Beni y Pando.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-398
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-398',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Que se llama el punto tripartito de Bolivia, Perú y Brasil?',
  'medio',
  461,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-398', 'A', 'Salar de Uyuni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-398', 'B', 'Se llama BOLPEBRA, es un límite entre Bolivia, Perú y Brasil.', true, 'Respuesta oficial del Solucionario COLMIL: "Se llama BOLPEBRA, es un límite entre Bolivia, Perú y Brasil.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-398', 'C', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-398', 'D', '3.423 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-398', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se llama BOLPEBRA, es un límite entre Bolivia, Perú y Brasil.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-399
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-399',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cómo se llama la reserva más grande d hierro de Bolivia y en qué provincia y departamento se encuentra?',
  'medio',
  462,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-399', 'A', 'Río Bermejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-399', 'B', 'Se llama MUTUN (Santa Cruz, Beni sur)', true, 'Respuesta oficial del Solucionario COLMIL: "Se llama MUTUN (Santa Cruz, Beni sur)".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-399', 'C', 'Serranía de San Simón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-399', 'D', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-399', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se llama MUTUN (Santa Cruz, Beni sur)".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-400
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-400',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Indique la principal elevación del departamento de La Paz y altura?',
  'medio',
  463,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-400', 'A', '850 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-400', 'B', 'El Illimani con 6.421 mts.', true, 'Respuesta oficial del Solucionario COLMIL: "El Illimani con 6.421 mts.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-400', 'C', 'Nevado Huayna Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-400', 'D', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-400', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Illimani con 6.421 mts.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-401
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-401',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿En cuántas regiones se divide el Estado Plurinacional de Bolivia y cuáles son?',
  'medio',
  464,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-401', 'A', 'Nevado Huayna Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-401', 'B', 'Se divide en región Andina, Subandina y Llanos.', true, 'Respuesta oficial del Solucionario COLMIL: "Se divide en región Andina, Subandina y Llanos.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-401', 'C', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-401', 'D', 'Río Beni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-401', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se divide en región Andina, Subandina y Llanos.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-402
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-402',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es la extensión de la Región Andina y por qué lugares está comprendida?',
  'medio',
  465,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-402', 'A', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-402', 'B', 'Tiene una extensión de 37.000 km2 y comprende La Paz, Oruro y Potosí.', true, 'Respuesta oficial del Solucionario COLMIL: "Tiene una extensión de 37.000 km2 y comprende La Paz, Oruro y Potosí.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-402', 'C', 'Serranía de San Simón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-402', 'D', '3.423 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-402', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tiene una extensión de 37.000 km2 y comprende La Paz, Oruro y Potosí.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-403
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-403',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es la extensión de la Región Sub-Andina y por qué lugares está comprendida?',
  'medio',
  466,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-403', 'A', 'Zona de los Llanos u Oriente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-403', 'B', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-403', 'C', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-403', 'D', 'Tiene una extensión de 2.500 mts sobre el nivel del mar y tiene un 17% del territorio comprende los Valles y los Yungas.', true, 'Respuesta oficial del Solucionario COLMIL: "Tiene una extensión de 2.500 mts sobre el nivel del mar y tiene un 17% del territorio comprende los Valles y los Yungas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-403', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tiene una extensión de 2.500 mts sobre el nivel del mar y tiene un 17% del territorio comprende los Valles y los Yungas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-404
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-404',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es la extensión de la Región de los Llanos y por qué lugares está comprendida?',
  'medio',
  467,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-404', 'A', '59% del territorio la más grande región amazónica plántense y el chaco.', true, 'Respuesta oficial del Solucionario COLMIL: "59% del territorio la más grande región amazónica plántense y el chaco.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-404', 'B', 'Cordillera Occidental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-404', 'C', 'Cuenca del Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-404', 'D', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-404', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "59% del territorio la más grande región amazónica plántense y el chaco.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-405
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-405',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es el porcentaje en territorio de la Región de la Amazonia y por qué lugares está comprendida?',
  'medio',
  468,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-405', 'A', 'Nevado Illimani', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-405', 'B', 'Nevado Sajama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-405', 'C', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-405', 'D', '30% del territorio con 824.000 km2 y comprende los departamentos de Santa Cruz, Beni, Pando y parte de Cochabamba.', true, 'Respuesta oficial del Solucionario COLMIL: "30% del territorio con 824.000 km2 y comprende los departamentos de Santa Cruz, Beni, Pando y parte de Cochabamba.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-405', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "30% del territorio con 824.000 km2 y comprende los departamentos de Santa Cruz, Beni, Pando y parte de Cochabamba.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-406
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-406',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Indique cuál es el área total de agua del Estado Plurinacional de Bolivia?',
  'medio',
  469,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-406', 'A', '850 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-406', 'B', '1098.581 km2, departamentos de Beni, Pando, Santa Cruz, La Paz, Cochabamba.', true, 'Respuesta oficial del Solucionario COLMIL: "1098.581 km2, departamentos de Beni, Pando, Santa Cruz, La Paz, Cochabamba.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-406', 'C', '1.265.188 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-406', 'D', 'Zona Subandina o Valles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-406', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "1098.581 km2, departamentos de Beni, Pando, Santa Cruz, La Paz, Cochabamba.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-407
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-407',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué institución del Estado está encargada la elaboración de la cartografía Nacional?',
  'medio',
  470,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-407', 'A', '1.098.581 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-407', 'B', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-407', 'C', 'Instituto Geográfico Militar.', true, 'Respuesta oficial del Solucionario COLMIL: "Instituto Geográfico Militar.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-407', 'D', 'Serranía de San Simón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-407', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Instituto Geográfico Militar.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-408
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-408',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué lugar habitan los Yuracares?',
  'medio',
  471,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-408', 'A', 'Habitan en el departamento de Cochabamba y Beni.', true, 'Respuesta oficial del Solucionario COLMIL: "Habitan en el departamento de Cochabamba y Beni.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-408', 'B', 'Nevado Huayna Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-408', 'C', '850 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-408', 'D', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-408', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Habitan en el departamento de Cochabamba y Beni.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-409
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-409',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué lugar habitan los Wenahayek?',
  'medio',
  472,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-409', 'A', 'Habitan en el departamento de Tarija.', true, 'Respuesta oficial del Solucionario COLMIL: "Habitan en el departamento de Tarija.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-409', 'B', '1.098.581 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-409', 'C', 'Río Bermejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-409', 'D', 'Salar de Uyuni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-409', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Habitan en el departamento de Tarija.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-410
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-410',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es el rio más grande del departamento beniano?',
  'medio',
  473,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-410', 'A', 'Nevado Illimani', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-410', 'B', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-410', 'C', '1.265.188 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-410', 'D', 'El rio más grande del departamento de Beni, es el Rio Beni.', true, 'Respuesta oficial del Solucionario COLMIL: "El rio más grande del departamento de Beni, es el Rio Beni.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-410', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El rio más grande del departamento de Beni, es el Rio Beni.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-411
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-411',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es la denominada ciudad fluvial, por donde pasan los ríos Beni y Madre de Dios?',
  'medio',
  474,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-411', 'A', 'Cerro Rico de Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-411', 'B', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-411', 'C', 'El departamento de Trinidad.', true, 'Respuesta oficial del Solucionario COLMIL: "El departamento de Trinidad.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-411', 'D', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-411', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El departamento de Trinidad.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-412
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-412',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué lugar habitan los moxos?',
  'medio',
  475,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-412', 'A', 'Habitan en el departamento de Beni.', true, 'Respuesta oficial del Solucionario COLMIL: "Habitan en el departamento de Beni.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-412', 'B', 'Río Mamoré', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-412', 'C', 'Nevado Illimani', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-412', 'D', 'Zona de los Llanos u Oriente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-412', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Habitan en el departamento de Beni.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-413
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-413',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué lugar habitan los chiquitanos?',
  'medio',
  476,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-413', 'A', 'Habitan en el departamento de Santa Cruz.', true, 'Respuesta oficial del Solucionario COLMIL: "Habitan en el departamento de Santa Cruz.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-413', 'B', '1.265.188 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-413', 'C', 'Cordillera Occidental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-413', 'D', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-413', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Habitan en el departamento de Santa Cruz.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-414
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-414',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿A qué se llamaban las reducciones?',
  'medio',
  477,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-414', 'A', 'El termino reducción quiere decir cortar ter reno.', true, 'Respuesta oficial del Solucionario COLMIL: "El termino reducción quiere decir cortar ter reno.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-414', 'B', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-414', 'C', 'Cuenca del Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-414', 'D', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-414', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El termino reducción quiere decir cortar ter reno.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-415
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-415',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué son los Yungas?',
  'medio',
  478,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-415', 'A', 'Cuenca del Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-415', 'B', '850 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-415', 'C', 'Los yungas es una zona Tropical que se encuentra en la ciudad de La Paz. R.Las zonas agrícolas son: - Zona de los Valles - Zona de los Llanos - Zona Altiplánica. R.Las zonas ganaderas de Bolivia está en los departamentos de Beni, Santa Cruz y Pando.', true, 'Respuesta oficial del Solucionario COLMIL: "Los yungas es una zona Tropical que se encuentra en la ciudad de La Paz. R.Las zonas agrícolas son: - Zona de los Valles - Zona de los Llanos - Zona Altiplánica. R.Las zonas ganaderas de Bolivia está en los departamentos de Beni, Santa Cruz y Pando.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-415', 'D', 'Salar de Uyuni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-415', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los yungas es una zona Tropical que se encuentra en la ciudad de La Paz. R.Las zonas agrícolas son: - Zona de los Valles - Zona de los Llanos - Zona Altiplánica. R.Las zonas ganaderas de Bolivia está en los departamentos de Beni, Santa Cruz y Pando.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-416
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-416',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué significa Acuifero?',
  'medio',
  479,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-416', 'A', 'Río Guaporé o Iténez', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-416', 'B', 'Los Acuíferos son bolsones de agua que se encuentran bajo la superficie de l a tierra.', true, 'Respuesta oficial del Solucionario COLMIL: "Los Acuíferos son bolsones de agua que se encuentran bajo la superficie de l a tierra.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-416', 'C', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-416', 'D', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-416', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los Acuíferos son bolsones de agua que se encuentran bajo la superficie de l a tierra.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-417
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-417',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde se encuentra el acuífero Guarani?',
  'medio',
  480,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-417', 'A', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-417', 'B', 'El acuífero guaraní se encuentra en las regiones de Tarija, Chuquisaca y Santa Cruz.', true, 'Respuesta oficial del Solucionario COLMIL: "El acuífero guaraní se encuentra en las regiones de Tarija, Chuquisaca y Santa Cruz.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-417', 'C', 'Río Mamoré', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-417', 'D', 'Río Beni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-417', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El acuífero guaraní se encuentra en las regiones de Tarija, Chuquisaca y Santa Cruz.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-418
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-418',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde se encuentra Misicuni?',
  'medio',
  481,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-418', 'A', 'El misicuni se encuentra en el departamento de Cochabamba.', true, 'Respuesta oficial del Solucionario COLMIL: "El misicuni se encuentra en el departamento de Cochabamba.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-418', 'B', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-418', 'C', '2.363.769 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-418', 'D', '1.098.581 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-418', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El misicuni se encuentra en el departamento de Cochabamba.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-419
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-419',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuáles son las provinci as del departamento de Tarija?',
  'medio',
  482,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-419', 'A', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-419', 'B', 'El departamento de Tarija cuenta con 6 provincias.', true, 'Respuesta oficial del Solucionario COLMIL: "El departamento de Tarija cuenta con 6 provincias.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-419', 'C', 'Cerro Rico de Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-419', 'D', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-419', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El departamento de Tarija cuenta con 6 provincias.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-420
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-420',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué ríos pasan por Tarija y se dirigen a la Hoya del Plata?',
  'medio',
  483,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-420', 'A', '850 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-420', 'B', 'Nevado Huayna Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-420', 'C', 'Río Beni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-420', 'D', 'El Rio Pilcomayo, Rio Bermejo y el Rio Guadalquivir.', true, 'Respuesta oficial del Solucionario COLMIL: "El Rio Pilcomayo, Rio Bermejo y el Rio Guadalquivir.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-420', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Rio Pilcomayo, Rio Bermejo y el Rio Guadalquivir.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-421
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-421',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿En qué departamento existen temperaturas extremas en Bolivia?',
  'medio',
  484,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-421', 'A', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-421', 'B', '850 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-421', 'C', 'En los departamentos de Potosí y Pando.', true, 'Respuesta oficial del Solucionario COLMIL: "En los departamentos de Potosí y Pando.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-421', 'D', 'Nevado Huayna Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-421', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En los departamentos de Potosí y Pando.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-422
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-422',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es el departamento que tiene en menor número de provincias?',
  'medio',
  485,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-422', 'A', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-422', 'B', '1.265.188 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-422', 'C', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-422', 'D', 'El departamento de Pando.', true, 'Respuesta oficial del Solucionario COLMIL: "El departamento de Pando.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-422', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El departamento de Pando.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-423
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-423',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuáles son los ríos principales de la cuenca del Plata?',
  'medio',
  486,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-423', 'A', 'Nevado Sajama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-423', 'B', 'Cordillera Occidental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-423', 'C', 'El pantanal boliviano se encuen tra en el departamento de Beni.', true, 'Respuesta oficial del Solucionario COLMIL: "El pantanal boliviano se encuen tra en el departamento de Beni.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-423', 'D', 'Río Guaporé o Iténez', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-423', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El pantanal boliviano se encuen tra en el departamento de Beni.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-424
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-424',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿En qué región se encuentra El Bala?',
  'medio',
  487,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-424', 'A', 'Nevado Sajama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-424', 'B', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-424', 'C', 'Zona Subandina o Valles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-424', 'D', 'Se encuentra en la ciudad de La Paz.', true, 'Respuesta oficial del Solucionario COLMIL: "Se encuentra en la ciudad de La Paz.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-424', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentra en la ciudad de La Paz.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-425
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-425',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué minerales son explotados en el departamento de Potosí?',
  'medio',
  488,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-425', 'A', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-425', 'B', 'Minerales como: La Plata, el Estaño, el Wólfram.', true, 'Respuesta oficial del Solucionario COLMIL: "Minerales como: La Plata, el Estaño, el Wólfram.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-425', 'C', '3.423 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-425', 'D', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-425', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Minerales como: La Plata, el Estaño, el Wólfram.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-426
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-426',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿En qué departamento quedan las po blaciones de Cotagaita, Betanzos y Colquechaca?',
  'medio',
  489,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-426', 'A', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-426', 'B', 'En el departamento de Potosí.', true, 'Respuesta oficial del Solucionario COLMIL: "En el departamento de Potosí.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-426', 'C', 'Río Mamoré', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-426', 'D', 'Cerro Rico de Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-426', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En el departamento de Potosí.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-427
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-427',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué otro nombre tiene el cerro de Potosí?',
  'medio',
  490,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-427', 'A', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-427', 'B', 'Es conocido también como Sumaj Orko.', true, 'Respuesta oficial del Solucionario COLMIL: "Es conocido también como Sumaj Orko.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-427', 'C', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-427', 'D', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-427', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es conocido también como Sumaj Orko.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-428
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-428',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde se encuentra la Mina Portugalete?',
  'medio',
  491,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-428', 'A', 'Nevado Sajama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-428', 'B', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-428', 'C', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-428', 'D', 'Se encuentra en Atocha - Potosí.', true, 'Respuesta oficial del Solucionario COLMIL: "Se encuentra en Atocha - Potosí.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-428', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentra en Atocha - Potosí.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-429
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-429',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde se encuen tra la Laguna de Gaiba?',
  'medio',
  492,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-429', 'A', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-429', 'B', 'Salar de Uyuni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-429', 'C', 'Se encuentra en el departamento de Santa Cruz.', true, 'Respuesta oficial del Solucionario COLMIL: "Se encuentra en el departamento de Santa Cruz.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-429', 'D', 'Cuenca del Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-429', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentra en el departamento de Santa Cruz.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-430
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-430',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde está situada la laguna de Tarapacaya?',
  'medio',
  493,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-430', 'A', '3.423 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-430', 'B', 'Río Bermejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-430', 'C', 'Se encuentra en el departamento de Potosí.', true, 'Respuesta oficial del Solucionario COLMIL: "Se encuentra en el departamento de Potosí.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-430', 'D', 'Cerro Rico de Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-430', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentra en el departamento de Potosí.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-431
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-431',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Quiénes fueron los primitivos habitantes de estas tierras mineras de Oruro en las márgenes del rio Desaguadero y el Lago Poopo?',
  'medio',
  494,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-431', 'A', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-431', 'B', 'Nevado Huayna Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-431', 'C', 'Los primeros habitantes fueron los Viscachanis.', true, 'Respuesta oficial del Solucionario COLMIL: "Los primeros habitantes fueron los Viscachanis.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-431', 'D', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-431', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los primeros habitantes fueron los Viscachanis.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-432
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-432',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde queda el rio Tagarete?',
  'medio',
  495,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-432', 'A', 'Cerro Rico de Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-432', 'B', '1.098.581 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-432', 'C', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-432', 'D', 'Que da en el departamento de Oruro.', true, 'Respuesta oficial del Solucionario COLMIL: "Que da en el departamento de Oruro.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-432', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Que da en el departamento de Oruro.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-433
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-433',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué lago está situado cerca de la ciudad de Cochabamba?',
  'medio',
  496,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-433', 'A', 'Cordillera Oriental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-433', 'B', 'El lago de La Angostura.', true, 'Respuesta oficial del Solucionario COLMIL: "El lago de La Angostura.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-433', 'C', 'Río Bermejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-433', 'D', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-433', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El lago de La Angostura.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-434
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-434',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es depar tamento que tiene más provincias?',
  'medio',
  497,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-434', 'A', 'Es el departamento de La Paz. R.El Rio Paraguay, el Rio Pilcomayo, el Rio Bermejo y el Rio Guadalquivir', true, 'Respuesta oficial del Solucionario COLMIL: "Es el departamento de La Paz. R.El Rio Paraguay, el Rio Pilcomayo, el Rio Bermejo y el Rio Guadalquivir".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-434', 'B', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-434', 'C', 'Salar de Uyuni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-434', 'D', 'Nevado Illimani', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-434', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es el departamento de La Paz. R.El Rio Paraguay, el Rio Pilcomayo, el Rio Bermejo y el Rio Guadalquivir".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-435
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-435',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuáles son los ríos principales de la cuenca del Amazonas?',
  'medio',
  498,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-435', 'A', 'Cuenca del Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-435', 'B', 'Los principales ríos son el Rio Madera, Rio Mamore y el Rio Madre de Dios.', true, 'Respuesta oficial del Solucionario COLMIL: "Los principales ríos son el Rio Madera, Rio Mamore y el Rio Madre de Dios.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-435', 'C', 'Río Guaporé o Iténez', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-435', 'D', '1.098.581 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-435', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los principales ríos son el Rio Madera, Rio Mamore y el Rio Madre de Dios.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-436
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-436',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuáles son los principales lagos que se encuentran en el altiplano Boliviano?',
  'medio',
  499,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-436', 'A', 'Los principales lagos son Titicaca, Lago Poopó y Lago Urus.', true, 'Respuesta oficial del Solucionario COLMIL: "Los principales lagos son Titicaca, Lago Poopó y Lago Urus.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-436', 'B', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-436', 'C', 'Salar de Uyuni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-436', 'D', '2.363.769 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-436', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los principales lagos son Titicaca, Lago Poopó y Lago Urus.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-437
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-437',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es la superficie del lago Titicaca en la parte boliviana?',
  'medio',
  500,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-437', 'A', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-437', 'B', 'Cordillera Occidental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-437', 'C', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-437', 'D', 'La superficie del lago Titicaca es de 8.372 km2.', true, 'Respuesta oficial del Solucionario COLMIL: "La superficie del lago Titicaca es de 8.372 km2.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-437', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La superficie del lago Titicaca es de 8.372 km2.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-438
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-438',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál era la extensión del Departamento del Litoral?',
  'medio',
  501,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-438', 'A', 'Nevado Huayna Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-438', 'B', 'Río Guaporé o Iténez', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-438', 'C', 'Río Bermejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-438', 'D', 'El litoral tenía una extensión de 120.000 km2.', true, 'Respuesta oficial del Solucionario COLMIL: "El litoral tenía una extensión de 120.000 km2.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-438', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El litoral tenía una extensión de 120.000 km2.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-439
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-439',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuantos Kms2 de territorio patrio se perdieron en la Guerra del Acre?',
  'medio',
  502,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-439', 'A', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-439', 'B', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-439', 'C', '2.363.769 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-439', 'D', 'Se perdieron 439.700 km2', true, 'Respuesta oficial del Solucionario COLMIL: "Se perdieron 439.700 km2".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-439', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se perdieron 439.700 km2".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-440
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-440',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué primitivos selváticos poblaban antiguamente las regiones benianas?',
  'medio',
  503,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-440', 'A', 'Habitaban los Cabineños - Moseteñez.', true, 'Respuesta oficial del Solucionario COLMIL: "Habitaban los Cabineños - Moseteñez.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-440', 'B', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-440', 'C', 'Zona Subandina o Valles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-440', 'D', 'Nevado Illimani', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-440', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Habitaban los Cabineños - Moseteñez.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-441
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-441',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué población indígena habita en las cercanías de la ciudad de Chuquisaca?',
  'medio',
  504,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-441', 'A', 'Cuenca del Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-441', 'B', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-441', 'C', 'Habitan los Tinkus.', true, 'Respuesta oficial del Solucionario COLMIL: "Habitan los Tinkus.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-441', 'D', 'Río Mamoré', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-441', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Habitan los Tinkus.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-442
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-442',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué superficie tiene el Departamento de Chuquisaca?',
  'medio',
  505,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-442', 'A', '1.265.188 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-442', 'B', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-442', 'C', 'Tiene una superficie de', true, 'Respuesta oficial del Solucionario COLMIL: "Tiene una superficie de".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-442', 'D', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-442', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tiene una superficie de".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-443
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-443',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿A qué ciudad se la denomina la ciudad de los cuatro nombres?',
  'medio',
  506,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-443', 'A', 'Zona de los Llanos u Oriente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-443', 'B', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-443', 'C', 'Río Mamoré', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-443', 'D', 'Se lo denomina al departamento de Chuquisaca.', true, 'Respuesta oficial del Solucionario COLMIL: "Se lo denomina al departamento de Chuquisaca.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-443', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se lo denomina al departamento de Chuquisaca.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-444
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-444',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuáles son los cerros custodios de la capital?',
  'medio',
  507,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-444', 'A', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-444', 'B', '3.423 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-444', 'C', 'El Cerro Churuquella, Cerro Chuquisaca, Cerro Oropeza y Cerro Sucre.', true, 'Respuesta oficial del Solucionario COLMIL: "El Cerro Churuquella, Cerro Chuquisaca, Cerro Oropeza y Cerro Sucre.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-444', 'D', 'Cuenca del Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-444', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Cerro Churuquella, Cerro Chuquisaca, Cerro Oropeza y Cerro Sucre.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-445
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-445',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué superficie tiene el departamento de Cochabamba?',
  'medio',
  508,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-445', 'A', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-445', 'B', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-445', 'C', 'Serranía de San Simón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-445', 'D', 'Cochabamba tiene una superficie de 55.631 km2.', true, 'Respuesta oficial del Solucionario COLMIL: "Cochabamba tiene una superficie de 55.631 km2.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-445', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Cochabamba tiene una superficie de 55.631 km2.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-446
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-446',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es la extensión de su superficie del Departamento de Santa Cruz?',
  'medio',
  509,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-446', 'A', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-446', 'B', '2.363.769 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-446', 'C', 'Santa Cruz tiene una superficie de 370.621 km2.', true, 'Respuesta oficial del Solucionario COLMIL: "Santa Cruz tiene una superficie de 370.621 km2.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-446', 'D', '1.265.188 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-446', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Santa Cruz tiene una superficie de 370.621 km2.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-447
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-447',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿En la provincia o´ Connor se encuentra un poblado conocido como el poblado de los 4 nombres cual es este poblado?',
  'medio',
  510,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-447', 'A', '1.265.188 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-447', 'B', 'El poblado de Villa de San Bernardo.', true, 'Respuesta oficial del Solucionario COLMIL: "El poblado de Villa de San Bernardo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-447', 'C', '2.363.769 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-447', 'D', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-447', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El poblado de Villa de San Bernardo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-448
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-448',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es la altitud nivel medio del mar de la ciudad de Tarija?',
  'medio',
  511,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-448', 'A', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-448', 'B', 'La altitud es 1.876 mts. Sobre el nivel del mar.', true, 'Respuesta oficial del Solucionario COLMIL: "La altitud es 1.876 mts. Sobre el nivel del mar.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-448', 'C', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-448', 'D', 'Zona Subandina o Valles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-448', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La altitud es 1.876 mts. Sobre el nivel del mar.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-449
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-449',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué afluentes recibe el Rio Madre de Dios?',
  'medio',
  512,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-449', 'A', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-449', 'B', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-449', 'C', 'Cerro Rico de Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-449', 'D', 'Rio Manu, Rio Inanbari.', true, 'Respuesta oficial del Solucionario COLMIL: "Rio Manu, Rio Inanbari.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-449', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Rio Manu, Rio Inanbari.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-450
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-450',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuántas provincias, municipios y cantones tiene el Departamento de La Paz?',
  'medio',
  513,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-450', 'A', 'Nevado Huayna Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-450', 'B', 'Zona Subandina o Valles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-450', 'C', 'El departamento de La Paz cuenta con 20 provincias.', true, 'Respuesta oficial del Solucionario COLMIL: "El departamento de La Paz cuenta con 20 provincias.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-450', 'D', '1.265.188 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-450', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El departamento de La Paz cuenta con 20 provincias.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-451
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-451',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Indique usted cual es la extensión total de territorio perdido?',
  'medio',
  514,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-451', 'A', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-451', 'B', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-451', 'C', 'Una extensión de', true, 'Respuesta oficial del Solucionario COLMIL: "Una extensión de".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-451', 'D', 'Nevado Illimani', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-451', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Una extensión de".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-452
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-452',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  'En el gobierno de Melgarejo ¿Cuántos kilómetros de territorio se entregaron al Brasil?',
  'medio',
  515,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-452', 'A', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-452', 'B', 'Se entregaron 50.730 km2.', true, 'Respuesta oficial del Solucionario COLMIL: "Se entregaron 50.730 km2.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-452', 'C', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-452', 'D', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-452', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se entregaron 50.730 km2.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-453
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-453',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es la montaña más alta del departamento de La Paz?',
  'medio',
  516,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-453', 'A', 'Nevado Sajama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-453', 'B', 'La montaña Illimani.', true, 'Respuesta oficial del Solucionario COLMIL: "La montaña Illimani.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-453', 'C', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-453', 'D', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-453', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La montaña Illimani.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-454
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-454',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿En qué fecha declaro la UNESCO, a la ciudad de Sucre patrimonio cultural de la humanidad?',
  'medio',
  517,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-454', 'A', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-454', 'B', 'La UNESCO declaro a Chuquisaca como patrimonio cultural de la humanidad el 13 de diciembre de', true, 'Respuesta oficial del Solucionario COLMIL: "La UNESCO declaro a Chuquisaca como patrimonio cultural de la humanidad el 13 de diciembre de".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-454', 'C', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-454', 'D', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-454', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La UNESCO declaro a Chuquisaca como patrimonio cultural de la humanidad el 13 de diciembre de".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Geografía Universal y Física', 'Geografía Universal y Física'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'GEO'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Geografía Universal y Física' AND area_id = academico_area_conocimiento.id);

-- Pregunta: COLMIL-GEO-455
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-455',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '146. ¿Sucre la capital de Bolivia se encuentra a que altura sobre el nivel del mar?',
  'medio',
  518,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-455', 'A', 'Sucre se encuentra a 2.790 mts sobre el nivel del mar.', true, 'Respuesta oficial del Solucionario COLMIL: "Sucre se encuentra a 2.790 mts sobre el nivel del mar.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-455', 'B', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-455', 'C', 'Zona de los Llanos u Oriente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-455', 'D', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-455', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Sucre se encuentra a 2.790 mts sobre el nivel del mar.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-456
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-456',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es la capital llamada “perla del Acre”?',
  'medio',
  519,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-456', 'A', 'Ese nombre recibe el departamento de Cobija.', true, 'Respuesta oficial del Solucionario COLMIL: "Ese nombre recibe el departamento de Cobija.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-456', 'B', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-456', 'C', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-456', 'D', '2.363.769 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-456', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Ese nombre recibe el departamento de Cobija.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-457
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-457',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Mencione los actuales límites de Bolivia con el Brasil?',
  'medio',
  520,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-457', 'A', 'Cordillera Oriental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-457', 'B', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-457', 'C', 'Cuenca del Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-457', 'D', 'Comienza en Bolpebra sigue por el Rio Acre, Rio Chipamanu, Rio Abuna, Rio Madera, Rio Beni y Rio Mamore.', true, 'Respuesta oficial del Solucionario COLMIL: "Comienza en Bolpebra sigue por el Rio Acre, Rio Chipamanu, Rio Abuna, Rio Madera, Rio Beni y Rio Mamore.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-457', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Comienza en Bolpebra sigue por el Rio Acre, Rio Chipamanu, Rio Abuna, Rio Madera, Rio Beni y Rio Mamore.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-458
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-458',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Mencione las principales poblaciones limítrofes de Bolivia y el Brasil?',
  'medio',
  521,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-458', 'A', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-458', 'B', 'Cobija, Fortin Nanaw, Villa Bella, San Matias, Puerto Gutierrez.', true, 'Respuesta oficial del Solucionario COLMIL: "Cobija, Fortin Nanaw, Villa Bella, San Matias, Puerto Gutierrez.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-458', 'C', 'Cordillera Oriental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-458', 'D', 'Nevado Sajama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-458', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Cobija, Fortin Nanaw, Villa Bella, San Matias, Puerto Gutierrez.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-459
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-459',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Identificar los hitos actuales entre Argentina y Bolivia de acuerdo al Tratado Eduardo Diez de Medina – Horacio Carrillo del 9 de Julio de 1925?',
  'medio',
  522,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-459', 'A', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-459', 'B', '1.265.188 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-459', 'C', '2.363.769 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-459', 'D', 'Cerro Zapaleri, Cerro Panizo, Cerro Malpaso, Cerro Bermejo.', true, 'Respuesta oficial del Solucionario COLMIL: "Cerro Zapaleri, Cerro Panizo, Cerro Malpaso, Cerro Bermejo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-459', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Cerro Zapaleri, Cerro Panizo, Cerro Malpaso, Cerro Bermejo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-460
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-460',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Explique cuando se estableció los límites actuales con el Paraguay?',
  'medio',
  523,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-460', 'A', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-460', 'B', '850 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-460', 'C', 'Puesto Esmeralda, Puesto la estrella, Cerro Ustariz, Hito Chovereca, hasta bahía negra.', true, 'Respuesta oficial del Solucionario COLMIL: "Puesto Esmeralda, Puesto la estrella, Cerro Ustariz, Hito Chovereca, hasta bahía negra.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-460', 'D', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-460', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Puesto Esmeralda, Puesto la estrella, Cerro Ustariz, Hito Chovereca, hasta bahía negra.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-461
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-461',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuáles son los hitos establecidos en los límites actuales con el Paraguay?',
  'medio',
  524,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-461', 'A', 'Puesto Esmeralda, Puesto la estrella, Cerro Ustariz, Hito Chovoreca, hasta bahía negra.', true, 'Respuesta oficial del Solucionario COLMIL: "Puesto Esmeralda, Puesto la estrella, Cerro Ustariz, Hito Chovoreca, hasta bahía negra.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-461', 'B', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-461', 'C', '1.098.581 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-461', 'D', 'Río Beni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-461', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Puesto Esmeralda, Puesto la estrella, Cerro Ustariz, Hito Chovoreca, hasta bahía negra.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-462
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-462',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es la importancia de los asentamientos humanos en las fronteras?',
  'medio',
  525,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-462', 'A', 'La importancia de los asentamientos humanos en las fronteras era Centrar Soberania.', true, 'Respuesta oficial del Solucionario COLMIL: "La importancia de los asentamientos humanos en las fronteras era Centrar Soberania.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-462', 'B', 'Cordillera Oriental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-462', 'C', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-462', 'D', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-462', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La importancia de los asentamientos humanos en las fronteras era Centrar Soberania.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-463
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-463',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Determine cuáles son las principales cuencas de Bolivia y cuales las sub-cuencas?',
  'medio',
  526,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-463', 'A', 'Cordillera Oriental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-463', 'B', 'Las principales cuencas son: Cuenca del Altiplano Cuenca de la Plata. Cuenca amazónica. Las principales Sub-Cuencas son: Amazonas.- Sub cuenca Rio Acre, Sub cuenca Rio Abuna, sub cuenca Rio Mamore, sub cuenca Rio Beni. De la Plata.- Sub Cuenca Rio Paraguay, Sub Cuenca Rio Bermejo, Sub Cuenca Rio Pilcomayo. Altiplano.- Sub Cuenca Lago Titicaca, Sub Cuenca Rio Desaguadero, Sub Cuenca Lago Poopo.', true, 'Respuesta oficial del Solucionario COLMIL: "Las principales cuencas son: Cuenca del Altiplano Cuenca de la Plata. Cuenca amazónica. Las principales Sub-Cuencas son: Amazonas.- Sub cuenca Rio Acre, Sub cuenca Rio Abuna, sub cuenca Rio Mamore, sub cuenca Rio Beni. De la Plata.- Sub Cuenca Rio Paraguay, Sub Cuenca Rio Bermejo, Sub Cuenca Rio Pilcomayo. Altiplano.- Sub Cuenca Lago Titicaca, Sub Cuenca Rio Desaguadero, Sub Cuenca Lago Poopo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-463', 'C', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-463', 'D', 'Zona Subandina o Valles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-463', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Las principales cuencas son: Cuenca del Altiplano Cuenca de la Plata. Cuenca amazónica. Las principales Sub-Cuencas son: Amazonas.- Sub cuenca Rio Acre, Sub cuenca Rio Abuna, sub cuenca Rio Mamore, sub cuenca Rio Beni. De la Plata.- Sub Cuenca Rio Paraguay, Sub Cuenca Rio Bermejo, Sub Cuenca Rio Pilcomayo. Altiplano.- Sub Cuenca Lago Titicaca, Sub Cuenca Rio Desaguadero, Sub Cuenca Lago Poopo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-464
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-464',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿En cuántos Departamentos, Provincias, Municipios y Cantones de divide Bolivia?',
  'medio',
  527,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-464', 'A', 'Cerro Rico de Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-464', 'B', 'Cordillera Oriental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-464', 'C', 'Bolivia se divide en 9 departamentos, 112 provincias y 339 municipios.', true, 'Respuesta oficial del Solucionario COLMIL: "Bolivia se divide en 9 departamentos, 112 provincias y 339 municipios.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-464', 'D', 'Cordillera Occidental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-464', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Bolivia se divide en 9 departamentos, 112 provincias y 339 municipios.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-465
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-465',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuántas Provincias, Municipios y Cantones tiene el Departamento de La Paz?',
  'medio',
  528,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-465', 'A', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-465', 'B', 'Cerro Rico de Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-465', 'C', 'La Paz cuenta con 20 provincias y 5 secciones.', true, 'Respuesta oficial del Solucionario COLMIL: "La Paz cuenta con 20 provincias y 5 secciones.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-465', 'D', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-465', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La Paz cuenta con 20 provincias y 5 secciones.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-466
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-466',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cómo se divide Políticamente y Administrativamente el Estado?',
  'medio',
  529,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-466', 'A', 'Serranía de San Simón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-466', 'B', 'Salar de Uyuni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-466', 'C', 'Políticamente Bolivia se divide en 9 Departamentos, 112 Provincias, 339 Municipios, 311 Secciones,', true, 'Respuesta oficial del Solucionario COLMIL: "Políticamente Bolivia se divide en 9 Departamentos, 112 Provincias, 339 Municipios, 311 Secciones,".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-466', 'D', 'Río Guaporé o Iténez', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-466', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Políticamente Bolivia se divide en 9 Departamentos, 112 Provincias, 339 Municipios, 311 Secciones,".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-467
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-467',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  'Cantones y 968 Localidades. Administrativamente Bolivia se divide en Gobernadores, Sub Gobernadores y Alcaldes.',
  'medio',
  530,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-467', 'A', '2.363.769 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-467', 'B', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-467', 'C', 'Los sistemas hidrográficos que existen en Bolivia son Ríos, Lagos y Lagunas.', true, 'Respuesta oficial del Solucionario COLMIL: "Los sistemas hidrográficos que existen en Bolivia son Ríos, Lagos y Lagunas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-467', 'D', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-467', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los sistemas hidrográficos que existen en Bolivia son Ríos, Lagos y Lagunas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-468
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-468',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde se encuentran La poblaciones de Guarayos e Iximas?',
  'medio',
  531,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-468', 'A', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-468', 'B', 'Se encuentran en los Departamentos de Santa Cruz y Beni.', true, 'Respuesta oficial del Solucionario COLMIL: "Se encuentran en los Departamentos de Santa Cruz y Beni.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-468', 'C', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-468', 'D', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-468', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentran en los Departamentos de Santa Cruz y Beni.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-469
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-469',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Las serranías que bordean los Valles Cruceños son?',
  'medio',
  532,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-469', 'A', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-469', 'B', 'Salar de Uyuni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-469', 'C', 'La serranía de Caparus, Serranía de San Lorenzo, Serranía de Corrales, Serranía de Santiago.', true, 'Respuesta oficial del Solucionario COLMIL: "La serranía de Caparus, Serranía de San Lorenzo, Serranía de Corrales, Serranía de Santiago.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-469', 'D', '850 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-469', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La serranía de Caparus, Serranía de San Lorenzo, Serranía de Corrales, Serranía de Santiago.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-470
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-470',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es la principal Industria del Departamento de Santa Cruz?',
  'medio',
  533,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-470', 'A', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-470', 'B', 'Río Bermejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-470', 'C', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-470', 'D', 'La principal industria de Santa Cruz es la Industria Agrícola.', true, 'Respuesta oficial del Solucionario COLMIL: "La principal industria de Santa Cruz es la Industria Agrícola.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-470', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La principal industria de Santa Cruz es la Industria Agrícola.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-471
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-471',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿En qué departamento se encontraba la Provincia de Litoral?',
  'medio',
  534,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-471', 'A', '2.363.769 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-471', 'B', '850 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-471', 'C', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-471', 'D', 'El Litoral de encontraba en el departamento de Oruro.', true, 'Respuesta oficial del Solucionario COLMIL: "El Litoral de encontraba en el departamento de Oruro.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-471', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Litoral de encontraba en el departamento de Oruro.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-472
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-472',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿En qué provincia se encuentran los manantiales del Silala?',
  'medio',
  535,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-472', 'A', 'Se encuentra en Nor lipes.', true, 'Respuesta oficial del Solucionario COLMIL: "Se encuentra en Nor lipes.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-472', 'B', 'Río Guaporé o Iténez', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-472', 'C', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-472', 'D', 'Serranía de San Simón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-472', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentra en Nor lipes.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-473
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-473',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿En qué departamento se encuentra las mayores reservas gasíferas?',
  'medio',
  536,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-473', 'A', 'Las mayores reservas gasíferas se encuentran en el departamento de Tarija.', true, 'Respuesta oficial del Solucionario COLMIL: "Las mayores reservas gasíferas se encuentran en el departamento de Tarija.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-473', 'B', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-473', 'C', '2.363.769 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-473', 'D', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-473', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Las mayores reservas gasíferas se encuentran en el departamento de Tarija.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-474
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-474',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿En qué región de encuentra el parque Nacional Ulla Ulla?',
  'medio',
  537,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-474', 'A', 'El Parque Ulla Ulla se encuentra en la provincia Franz Tamayo.', true, 'Respuesta oficial del Solucionario COLMIL: "El Parque Ulla Ulla se encuentra en la provincia Franz Tamayo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-474', 'B', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-474', 'C', 'Nevado Huayna Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-474', 'D', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-474', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Parque Ulla Ulla se encuentra en la provincia Franz Tamayo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-475
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-475',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué porcentaje abarca la región amazónica?',
  'medio',
  538,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-475', 'A', 'Cerro Rico de Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-475', 'B', 'La región Amazónica abarca un porcentaje de 29% la más extensa en la amazonia.', true, 'Respuesta oficial del Solucionario COLMIL: "La región Amazónica abarca un porcentaje de 29% la más extensa en la amazonia.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-475', 'C', 'Zona Subandina o Valles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-475', 'D', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-475', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La región Amazónica abarca un porcentaje de 29% la más extensa en la amazonia.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-476
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-476',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde se encuen tra el Parque Nacional Eduardo Abaroa?',
  'medio',
  539,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-476', 'A', 'Cordillera Occidental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-476', 'B', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-476', 'C', 'El parque Nacional Eduardo Abaroa se encuentra en el departamento de Potosí.', true, 'Respuesta oficial del Solucionario COLMIL: "El parque Nacional Eduardo Abaroa se encuentra en el departamento de Potosí.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-476', 'D', 'Río Mamoré', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-476', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El parque Nacional Eduardo Abaroa se encuentra en el departamento de Potosí.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-477
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-477',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué población está alrededor del Lago Titicaca?',
  'medio',
  540,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-477', 'A', 'Se encuentra la población Aymara - Urus.', true, 'Respuesta oficial del Solucionario COLMIL: "Se encuentra la población Aymara - Urus.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-477', 'B', 'Serranía de San Simón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-477', 'C', 'Río Mamoré', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-477', 'D', 'Río Bermejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-477', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentra la población Aymara - Urus.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-478
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-478',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es la ubicación de BOLPABRA?',
  'medio',
  541,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-478', 'A', 'Nevado Illimani', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-478', 'B', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-478', 'C', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-478', 'D', 'La ubic ación de BOLPABRA es en Perú - Brasil es un municipio de Bolivia.', true, 'Respuesta oficial del Solucionario COLMIL: "La ubic ación de BOLPABRA es en Perú - Brasil es un municipio de Bolivia.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-478', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La ubic ación de BOLPABRA es en Perú - Brasil es un municipio de Bolivia.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-479
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-479',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué explota la mina San Cristóbal?',
  'medio',
  542,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-479', 'A', 'Río Mamoré', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-479', 'B', 'La mina de San Cristóbal explota Oro.', true, 'Respuesta oficial del Solucionario COLMIL: "La mina de San Cristóbal explota Oro.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-479', 'C', 'Nevado Huayna Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-479', 'D', 'Zona de los Llanos u Oriente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-479', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La mina de San Cristóbal explota Oro.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-480
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-480',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde se encuentr an los yacimientos más grandes de hierro?',
  'medio',
  543,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-480', 'A', 'Cordillera Oriental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-480', 'B', 'Los yacimientos más grandes de hierro se encuentran En el MUTUN.', true, 'Respuesta oficial del Solucionario COLMIL: "Los yacimientos más grandes de hierro se encuentran En el MUTUN.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-480', 'C', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-480', 'D', 'Río Mamoré', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-480', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los yacimientos más grandes de hierro se encuentran En el MUTUN.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-481
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-481',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué mineral se explota del cerro rico de Potosí?',
  'medio',
  544,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-481', 'A', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-481', 'B', 'Del Cerro Rico de Potosí se explota el mineral de “La Plata”.', true, 'Respuesta oficial del Solucionario COLMIL: "Del Cerro Rico de Potosí se explota el mineral de “La Plata”.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-481', 'C', 'Río Guaporé o Iténez', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-481', 'D', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-481', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Del Cerro Rico de Potosí se explota el mineral de “La Plata”.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-482
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-482',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Por qué es conocido Uyuni com o la hija predilecta de Bolivia?',
  'medio',
  545,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-482', 'A', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-482', 'B', '850 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-482', 'C', 'El 7 de julio de 1983 por decreto supremo 19645, el presidente Hernando Siles Suazo nombro hija predilecta por los aportes de su gente a la Guerra del Chaco. R.Bolivia se encuentr a entre la Cuenca Andina y la Cuenca Amazónica.', true, 'Respuesta oficial del Solucionario COLMIL: "El 7 de julio de 1983 por decreto supremo 19645, el presidente Hernando Siles Suazo nombro hija predilecta por los aportes de su gente a la Guerra del Chaco. R.Bolivia se encuentr a entre la Cuenca Andina y la Cuenca Amazónica.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-482', 'D', 'Río Guaporé o Iténez', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-482', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 7 de julio de 1983 por decreto supremo 19645, el presidente Hernando Siles Suazo nombro hija predilecta por los aportes de su gente a la Guerra del Chaco. R.Bolivia se encuentr a entre la Cuenca Andina y la Cuenca Amazónica.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-483
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-483',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué porcentaje abarca la región Andina?',
  'medio',
  546,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-483', 'A', 'Nevado Illimani', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-483', 'B', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-483', 'C', 'La región Andina abarca un porcentaje de 28%.', true, 'Respuesta oficial del Solucionario COLMIL: "La región Andina abarca un porcentaje de 28%.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-483', 'D', 'Nevado Huayna Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-483', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La región Andina abarca un porcentaje de 28%.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-484
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-484',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué porcentaje abarca la región subandina?',
  'medio',
  547,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-484', 'A', 'La región Sub - Andina abarca un porcentaje de 17% valles de los yungas.', true, 'Respuesta oficial del Solucionario COLMIL: "La región Sub - Andina abarca un porcentaje de 17% valles de los yungas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-484', 'B', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-484', 'C', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-484', 'D', '850 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-484', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La región Sub - Andina abarca un porcentaje de 17% valles de los yungas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-485
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-485',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Qué porcentaje abarca la región de los Llanos?',
  'medio',
  548,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-485', 'A', 'Cordillera Oriental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-485', 'B', 'Zona Subandina o Valles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-485', 'C', 'Río Beni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-485', 'D', 'La región de los Llanos abarca un porcentaje de 59% región amazónica, platense y el Gran Chaco. R.El macizo chiquitano se encuentra en el departamento de Santa Cruz. R.Los sistemas Hidrográficos de Bolivia son Cuenca del Amazonas, Cuenca de la Plata y Cuenca Altiplánica. R.El idioma oficial de Bolivia es el quechua, aymara y el castellano. R.La forma de gobierno de Bolivia es Unita rio Representativo.', true, 'Respuesta oficial del Solucionario COLMIL: "La región de los Llanos abarca un porcentaje de 59% región amazónica, platense y el Gran Chaco. R.El macizo chiquitano se encuentra en el departamento de Santa Cruz. R.Los sistemas Hidrográficos de Bolivia son Cuenca del Amazonas, Cuenca de la Plata y Cuenca Altiplánica. R.El idioma oficial de Bolivia es el quechua, aymara y el castellano. R.La forma de gobierno de Bolivia es Unita rio Representativo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-485', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La región de los Llanos abarca un porcentaje de 59% región amazónica, platense y el Gran Chaco. R.El macizo chiquitano se encuentra en el departamento de Santa Cruz. R.Los sistemas Hidrográficos de Bolivia son Cuenca del Amazonas, Cuenca de la Plata y Cuenca Altiplánica. R.El idioma oficial de Bolivia es el quechua, aymara y el castellano. R.La forma de gobierno de Bolivia es Unita rio Representativo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-486
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-486',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuántos Kms abarca la totalidad de las fronteras de Bolivia?',
  'medio',
  549,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-486', 'A', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-486', 'B', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-486', 'C', 'Salar de Uyuni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-486', 'D', 'Las fronteras abarca una totalidad de 6.834 km R.Es el tiempo Universal Coordinado (UTC - 4). R.La Sede de Gobierno se encuentra en La Paz.', true, 'Respuesta oficial del Solucionario COLMIL: "Las fronteras abarca una totalidad de 6.834 km R.Es el tiempo Universal Coordinado (UTC - 4). R.La Sede de Gobierno se encuentra en La Paz.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-486', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Las fronteras abarca una totalidad de 6.834 km R.Es el tiempo Universal Coordinado (UTC - 4). R.La Sede de Gobierno se encuentra en La Paz.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-487
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-487',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿D esde qué año se ha hallado evidencias de ocupación humana en Bolivia?',
  'medio',
  550,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-487', 'A', 'Salar de Uyuni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-487', 'B', 'Desde hace 2.000 años antes de cristo.', true, 'Respuesta oficial del Solucionario COLMIL: "Desde hace 2.000 años antes de cristo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-487', 'C', 'Zona de los Llanos u Oriente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-487', 'D', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-487', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Desde hace 2.000 años antes de cristo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-488
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-488',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿D esde qué año Bolivia cambia de Republica a Estado?',
  'medio',
  551,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-488', 'A', 'Estado Plurinacional, 9 departamentos, 112 provincias, 339 municipios, 311 Secciones, 1384 Cantones y 968 Localidades. Con Argentina 302 km Con Brasil 750 km Con Chile 20 km', true, 'Respuesta oficial del Solucionario COLMIL: "Estado Plurinacional, 9 departamentos, 112 provincias, 339 municipios, 311 Secciones, 1384 Cantones y 968 Localidades. Con Argentina 302 km Con Brasil 750 km Con Chile 20 km".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-488', 'B', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-488', 'C', '3.423 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-488', 'D', 'Nevado Huayna Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-488', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Estado Plurinacional, 9 departamentos, 112 provincias, 339 municipios, 311 Secciones, 1384 Cantones y 968 Localidades. Con Argentina 302 km Con Brasil 750 km Con Chile 20 km".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-489
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-489',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde termina el límite fronterizo actual entre Bolivia Paraguay?',
  'medio',
  552,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-489', 'A', '1.098.581 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-489', 'B', 'El límite fronterizo entre Bolivia- Paraguay termina en Rio Paraguay.', true, 'Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia- Paraguay termina en Rio Paraguay.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-489', 'C', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-489', 'D', 'Nevado Sajama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-489', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia- Paraguay termina en Rio Paraguay.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-490
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-490',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde comienza el límite fronterizo actual entre Bolivia Paraguay?',
  'medio',
  553,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-490', 'A', 'El límite fronterizo entre Bolivia-Paraguay comienza en Puerto Esmeralda.', true, 'Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia-Paraguay comienza en Puerto Esmeralda.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-490', 'B', 'Nevado Sajama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-490', 'C', 'Zona de los Llanos u Oriente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-490', 'D', '1.098.581 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-490', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia-Paraguay comienza en Puerto Esmeralda.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-491
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-491',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es el clima en la zona de los llanos?',
  'medio',
  554,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-491', 'A', 'La zona de los llanos tiene un clima Tropical.', true, 'Respuesta oficial del Solucionario COLMIL: "La zona de los llanos tiene un clima Tropical.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-491', 'B', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-491', 'C', 'Río Guaporé o Iténez', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-491', 'D', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-491', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La zona de los llanos tiene un clima Tropical.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-492
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-492',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es el clima en la zona del altiplano?',
  'medio',
  555,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-492', 'A', 'Río Guaporé o Iténez', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-492', 'B', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-492', 'C', 'La zona del altiplano tiene un clima frígido.', true, 'Respuesta oficial del Solucionario COLMIL: "La zona del altiplano tiene un clima frígido.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-492', 'D', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-492', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La zona del altiplano tiene un clima frígido.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-493
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-493',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Cuál es el clima en la zona del chaco?',
  'medio',
  556,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-493', 'A', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-493', 'B', 'Zona Subandina o Valles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-493', 'C', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-493', 'D', 'La zona del chaco tiene un clima de altas temperaturas secas. Con Peru 1047 km Con Brasil 3423 km Con Argentina 773 km Con Paraguay 700 km Con Chile 850 km', true, 'Respuesta oficial del Solucionario COLMIL: "La zona del chaco tiene un clima de altas temperaturas secas. Con Peru 1047 km Con Brasil 3423 km Con Argentina 773 km Con Paraguay 700 km Con Chile 850 km".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-493', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La zona del chaco tiene un clima de altas temperaturas secas. Con Peru 1047 km Con Brasil 3423 km Con Argentina 773 km Con Paraguay 700 km Con Chile 850 km".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-494
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-494',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde se encuentra la caleta Vitor?',
  'medio',
  557,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-494', 'A', 'Cuenca del Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-494', 'B', 'La Caleta Vitor se encuentra en Talcahuano, región Bio Bio (Chile)', true, 'Respuesta oficial del Solucionario COLMIL: "La Caleta Vitor se encuentra en Talcahuano, región Bio Bio (Chile)".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-494', 'C', 'Nevado Huayna Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-494', 'D', 'Zona de los Llanos u Oriente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-494', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La Caleta Vitor se encuentra en Talcahuano, región Bio Bio (Chile)".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-495
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-495',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde comienza el límite fronterizo actual entre Bolivia Argentina?',
  'medio',
  558,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-495', 'A', '1.098.581 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-495', 'B', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-495', 'C', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-495', 'D', 'El límite fronterizo entre Bolivia - Argentina comienza en el Cerro Zapaleri.', true, 'Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia - Argentina comienza en el Cerro Zapaleri.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-495', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia - Argentina comienza en el Cerro Zapaleri.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-496
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-496',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde termina el límite fronterizo actual entre Bolivia Argentina?',
  'medio',
  559,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-496', 'A', 'Río Beni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-496', 'B', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-496', 'C', 'Nevado Sajama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-496', 'D', 'El límite fronterizo entre Bolivia - Argentina termina en Esmeralda.', true, 'Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia - Argentina termina en Esmeralda.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-496', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia - Argentina termina en Esmeralda.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-497
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-497',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde comienza el límite fronterizo actual entre Bolivia Brasil?',
  'medio',
  560,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-497', 'A', 'El límite fronterizo entre Bolivia - Brasil comienza en Bolpeb ra.', true, 'Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia - Brasil comienza en Bolpeb ra.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-497', 'B', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-497', 'C', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-497', 'D', '2.363.769 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-497', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia - Brasil comienza en Bolpeb ra.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-498
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-498',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde termina el límite fronterizo actual entre Bolivia Brasil?',
  'medio',
  561,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-498', 'A', 'El límite fronterizo entre Bolivia – Brasil termina en Bahía Negra.', true, 'Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia – Brasil termina en Bahía Negra.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-498', 'B', 'Cuenca del Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-498', 'C', 'Nevado Illimani', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-498', 'D', '3.423 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-498', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia – Brasil termina en Bahía Negra.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-499
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-499',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde termina el límite fronterizo actual entre Bolivia Chile?',
  'medio',
  562,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-499', 'A', 'El límite fronterizo entre Bolivia - Chile termina en Cerro Zapaleri.', true, 'Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia - Chile termina en Cerro Zapaleri.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-499', 'B', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-499', 'C', 'Zona Subandina o Valles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-499', 'D', 'Nevado Huayna Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-499', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia - Chile termina en Cerro Zapaleri.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-500
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-500',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde comienza el límite fronterizo actual entre Bolivia Chile?',
  'medio',
  563,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-500', 'A', 'Cordillera Occidental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-500', 'B', 'El límite fronterizo entre Bolivia - Chile comienza en Choquecota. R.El límite fronterizo entre Bolivia-Perú termina en frontera tripartita entre Bolivia Perú y Chile.', true, 'Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia - Chile comienza en Choquecota. R.El límite fronterizo entre Bolivia-Perú termina en frontera tripartita entre Bolivia Perú y Chile.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-500', 'C', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-500', 'D', 'Río Mamoré', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-500', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia - Chile comienza en Choquecota. R.El límite fronterizo entre Bolivia-Perú termina en frontera tripartita entre Bolivia Perú y Chile.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-501
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-501',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿Dónde comienza el límite fronterizo actual entre Bolivia Perú?',
  'medio',
  564,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-501', 'A', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-501', 'B', 'El límite fronterizo entre Bolivia-Perú comienza en fortín bolpebre.', true, 'Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia-Perú comienza en fortín bolpebre.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-501', 'C', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-501', 'D', 'Cordillera Occidental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-501', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El límite fronterizo entre Bolivia-Perú comienza en fortín bolpebre.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-502
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-502',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿A cuántos metros sobre el nivel del mar se encuentra la región andina en el sudoeste de Bolivia?',
  'medio',
  565,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-502', 'A', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-502', 'B', '3.423 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-502', 'C', 'Nevado Illimani', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-502', 'D', 'La región andina en el sudoeste de Bolivia se encuentra a 6.962 mts sobre el nivel del mar.', true, 'Respuesta oficial del Solucionario COLMIL: "La región andina en el sudoeste de Bolivia se encuentra a 6.962 mts sobre el nivel del mar.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-502', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La región andina en el sudoeste de Bolivia se encuentra a 6.962 mts sobre el nivel del mar.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-503
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-503',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿A cuántos metros sobre el nivel del mar se encuentra la región subandina en el centro sur de?',
  'medio',
  566,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-503', 'A', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-503', 'B', 'La región Sub-Andina en el centro sur de Bolivia se encuentra a 2.500 mts.', true, 'Respuesta oficial del Solucionario COLMIL: "La región Sub-Andina en el centro sur de Bolivia se encuentra a 2.500 mts.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-503', 'C', 'Cerro Rico de Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-503', 'D', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-503', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La región Sub-Andina en el centro sur de Bolivia se encuentra a 2.500 mts.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-504
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-504',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Bolivia' LIMIT 1),
  '¿A cuántos metros sobre el nivel del mar se encuentra la región de los llanos en el noroeste de?',
  'medio',
  567,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-504', 'A', 'La región de los Llanos en el noroeste de Bolivia se encuentra a 400 mts. 212. ¿En que se divide la biodiversidad de especies? R.La biodiversidad se divide en Seres Vivos, Animales, Vegetales o plantas. GEOGRAFIA UNIVERSAL', true, 'Respuesta oficial del Solucionario COLMIL: "La región de los Llanos en el noroeste de Bolivia se encuentra a 400 mts. 212. ¿En que se divide la biodiversidad de especies? R.La biodiversidad se divide en Seres Vivos, Animales, Vegetales o plantas. GEOGRAFIA UNIVERSAL".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-504', 'B', 'Nevado Sajama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-504', 'C', 'Río Guaporé o Iténez', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-504', 'D', '850 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-504', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La región de los Llanos en el noroeste de Bolivia se encuentra a 400 mts. 212. ¿En que se divide la biodiversidad de especies? R.La biodiversidad se divide en Seres Vivos, Animales, Vegetales o plantas. GEOGRAFIA UNIVERSAL".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-505
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-505',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Qué se entiende por rotación?',
  'medio',
  568,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-505', 'A', 'Río Guaporé o Iténez', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-505', 'B', 'Serranía de San Simón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-505', 'C', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-505', 'D', 'Rotación.- es cuando la tierra da vueltas sobre su propio eje, la tierra tarda 24hrs en hacer su rotación, esto da origen al día y a la noche.', true, 'Respuesta oficial del Solucionario COLMIL: "Rotación.- es cuando la tierra da vueltas sobre su propio eje, la tierra tarda 24hrs en hacer su rotación, esto da origen al día y a la noche.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-505', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Rotación.- es cuando la tierra da vueltas sobre su propio eje, la tierra tarda 24hrs en hacer su rotación, esto da origen al día y a la noche.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-506
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-506',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Qué se entiende por traslación?',
  'medio',
  569,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-506', 'A', 'Traslación.- es cuando la tierra gira alrededor del sol en forma constante, la tierra tarda 365 dias en dar una vuelta completa alrededor del sol y esto originan las estaciones del año.', true, 'Respuesta oficial del Solucionario COLMIL: "Traslación.- es cuando la tierra gira alrededor del sol en forma constante, la tierra tarda 365 dias en dar una vuelta completa alrededor del sol y esto originan las estaciones del año.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-506', 'B', 'Cordillera Oriental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-506', 'C', 'Zona de los Llanos u Oriente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-506', 'D', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-506', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Traslación.- es cuando la tierra gira alrededor del sol en forma constante, la tierra tarda 365 dias en dar una vuelta completa alrededor del sol y esto originan las estaciones del año.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-507
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-507',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cuántos continentes está dividido el planeta tierra?',
  'medio',
  570,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-507', 'A', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-507', 'B', 'Nevado Huayna Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-507', 'C', 'La tierra está dividida en 5 continentes.', true, 'Respuesta oficial del Solucionario COLMIL: "La tierra está dividida en 5 continentes.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-507', 'D', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-507', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La tierra está dividida en 5 continentes.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-508
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-508',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Quién construyo el Canal de Panamá?',
  'medio',
  571,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-508', 'A', 'Zona Subandina o Valles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-508', 'B', '850 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-508', 'C', 'Serranía de San Simón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-508', 'D', 'El canal de Panamá fue construido por el país de Estados Unidos de América.', true, 'Respuesta oficial del Solucionario COLMIL: "El canal de Panamá fue construido por el país de Estados Unidos de América.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-508', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El canal de Panamá fue construido por el país de Estados Unidos de América.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-509
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-509',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Quién trazo la primera Carta Geográfica del Continente Americano?',
  'medio',
  572,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-509', 'A', 'Cordillera Occidental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-509', 'B', 'Río Guaporé o Iténez', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-509', 'C', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-509', 'D', 'Martin Waldsee Muller.', true, 'Respuesta oficial del Solucionario COLMIL: "Martin Waldsee Muller.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-509', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Martin Waldsee Muller.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-510
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-510',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cuál es la Cordillera más larga del Mundo?',
  'medio',
  573,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-510', 'A', 'Cerro Rico de Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-510', 'B', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-510', 'C', 'La cordillera más larga del mundo es la Cordillera de Los Andes.', true, 'Respuesta oficial del Solucionario COLMIL: "La cordillera más larga del mundo es la Cordillera de Los Andes.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-510', 'D', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-510', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La cordillera más larga del mundo es la Cordillera de Los Andes.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-511
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-511',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cuál es la cordillera más importante de Europa?',
  'medio',
  574,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-511', 'A', 'La cordillera más importante de Europa es Los Alpes.', true, 'Respuesta oficial del Solucionario COLMIL: "La cordillera más importante de Europa es Los Alpes.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-511', 'B', 'Río Bermejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-511', 'C', 'Río Mamoré', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-511', 'D', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-511', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La cordillera más importante de Europa es Los Alpes.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-512
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-512',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cuál es el desierto más grande del Mundo?',
  'medio',
  575,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-512', 'A', 'Zona Subandina o Valles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-512', 'B', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-512', 'C', 'Cordillera Oriental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-512', 'D', 'El desierto de Sahara.', true, 'Respuesta oficial del Solucionario COLMIL: "El desierto de Sahara.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-512', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El desierto de Sahara.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-513
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-513',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Por qué el Mar Muerto lleva esta denominación?',
  'medio',
  576,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-513', 'A', 'Se llama porque prácticamente no tiene vida, solo algunas algas el motivo es la cantidad de sales que contiene.', true, 'Respuesta oficial del Solucionario COLMIL: "Se llama porque prácticamente no tiene vida, solo algunas algas el motivo es la cantidad de sales que contiene.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-513', 'B', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-513', 'C', '850 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-513', 'D', 'Zona de los Llanos u Oriente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-513', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se llama porque prácticamente no tiene vida, solo algunas algas el motivo es la cantidad de sales que contiene.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-514
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-514',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cuál es la montaña más alta del mundo?',
  'medio',
  577,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-514', 'A', 'El Everest.', true, 'Respuesta oficial del Solucionario COLMIL: "El Everest.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-514', 'B', 'Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-514', 'C', 'Nevado Illimani', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-514', 'D', 'Cerro Rico de Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-514', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Everest.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-515
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-515',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Dónde se en cuentra las cataratas de Iguazu?',
  'medio',
  578,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-515', 'A', 'Río Beni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-515', 'B', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-515', 'C', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-515', 'D', 'Se encuentra entre la provincia Argentina de Misiones y el estado brasileño de Paraná.', true, 'Respuesta oficial del Solucionario COLMIL: "Se encuentra entre la provincia Argentina de Misiones y el estado brasileño de Paraná.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-515', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentra entre la provincia Argentina de Misiones y el estado brasileño de Paraná.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-516
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-516',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿En qué país se encuentra las Cataratas del Niagara?',
  'medio',
  579,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-516', 'A', '1.098.581 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-516', 'B', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-516', 'C', 'Se encuentra en la zona noroeste de América del Norte, en la frontera de Los E stados Unidos y Canadá.', true, 'Respuesta oficial del Solucionario COLMIL: "Se encuentra en la zona noroeste de América del Norte, en la frontera de Los E stados Unidos y Canadá.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-516', 'D', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-516', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentra en la zona noroeste de América del Norte, en la frontera de Los E stados Unidos y Canadá.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-517
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-517',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿En qué país se encuentra la montaña más alta del mundo?',
  'medio',
  580,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-517', 'A', 'Se encuentra en La India, Butan, China, Nepal.', true, 'Respuesta oficial del Solucionario COLMIL: "Se encuentra en La India, Butan, China, Nepal.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-517', 'B', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-517', 'C', 'Río Guaporé o Iténez', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-517', 'D', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-517', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentra en La India, Butan, China, Nepal.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-518
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-518',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cuáles son las dos islas más importantes del mundo?',
  'medio',
  581,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-518', 'A', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-518', 'B', 'Australia y Sumatra.', true, 'Respuesta oficial del Solucionario COLMIL: "Australia y Sumatra.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-518', 'C', '2.363.769 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-518', 'D', '1.265.188 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-518', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Australia y Sumatra.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-519
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-519',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cuál es el Lago Artificial más grande del Mundo?',
  'medio',
  582,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-519', 'A', 'Nevado Huayna Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-519', 'B', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-519', 'C', 'Salar de Uyuni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-519', 'D', 'El Lago Itaipu (Brasil - Paraguay)', true, 'Respuesta oficial del Solucionario COLMIL: "El Lago Itaipu (Brasil - Paraguay)".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-519', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Lago Itaipu (Brasil - Paraguay)".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-520
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-520',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cuántos océanos existen en el mundo?',
  'medio',
  583,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-520', 'A', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-520', 'B', '1.098.581 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-520', 'C', 'Existen 5 Océanos.', true, 'Respuesta oficial del Solucionario COLMIL: "Existen 5 Océanos.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-520', 'D', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-520', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Existen 5 Océanos.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-521
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-521',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿D e dónde provienen los nombres de los Océanos?',
  'medio',
  584,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-521', 'A', '1.098.581 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-521', 'B', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-521', 'C', 'Río Guaporé o Iténez', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-521', 'D', 'Provienen del Griego Atlas.', true, 'Respuesta oficial del Solucionario COLMIL: "Provienen del Griego Atlas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-521', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Provienen del Griego Atlas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-522
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-522',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Quién descubrió el Rio Amazonas y que países abarca?',
  'medio',
  585,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-522', 'A', 'Nevado Sajama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-522', 'B', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-522', 'C', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-522', 'D', 'Descubrió Francisco de Orellana y abarca Perú, Bolivia, Brasil.', true, 'Respuesta oficial del Solucionario COLMIL: "Descubrió Francisco de Orellana y abarca Perú, Bolivia, Brasil.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-522', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Descubrió Francisco de Orellana y abarca Perú, Bolivia, Brasil.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-523
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-523',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Quién descubrió el Rio de la Plata y donde se encuentra este rio?',
  'medio',
  586,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-523', 'A', 'Descubrió el Piloto Mayor Juan Díaz de Solís.', true, 'Respuesta oficial del Solucionario COLMIL: "Descubrió el Piloto Mayor Juan Díaz de Solís.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-523', 'B', 'Nevado Sajama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-523', 'C', 'Zona de los Llanos u Oriente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-523', 'D', 'Cordillera Oriental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-523', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Descubrió el Piloto Mayor Juan Díaz de Solís.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-524
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-524',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Dónde está situado el lugar denominado el Valle de la Muerte?',
  'medio',
  587,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-524', 'A', 'Nevado Illimani', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-524', 'B', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-524', 'C', 'El valle de la muerte está situad o en Los Yungas.', true, 'Respuesta oficial del Solucionario COLMIL: "El valle de la muerte está situad o en Los Yungas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-524', 'D', '1.047 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-524', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El valle de la muerte está situad o en Los Yungas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-525
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-525',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cuál es el rio más largo del mundo y donde desemboca?',
  'medio',
  588,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-525', 'A', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-525', 'B', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-525', 'C', 'El Rio Amazonas, y desemboca en el océano Atlántico.', true, 'Respuesta oficial del Solucionario COLMIL: "El Rio Amazonas, y desemboca en el océano Atlántico.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-525', 'D', '2.363.769 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-525', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Rio Amazonas, y desemboca en el océano Atlántico.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-526
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-526',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Por qué el Mar Rojo lleva esta denominación?',
  'medio',
  589,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-526', 'A', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-526', 'B', 'Por los efectos de los rayos solares refleja rayos rojos. R.El mar Índico.', true, 'Respuesta oficial del Solucionario COLMIL: "Por los efectos de los rayos solares refleja rayos rojos. R.El mar Índico.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-526', 'C', 'Cuenca Altiplánica o Endorreica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-526', 'D', '3.423 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-526', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Por los efectos de los rayos solares refleja rayos rojos. R.El mar Índico.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-527
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-527',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cómo se llama el viento local del Norte de los Alpes seco y huracanado?',
  'medio',
  590,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-527', 'A', 'Se llama Tifón.', true, 'Respuesta oficial del Solucionario COLMIL: "Se llama Tifón.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-527', 'B', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-527', 'C', 'Río Bermejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-527', 'D', '3.423 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-527', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se llama Tifón.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-528
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-528',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿En qué rio vierte sus aguas el Manzanares?',
  'medio',
  591,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-528', 'A', 'En el Rio Tayo (España)', true, 'Respuesta oficial del Solucionario COLMIL: "En el Rio Tayo (España)".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-528', 'B', 'Río Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-528', 'C', 'Serranía de San Simón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-528', 'D', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-528', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En el Rio Tayo (España)".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-529
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-529',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Dónde se encuentra Pichincha?',
  'medio',
  592,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-529', 'A', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-529', 'B', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-529', 'C', 'Se encuentra en Potosí.', true, 'Respuesta oficial del Solucionario COLMIL: "Se encuentra en Potosí.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-529', 'D', 'Zona de los Llanos u Oriente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-529', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentra en Potosí.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-530
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-530',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  'En la región de los grandes lagos americanos. ¿Cuál es el que está más al Norte?',
  'medio',
  593,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-530', 'A', 'Cuenca del Amazonas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-530', 'B', 'Nevado Illimani', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-530', 'C', 'Salar de Uyuni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-530', 'D', 'El Lago Titicaca.', true, 'Respuesta oficial del Solucionario COLMIL: "El Lago Titicaca.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-530', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Lago Titicaca.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-531
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-531',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cómo se llama la fase lunar Luna Nueva?',
  'medio',
  594,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-531', 'A', 'Cordillera Oriental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-531', 'B', 'Se llama fase Naciente.', true, 'Respuesta oficial del Solucionario COLMIL: "Se llama fase Naciente.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-531', 'C', '1.098.581 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-531', 'D', 'Río Beni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-531', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se llama fase Naciente.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-532
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-532',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Qué nombre recibe el punto de la Elíptica más cercana al sol?',
  'medio',
  595,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-532', 'A', 'Es llamado verano.', true, 'Respuesta oficial del Solucionario COLMIL: "Es llamado verano.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-532', 'B', 'Zona Andina o Altiplano', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-532', 'C', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-532', 'D', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-532', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es llamado verano.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-533
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-533',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cuál es el primer país del mundo productor de Plata?',
  'medio',
  596,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-533', 'A', 'Es el país de México.', true, 'Respuesta oficial del Solucionario COLMIL: "Es el país de México.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-533', 'B', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-533', 'C', 'Serranía de San Simón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-533', 'D', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-533', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es el país de México.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-534
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-534',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Cómo se llama la línea que une puntos de igual profundidad en los mares?',
  'medio',
  597,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-534', 'A', 'Se llama ISOLINEA.', true, 'Respuesta oficial del Solucionario COLMIL: "Se llama ISOLINEA.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-534', 'B', 'Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-534', 'C', 'Nevado Illimani', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-534', 'D', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-534', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se llama ISOLINEA.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-535
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-535',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿D e qué rio es afluente el JABALÓ N?',
  'medio',
  598,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-535', 'A', 'Cordillera Oriental', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-535', 'B', '2.363.769 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-535', 'C', 'Salar de Uyuni', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-535', 'D', 'España es afluente del Rio Guadiana.', true, 'Respuesta oficial del Solucionario COLMIL: "España es afluente del Rio Guadiana.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-535', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "España es afluente del Rio Guadiana.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-536
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-536',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿Qui én fue el primero que alcanzo el Polo Norte en 1909?',
  'medio',
  599,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-536', 'A', 'Cuenca del Desaguadero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-536', 'B', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-536', 'C', 'Fue Robert Peary.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue Robert Peary.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-536', 'D', 'Lago Titicaca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-536', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue Robert Peary.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-GEO-537
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-GEO-537',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Física' LIMIT 1),
  '¿En qué sierra nace el Guadalquivir?',
  'medio',
  600,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-537', 'A', 'Cuenca del Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-537', 'B', 'Nace en Tarija.', true, 'Respuesta oficial del Solucionario COLMIL: "Nace en Tarija.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-537', 'C', 'Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-GEO-537', 'D', '3.423 km', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-GEO-537', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Nace en Tarija.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;
