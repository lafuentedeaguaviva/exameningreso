-- ============================================================================
-- PARTE 9 de 13: Preguntas COLMIL (150 reactivos)
-- ============================================================================

DO $$
BEGIN




-- Pregunta COLMIL-GEO-538
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-538', 'colmil', 'tema_colmil_geograf_a_universal_y_f_sica', '¿Cómo se llama una especie de cuadricula que forman los Meridianos y Paralelos?', 'Media', 601)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-538', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se llaman Husos.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-538-OP-A', 'COLMIL-GEO-538', 'A', 'Zona Subandina o Valles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-538-OP-B', 'COLMIL-GEO-538', 'B', 'Serranía de San Simón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-538-OP-C', 'COLMIL-GEO-538', 'C', 'Zona Andina o Altiplano', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-538-OP-D', 'COLMIL-GEO-538', 'D', 'Se llaman Husos.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-539
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-539', 'colmil', 'tema_colmil_geograf_a_universal_y_f_sica', '¿Qué significa el Meridian o d Greenwich?', 'Media', 602)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-539', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es una línea imaginaria que une los polos y divide la tierra en dos circunferencias.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-539-OP-A', 'COLMIL-GEO-539', 'A', 'Es una línea imaginaria que une los polos y divide la tierra en dos circunferencias.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-539-OP-B', 'COLMIL-GEO-539', 'B', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-539-OP-C', 'COLMIL-GEO-539', 'C', '2.363.769 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-539-OP-D', 'COLMIL-GEO-539', 'D', 'Lago Poopó', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-540
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-540', 'colmil', 'tema_colmil_geograf_a_universal_y_f_sica', '¿Qué significa la línea del Ecuador?', 'Media', 603)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-540', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es plano imaginario que divide la tierra en 2 hemisferios norte y sur.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-540-OP-A', 'COLMIL-GEO-540', 'A', 'Es plano imaginario que divide la tierra en 2 hemisferios norte y sur.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-540-OP-B', 'COLMIL-GEO-540', 'B', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-540-OP-C', 'COLMIL-GEO-540', 'C', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-540-OP-D', 'COLMIL-GEO-540', 'D', 'Cerro Rico de Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-541
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-541', 'colmil', 'tema_colmil_geograf_a_universal_y_f_sica', '¿Cómo se llama el conjunto de tierras cuya s aguas van al mismo Mar?', 'Media', 604)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-541', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Son llamadas Cuencas.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-541-OP-A', 'COLMIL-GEO-541', 'A', 'Son llamadas Cuencas.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-541-OP-B', 'COLMIL-GEO-541', 'B', 'Río Bermejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-541-OP-C', 'COLMIL-GEO-541', 'C', 'Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-541-OP-D', 'COLMIL-GEO-541', 'D', '1.098.581 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-542
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-542', 'colmil', 'tema_colmil_geograf_a_universal_y_f_sica', '¿Qué ríos pasan por Huelva formando una es pecie de Península?', 'Media', 605)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-542', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Rio Everest".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-542-OP-A', 'COLMIL-GEO-542', 'A', 'Cuenca del Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-542-OP-B', 'COLMIL-GEO-542', 'B', 'Rio Everest', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-542-OP-C', 'COLMIL-GEO-542', 'C', 'Zona Subandina o Valles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-542-OP-D', 'COLMIL-GEO-542', 'D', '2.363.769 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-543
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-543', 'colmil', 'tema_colmil_geograf_a_universal_y_f_sica', '¿Quién descubrió Brasil?', 'Media', 606)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-543', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El comandante militar Pedro Alvares Cabral.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-543-OP-A', 'COLMIL-GEO-543', 'A', '3.423 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-543-OP-B', 'COLMIL-GEO-543', 'B', 'Nevado Huayna Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-543-OP-C', 'COLMIL-GEO-543', 'C', 'El comandante militar Pedro Alvares Cabral.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-543-OP-D', 'COLMIL-GEO-543', 'D', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-544
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-544', 'colmil', 'tema_colmil_geograf_a_universal_y_f_sica', '¿En tre qué países hace frontera el Rio Grande del Norte?', 'Media', 607)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-544', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "CEPRA".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-544-OP-A', 'COLMIL-GEO-544', 'A', 'Zona de los Llanos u Oriente', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-544-OP-B', 'COLMIL-GEO-544', 'B', 'Río Mamoré', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-544-OP-C', 'COLMIL-GEO-544', 'C', 'Cordillera Oriental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-544-OP-D', 'COLMIL-GEO-544', 'D', 'CEPRA', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-545
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-545', 'colmil', 'tema_colmil_geograf_a_universal_y_f_sica', '¿Cómo se llama el Puerto de la Capital del Perú?', 'Media', 608)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-545', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Puerto Callao.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-545-OP-A', 'COLMIL-GEO-545', 'A', 'Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-545-OP-B', 'COLMIL-GEO-545', 'B', 'Puerto Callao.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-545-OP-C', 'COLMIL-GEO-545', 'C', 'Río Beni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-545-OP-D', 'COLMIL-GEO-545', 'D', '3.423 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-546
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-546', 'colmil', 'tema_colmil_geograf_a_universal_y_f_sica', '¿Quién mandaba la expedición que exploro el Amazonas?', 'Media', 609)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-546', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Francisco de Orellana.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-546-OP-A', 'COLMIL-GEO-546', 'A', 'Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-546-OP-B', 'COLMIL-GEO-546', 'B', 'Francisco de Orellana.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-546-OP-C', 'COLMIL-GEO-546', 'C', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-546-OP-D', 'COLMIL-GEO-546', 'D', '1.047 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-547
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-547', 'colmil', 'tema_colmil_geograf_a_universal_y_f_sica', '¿Cuál es el túnel más largo del Mundo?', 'Media', 610)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-547', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El túnel San Gotardo alcanza 57 km de longitud. (ITALIA)".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-547-OP-A', 'COLMIL-GEO-547', 'A', 'Cuenca del Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-547-OP-B', 'COLMIL-GEO-547', 'B', 'Cordillera Occidental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-547-OP-C', 'COLMIL-GEO-547', 'C', 'El túnel San Gotardo alcanza 57 km de longitud. (ITALIA)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-547-OP-D', 'COLMIL-GEO-547', 'D', 'Cuenca del Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-548
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-548', 'colmil', 'tema_colmil_geograf_a_universal_y_f_sica', '¿Qué nombre recibe la disminución del caudal de los Ríos en Verano?', 'Media', 611)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-548', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Régimen Fluvial.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-548-OP-A', 'COLMIL-GEO-548', 'A', 'Régimen Fluvial.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-548-OP-B', 'COLMIL-GEO-548', 'B', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-548-OP-C', 'COLMIL-GEO-548', 'C', 'Nevado Sajama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-548-OP-D', 'COLMIL-GEO-548', 'D', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-549
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-549', 'colmil', 'tema_colmil_geograf_a_universal_y_f_sica', '¿Cuál de estas ciudades está más al norte en Chile? ¿Santiago, Valdivia, Iquique, Antofagasta y Concepción?', 'Media', 612)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-549', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La Ciudad de Antofagasta.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-549-OP-A', 'COLMIL-GEO-549', 'A', 'Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-549-OP-B', 'COLMIL-GEO-549', 'B', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-549-OP-C', 'COLMIL-GEO-549', 'C', 'Lago Titicaca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-549-OP-D', 'COLMIL-GEO-549', 'D', 'La Ciudad de Antofagasta.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-550
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-550', 'colmil', 'tema_colmil_geograf_a_universal_y_f_sica', '¿Cuál es el Lago más Profundo del Mundo?', 'Media', 613)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-550', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Lago Baikal (Asia)".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-550-OP-A', 'COLMIL-GEO-550', 'A', 'Zona Andina o Altiplano', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-550-OP-B', 'COLMIL-GEO-550', 'B', 'El Lago Baikal (Asia)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-550-OP-C', 'COLMIL-GEO-550', 'C', 'Nevado Sajama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-550-OP-D', 'COLMIL-GEO-550', 'D', 'Río Beni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-551
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-551', 'colmil', 'tema_colmil_geograf_a_universal_y_f_sica', '¿Dónde está el Yacimiento más importante de Oro?', 'Media', 614)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-551', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En Sudáfrica Up Vaa River".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-551-OP-A', 'COLMIL-GEO-551', 'A', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-551-OP-B', 'COLMIL-GEO-551', 'B', 'Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-551-OP-C', 'COLMIL-GEO-551', 'C', '2.363.769 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-551-OP-D', 'COLMIL-GEO-551', 'D', 'En Sudáfrica Up Vaa River', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-552
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-552', 'colmil', 'tema_colmil_geograf_a_universal_y_f_sica', '¿A qué rio se une el Amazonas en la Isla de Narajó?', 'Media', 615)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-552', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Al Antártico.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-552-OP-A', 'COLMIL-GEO-552', 'A', 'Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-552-OP-B', 'COLMIL-GEO-552', 'B', 'Zona de los Llanos u Oriente', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-552-OP-C', 'COLMIL-GEO-552', 'C', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-552-OP-D', 'COLMIL-GEO-552', 'D', 'Al Antártico.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-553
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-553', 'colmil', 'tema_colmil_geograf_a_universal_y_f_sica', '¿Cuál es la montaña más alta de Sud América?', 'Media', 616)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-553', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Montaña Aconcagua (Argentina)".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-553-OP-A', 'COLMIL-GEO-553', 'A', 'Montaña Aconcagua (Argentina)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-553-OP-B', 'COLMIL-GEO-553', 'B', 'Zona Andina o Altiplano', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-553-OP-C', 'COLMIL-GEO-553', 'C', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-553-OP-D', 'COLMIL-GEO-553', 'D', '1.047 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;

  -- Asegurar Tema: Comunicación y Teoría del Lenguaje
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', 'area_lenguaje_colmil', 'Comunicación y Teoría del Lenguaje')
  ON CONFLICT (id) DO NOTHING;





-- Pregunta COLMIL-LEN-001
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-001', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Qué es el elemento que interfiere con el proceso comunicativo obstaculizando la viabilidad del canal que se utiliza en el dialogo?', 'Media', 617)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-001', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el ruido.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-001-OP-A', 'COLMIL-LEN-001', 'A', 'Fonética', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-001-OP-B', 'COLMIL-LEN-001', 'B', 'El verbo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-001-OP-C', 'COLMIL-LEN-001', 'C', 'Como interferencias.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-001-OP-D', 'COLMIL-LEN-001', 'D', 'Es el ruido.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-002
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-002', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cuál es el elemento de la comunicación referido a las situaciones extralingüísticas que nos ayudan a precisar el significado de un término o de la totalidad de un mensaje y suelen relacionarse con el ambiente que rodea al dialogo?', 'Media', 618)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-002', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el contexto".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-002-OP-A', 'COLMIL-LEN-002', 'A', 'Es el contexto', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-002-OP-B', 'COLMIL-LEN-002', 'B', 'Por Ferdinand Saussure', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-002-OP-C', 'COLMIL-LEN-002', 'C', 'La comunicación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-002-OP-D', 'COLMIL-LEN-002', 'D', 'Como interferencias.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-003
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-003', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Qué busca la función apelativa?', 'Media', 619)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-003', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Convencer o persuadir al receptor para que actúe de una manera determinada.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-003-OP-A', 'COLMIL-LEN-003', 'A', 'Es cualquier problema fisiológico, que sea en el cuerpo del receptor o emisor, que interfiera con la comunicación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-003-OP-B', 'COLMIL-LEN-003', 'B', 'Es el medio por el cual se envía el mensaje.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-003-OP-C', 'COLMIL-LEN-003', 'C', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-003-OP-D', 'COLMIL-LEN-003', 'D', 'Convencer o persuadir al receptor para que actúe de una manera determinada.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;

  -- Asegurar Tema: Semántica y Vicios de Dicción
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_sem_ntica_y_vicios_de_dicci_n', 'area_lenguaje_colmil', 'Semántica y Vicios de Dicción')
  ON CONFLICT (id) DO NOTHING;





-- Pregunta COLMIL-LEN-004
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-004', 'colmil', 'tema_colmil_sem_ntica_y_vicios_de_dicci_n', '¿Cuál es la disciplina que se ocupa del estudio del significado de los signos lingüísticos?', 'Media', 620)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-004', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La semántica.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-004-OP-A', 'COLMIL-LEN-004', 'A', 'Los verbos transitivos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-004-OP-B', 'COLMIL-LEN-004', 'B', 'Diptongo Creciente', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-004-OP-C', 'COLMIL-LEN-004', 'C', 'La sílaba que lleva la mayor entonación de voz.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-004-OP-D', 'COLMIL-LEN-004', 'D', 'La semántica.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;

  -- Asegurar Tema: Morfología y Formación de Palabras
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_morfolog_a_y_formaci_n_de_palabras', 'area_lenguaje_colmil', 'Morfología y Formación de Palabras')
  ON CONFLICT (id) DO NOTHING;





-- Pregunta COLMIL-LEN-005
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-005', 'colmil', 'tema_colmil_morfolog_a_y_formaci_n_de_palabras', '¿Cuál es la ciencia que describe y clasifica a las palabras recurriendo al monema?', 'Media', 621)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-005', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La Morfología.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-005-OP-A', 'COLMIL-LEN-005', 'A', 'La Morfología.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-005-OP-B', 'COLMIL-LEN-005', 'B', 'Despectivos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-005-OP-C', 'COLMIL-LEN-005', 'C', 'Flexiones', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-005-OP-D', 'COLMIL-LEN-005', 'D', 'Morfema flexivo-Desinencias', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;

  -- Asegurar Tema: Fonética, Acentuación y Ortografía
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', 'area_lenguaje_colmil', 'Fonética, Acentuación y Ortografía')
  ON CONFLICT (id) DO NOTHING;





-- Pregunta COLMIL-LEN-006
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-006', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Para qué sirven los signos de puntuación?', 'Media', 622)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-006', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Para una correcta expresión y comprensión de los mensajes escritos.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-006-OP-A', 'COLMIL-LEN-006', 'A', 'Esdrújulas y sobreesdrújulas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-006-OP-B', 'COLMIL-LEN-006', 'B', 'Monosílaba, bisílaba, trisílaba y polisílaba.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-006-OP-C', 'COLMIL-LEN-006', 'C', 'Son dos vocales juntas pronunciadas en una misma silaba.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-006-OP-D', 'COLMIL-LEN-006', 'D', 'Para una correcta expresión y comprensión de los mensajes escritos.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-007
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-007', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Cómo se llama el conjunto de tres vocales que se pronuncian en una misma sílaba?', 'Media', 623)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-007', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Triptongo".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-007-OP-A', 'COLMIL-LEN-007', 'A', 'Diéresis', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-007-OP-B', 'COLMIL-LEN-007', 'B', 'Triptongo', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-007-OP-C', 'COLMIL-LEN-007', 'C', 'Los dos puntos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-007-OP-D', 'COLMIL-LEN-007', 'D', 'Esdrújulas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-008
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-008', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Cómo se llama el conjunto de dos vocales que se pronuncian en una misma sílaba?', 'Media', 624)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-008', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Diptongo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-008-OP-A', 'COLMIL-LEN-008', 'A', 'Sobresdrújulas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-008-OP-B', 'COLMIL-LEN-008', 'B', 'Hiato o Adiptongo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-008-OP-C', 'COLMIL-LEN-008', 'C', 'Diptongo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-008-OP-D', 'COLMIL-LEN-008', 'D', 'La coma', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-009
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-009', 'colmil', 'tema_colmil_morfolog_a_y_formaci_n_de_palabras', '¿Cómo se llama la acción de descomponer y derivar al mismo tiempo una misma palabra?', 'Media', 625)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-009', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Parasíntesis, dando lugar a las palabras parasintéticas".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-009-OP-A', 'COLMIL-LEN-009', 'A', 'Porque el lexema no sufre ninguna modificación', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-009-OP-B', 'COLMIL-LEN-009', 'B', 'Porque el lexema sufre una modificación total o parcial', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-009-OP-C', 'COLMIL-LEN-009', 'C', 'Afijo que se añade al final de una palabra para formar una palabra derivada.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-009-OP-D', 'COLMIL-LEN-009', 'D', 'Parasíntesis, dando lugar a las palabras parasintéticas', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;

  -- Asegurar Tema: Lengua y Gramática General
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_lengua_y_gram_tica_general', 'area_lenguaje_colmil', 'Lengua y Gramática General')
  ON CONFLICT (id) DO NOTHING;





-- Pregunta COLMIL-LEN-010
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-010', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cómo se llama la acción de imitar los sonidos de la naturaleza o los gritos de los animales?', 'Media', 626)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-010', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Onomatopeya".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-010-OP-A', 'COLMIL-LEN-010', 'A', 'Onomatopeya', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-010-OP-B', 'COLMIL-LEN-010', 'B', 'Modo Imperativo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-010-OP-C', 'COLMIL-LEN-010', 'C', 'Por dos o más proposiciones.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-010-OP-D', 'COLMIL-LEN-010', 'D', 'Significado claro y directo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-011
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-011', 'colmil', 'tema_colmil_morfolog_a_y_formaci_n_de_palabras', '¿Cuál es el proceso que consiste en formar palabras compuestas?', 'Media', 627)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-011', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la composición.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-011-OP-A', 'COLMIL-LEN-011', 'A', 'Composición.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-011-OP-B', 'COLMIL-LEN-011', 'B', 'Flexiones', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-011-OP-C', 'COLMIL-LEN-011', 'C', 'Prefijos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-011-OP-D', 'COLMIL-LEN-011', 'D', 'Es la composición.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-012
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-012', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Qué estudia la correcta escritura de las palabras?', 'Media', 628)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-012', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La ortografía".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-012-OP-A', 'COLMIL-LEN-012', 'A', 'Los paréntesis', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-012-OP-B', 'COLMIL-LEN-012', 'B', 'Esdrújulas y sobreesdrújulas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-012-OP-C', 'COLMIL-LEN-012', 'C', 'Acento diacrítico.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-012-OP-D', 'COLMIL-LEN-012', 'D', 'La ortografía', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;

  -- Asegurar Tema: Sintaxis y Estructura Oracional
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_sintaxis_y_estructura_oracional', 'area_lenguaje_colmil', 'Sintaxis y Estructura Oracional')
  ON CONFLICT (id) DO NOTHING;





-- Pregunta COLMIL-LEN-013
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-013', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Cuál es la rama de la lingüística que estudia la forma en la que se combinan las palabras, así como las relaciones sintagmáticas y paradigmáticas existentes entre ellas?', 'Media', 629)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-013', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La sintaxis".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-013-OP-A', 'COLMIL-LEN-013', 'A', 'El dequeísmo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-013-OP-B', 'COLMIL-LEN-013', 'B', 'La sintaxis', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-013-OP-C', 'COLMIL-LEN-013', 'C', 'El verbo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-013-OP-D', 'COLMIL-LEN-013', 'D', 'Aquella que tiene dos o más verbos.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-014
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-014', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Es el conjunto de palabras que forman al menos la unidad de habla con sentido propio o sentido en la misma?', 'Media', 630)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-014', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La oración.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-014-OP-A', 'COLMIL-LEN-014', 'A', 'La oración.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-014-OP-B', 'COLMIL-LEN-014', 'B', 'La sintaxis', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-014-OP-C', 'COLMIL-LEN-014', 'C', 'El dequeísmo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-014-OP-D', 'COLMIL-LEN-014', 'D', 'Oración.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-015
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-015', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cómo se denomina al conjunto de reglas que rigen a un idioma o lengua en un momento concreto de su evolución?', 'Media', 631)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-015', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Gramática sincrónica.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-015-OP-A', 'COLMIL-LEN-015', 'A', 'Gramática sincrónica.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-015-OP-B', 'COLMIL-LEN-015', 'B', 'Palabras compuestas y palabras simples.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-015-OP-C', 'COLMIL-LEN-015', 'C', 'Antónimas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-015-OP-D', 'COLMIL-LEN-015', 'D', 'El estudio del significado de las palabras.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;

  -- Asegurar Tema: Categorías Gramaticales
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_categor_as_gramaticales', 'area_lenguaje_colmil', 'Categorías Gramaticales')
  ON CONFLICT (id) DO NOTHING;





-- Pregunta COLMIL-LEN-016
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-016', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Qué tipo de sustantivo son Tropa, rebaño, docena?', 'Media', 632)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-016', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sustantivo colectivo".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-016-OP-A', 'COLMIL-LEN-016', 'A', 'Adverbios', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-016-OP-B', 'COLMIL-LEN-016', 'B', 'Sustantivo colectivo', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-016-OP-C', 'COLMIL-LEN-016', 'C', 'Los verbos transitivos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-016-OP-D', 'COLMIL-LEN-016', 'D', 'A las desinencias.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-017
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-017', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cómo son llamadas las expresiones de ideas o pensamientos completos?', 'Media', 633)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-017', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Las oraciones.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-017-OP-A', 'COLMIL-LEN-017', 'A', 'Las oraciones.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-017-OP-B', 'COLMIL-LEN-017', 'B', 'Gramática sincrónica.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-017-OP-C', 'COLMIL-LEN-017', 'C', 'La lengua.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-017-OP-D', 'COLMIL-LEN-017', 'D', 'Lectura', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-018
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-018', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué son las palabras antónimas?', 'Media', 634)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-018', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son palabras con significado contrario/opuesto y escritura diferente.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-018-OP-A', 'COLMIL-LEN-018', 'A', 'Son palabras con significado contrario/opuesto y escritura diferente.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-018-OP-B', 'COLMIL-LEN-018', 'B', 'Conjunto de enunciados que componen un documento escrito.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-018-OP-C', 'COLMIL-LEN-018', 'C', 'Son palabras moralmente inaceptables por una sociedad o religión.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-018-OP-D', 'COLMIL-LEN-018', 'D', 'Son palabras que tiene un significado diferente pero pueden tener una escritura o una pronunciación igual.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-019
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-019', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Dónde recibe el acento el hiato?', 'Media', 635)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-019', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "En la sílaba débil que tenga elevación de voz.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-019-OP-A', 'COLMIL-LEN-019', 'A', 'En la sílaba débil que tenga elevación de voz.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-019-OP-B', 'COLMIL-LEN-019', 'B', 'Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-019-OP-C', 'COLMIL-LEN-019', 'C', 'Monosílaba, bisílaba, trisílaba y polisílaba.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-019-OP-D', 'COLMIL-LEN-019', 'D', 'Palabras agudas (u oxítonas).', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-020
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-020', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Cuál es el signo de puntuación que se usa después de las expresiones que sirven para empezar cartas, discursos, etc.?', 'Media', 636)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-020', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los dos puntos".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-020-OP-A', 'COLMIL-LEN-020', 'A', 'Tilde', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-020-OP-B', 'COLMIL-LEN-020', 'B', 'Los dos puntos', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-020-OP-C', 'COLMIL-LEN-020', 'C', 'Palabras agudas (u oxítonas).', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-020-OP-D', 'COLMIL-LEN-020', 'D', 'Sílaba Tónica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-021
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-021', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cuáles son las principales clases de género?', 'Media', 637)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-021', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son: género masculino, femenino, heterónimo, epiceno y ambiguo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-021-OP-A', 'COLMIL-LEN-021', 'A', 'Son: género masculino, femenino, heterónimo, epiceno y ambiguo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-021-OP-B', 'COLMIL-LEN-021', 'B', 'La fonética articulatoria', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-021-OP-C', 'COLMIL-LEN-021', 'C', 'Es una expresión fija cuyo significado no puede deducirse de las palabras que la componen.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-021-OP-D', 'COLMIL-LEN-021', 'D', 'Son palabras que derivan de otra palabra conocida como primitiva.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-022
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-022', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cómo se llama a los vocablos que siendo iguales por su forma tiene distinto significado?', 'Media', 638)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-022', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Homógrafas".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-022-OP-A', 'COLMIL-LEN-022', 'A', 'Del, al', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-022-OP-B', 'COLMIL-LEN-022', 'B', 'Homógrafas', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-022-OP-C', 'COLMIL-LEN-022', 'C', 'Modo Imperativo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-022-OP-D', 'COLMIL-LEN-022', 'D', 'Por dos o más proposiciones.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-023
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-023', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Cómo se denominan a las palabras que ejercen el mismo oficio que un nombre?', 'Media', 639)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-023', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los Pronombre".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-023-OP-A', 'COLMIL-LEN-023', 'A', 'Preposición', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-023-OP-B', 'COLMIL-LEN-023', 'B', 'Son: Coordinantes y subordinantes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-023-OP-C', 'COLMIL-LEN-023', 'C', 'Sustantivo colectivo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-023-OP-D', 'COLMIL-LEN-023', 'D', 'Los Pronombre', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-024
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-024', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cuáles son las funciones del lenguaje?', 'Media', 640)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-024', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El lenguaje tiene seis funciones: función emotiva o expresiva, función conativa o apelativa, función referencial, función metalingüística, función fática, función poética.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-024-OP-A', 'COLMIL-LEN-024', 'A', 'Se utilizan para expresar: un consejo, un ruego o petición, un mandato o una orden, una prohibición o negativa.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-024-OP-B', 'COLMIL-LEN-024', 'B', 'Separa dos párrafos distintos de contenidos diferentes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-024-OP-C', 'COLMIL-LEN-024', 'C', 'Se interesa en la historia de la lengua, y estudia su evolución.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-024-OP-D', 'COLMIL-LEN-024', 'D', 'El lenguaje tiene seis funciones: función emotiva o expresiva, función conativa o apelativa, función referencial, función metalingüística, función fática, función poética.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-025
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-025', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué estudia la gramática?', 'Media', 641)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-025', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El estudio de las reglas y principios que gobiernan el uso de las lenguas.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-025-OP-A', 'COLMIL-LEN-025', 'A', 'El estudio de las reglas y principios que gobiernan el uso de las lenguas.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-025-OP-B', 'COLMIL-LEN-025', 'B', 'Palabras compuestas y palabras simples.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-025-OP-C', 'COLMIL-LEN-025', 'C', 'Son palabras con significado contrario/opuesto y escritura diferente.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-025-OP-D', 'COLMIL-LEN-025', 'D', 'Variedad de una lengua que se habla en un territorio determinado.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-026
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-026', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cómo se llama la categoría gramatical que funciona como núcleo del predicado e indica proceso, estado o acción?', 'Media', 642)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-026', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El verbo".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-026-OP-A', 'COLMIL-LEN-026', 'A', 'Son las que afirman o niegan.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-026-OP-B', 'COLMIL-LEN-026', 'B', 'El verbo', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-026-OP-C', 'COLMIL-LEN-026', 'C', 'El Emisor.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-026-OP-D', 'COLMIL-LEN-026', 'D', 'Concluye un texto.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-027
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-027', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Cómo se llama la categoría gramatical que califica, determina al sustantivo y concuerda en género y número?', 'Media', 643)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-027', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los adjetivos".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-027-OP-A', 'COLMIL-LEN-027', 'A', 'Los Pronombre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-027-OP-B', 'COLMIL-LEN-027', 'B', 'Conjunción', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-027-OP-C', 'COLMIL-LEN-027', 'C', 'Los adjetivos', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-027-OP-D', 'COLMIL-LEN-027', 'D', 'Modo subjuntivo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-028
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-028', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cómo están integradas las oraciones compuestas?', 'Media', 644)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-028', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Por dos o más proposiciones.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-028-OP-A', 'COLMIL-LEN-028', 'A', 'Es divertir y enseñar.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-028-OP-B', 'COLMIL-LEN-028', 'B', 'Por dos o más proposiciones.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-028-OP-C', 'COLMIL-LEN-028', 'C', 'Antónimas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-028-OP-D', 'COLMIL-LEN-028', 'D', 'Compuestas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-029
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-029', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Cómo se llama la mayor fuerza o intensidad con la que pronunciamos una sílaba en una palabra?', 'Media', 645)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-029', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sílaba Tónica".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-029-OP-A', 'COLMIL-LEN-029', 'A', 'Los corchetes', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-029-OP-B', 'COLMIL-LEN-029', 'B', 'Triptongo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-029-OP-C', 'COLMIL-LEN-029', 'C', 'Sílaba Tónica', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-029-OP-D', 'COLMIL-LEN-029', 'D', 'Los dos puntos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-030
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-030', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿En que se clasifican las palabras, dependiendo de la sílaba en la que se acentúan?', 'Media', 646)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-030', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-030-OP-A', 'COLMIL-LEN-030', 'A', 'Esdrújulas y sobreesdrújulas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-030-OP-B', 'COLMIL-LEN-030', 'B', 'Monosílaba, bisílaba, trisílaba y polisílaba.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-030-OP-C', 'COLMIL-LEN-030', 'C', 'Mala ubicación de los signos de puntuación', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-030-OP-D', 'COLMIL-LEN-030', 'D', 'Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-031
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-031', 'colmil', 'tema_colmil_morfolog_a_y_formaci_n_de_palabras', '¿Qué estudia la morfología?', 'Media', 647)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-031', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la ciencia que describe y clasifica a las palabras recurriendo al monema.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-031-OP-A', 'COLMIL-LEN-031', 'A', 'Porque el lexema sufre una modificación total o parcial', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-031-OP-B', 'COLMIL-LEN-031', 'B', 'Afijo que se añade al final de una palabra para formar una palabra derivada.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-031-OP-C', 'COLMIL-LEN-031', 'C', 'Es la ciencia que describe y clasifica a las palabras recurriendo al monema.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-031-OP-D', 'COLMIL-LEN-031', 'D', 'Afijo que se añade al comienzo de una palabra para formar una palabra derivada.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-032
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-032', 'colmil', 'tema_colmil_morfolog_a_y_formaci_n_de_palabras', '¿Cómo se clasifican los morfemas?', 'Media', 648)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-032', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Independientes y dependientes (flexiones y afijos)".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-032-OP-A', 'COLMIL-LEN-032', 'A', 'Independientes y dependientes (flexiones y afijos)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-032-OP-B', 'COLMIL-LEN-032', 'B', 'Es la ciencia que describe y clasifica a las palabras recurriendo al monema.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-032-OP-C', 'COLMIL-LEN-032', 'C', 'Para modificar el significado de una palabra y eso permite crear nuevas palabras.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-032-OP-D', 'COLMIL-LEN-032', 'D', 'Porque el lexema sufre una modificación total o parcial', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-033
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-033', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Dónde se encuentra el ruido fisiológico?', 'Media', 649)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-033', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es cualquier problema fisiológico, que sea en el cuerpo del receptor o emisor, que interfiera con la comunicación.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-033-OP-A', 'COLMIL-LEN-033', 'A', 'Función emotiva, sintomática o expresiva. (Según funciones del lenguaje) Es quien habla y codifica el mensaje. (Dentro de un proceso comunicativo)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-033-OP-B', 'COLMIL-LEN-033', 'B', 'La crítica periodística cumple tres funciones simultáneas: informa, orienta y educa a los lectores.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-033-OP-C', 'COLMIL-LEN-033', 'C', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-033-OP-D', 'COLMIL-LEN-033', 'D', 'Es cualquier problema fisiológico, que sea en el cuerpo del receptor o emisor, que interfiera con la comunicación.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-034
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-034', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Quién es el codificador?', 'Media', 650)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-034', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El Emisor.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-034-OP-A', 'COLMIL-LEN-034', 'A', 'Función poética o estética.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-034-OP-B', 'COLMIL-LEN-034', 'B', 'Ruido fisiológico', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-034-OP-C', 'COLMIL-LEN-034', 'C', 'El Emisor.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-034-OP-D', 'COLMIL-LEN-034', 'D', 'Es el ruido.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-035
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-035', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es el código?', 'Media', 651)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-035', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-035-OP-A', 'COLMIL-LEN-035', 'A', 'Es aquel que representa algún episodio o conflicto de la vida de los seres humanos por medio del diálogo de los personajes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-035-OP-B', 'COLMIL-LEN-035', 'B', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-035-OP-C', 'COLMIL-LEN-035', 'C', 'Género literario constituido por las obras que se caracterizan por expresar sentimientos y emociones profundas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-035-OP-D', 'COLMIL-LEN-035', 'D', 'Expresar el punto de vista de quién escribe, que interpreta y comenta la realidad, evalúa las circunstancias en que se han producido los hechos, y expresa juicios sobre los motivos y sobre las consecuencias que puedan derivarse de ellas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-036
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-036', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es el mensaje?', 'Media', 652)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-036', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es lo que se quiere transmitir, la información.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-036-OP-A', 'COLMIL-LEN-036', 'A', 'Significado claro y directo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-036-OP-B', 'COLMIL-LEN-036', 'B', 'Es lo que se quiere transmitir, la información.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-036-OP-C', 'COLMIL-LEN-036', 'C', 'Son palabras que derivan de otra palabra conocida como primitiva.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-036-OP-D', 'COLMIL-LEN-036', 'D', 'Es destacar, resaltar las ideas o palabras esenciales de un texto.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-037
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-037', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Qué es un sustantivo?', 'Media', 653)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-037', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El que nombra o designa: personas, animas, cosas, pensamientos, sentimientos, alimentos e ideales.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-037-OP-A', 'COLMIL-LEN-037', 'A', 'El que nombra o designa: personas, animas, cosas, pensamientos, sentimientos, alimentos e ideales.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-037-OP-B', 'COLMIL-LEN-037', 'B', 'Cuando la acción la realizan varias personas y ellos mismos se benefician recíprocamente.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-037-OP-C', 'COLMIL-LEN-037', 'C', 'Existen 12 clases de sustantivo: primitivas, derivadas, simples, compuestas, común, propias, concreto, abstracto, contable, incontable, individual y colectivas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-037-OP-D', 'COLMIL-LEN-037', 'D', 'Indican si el objeto pertenece a una o varias personas que se llaman poseedores.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-038
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-038', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cómo se llama la ciencia que tiene a la lengua como objeto de estudio?', 'Media', 654)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-038', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Lingüística y antiguamente era la gramática.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-038-OP-A', 'COLMIL-LEN-038', 'A', 'Indicio, icono y símbolo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-038-OP-B', 'COLMIL-LEN-038', 'B', 'Lingüística y antiguamente era la gramática.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-038-OP-C', 'COLMIL-LEN-038', 'C', 'Indica la procedencia geográfica.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-038-OP-D', 'COLMIL-LEN-038', 'D', 'La fonética articulatoria', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-039
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-039', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Cómo se llama el acento que tiene que ver con el cambio de significado en dos palabras con la misma forma?', 'Media', 655)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-039', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Acento diacrítico.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-039-OP-A', 'COLMIL-LEN-039', 'A', 'Acento diacrítico.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-039-OP-B', 'COLMIL-LEN-039', 'B', 'Tilde', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-039-OP-C', 'COLMIL-LEN-039', 'C', 'El guion corto.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-039-OP-D', 'COLMIL-LEN-039', 'D', 'Agudas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-040
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-040', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cuáles son los niveles del signo lingüístico?', 'Media', 656)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-040', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Significante (forma física/escritura) y el significado (definición o imagen)".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-040-OP-A', 'COLMIL-LEN-040', 'A', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-040-OP-B', 'COLMIL-LEN-040', 'B', 'Significante (forma física/escritura) y el significado (definición o imagen)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-040-OP-C', 'COLMIL-LEN-040', 'C', 'Consiste en contar hechos, reales o ficticios, que suceden a los personajes en espacio y tiempo determinado.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-040-OP-D', 'COLMIL-LEN-040', 'D', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-041
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-041', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', 'Cuando hay problemas en el habla del emisor o en el oído del receptor, ejemplo: persona que no oye bien, que no ve bien o que tartamudea ¿Cómo se llama a ese tipo de barrera de comunicación?', 'Media', 657)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-041', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Ruido fisiológico".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-041-OP-A', 'COLMIL-LEN-041', 'A', 'Como interferencias.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-041-OP-B', 'COLMIL-LEN-041', 'B', 'Son las que afirman o niegan.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-041-OP-C', 'COLMIL-LEN-041', 'C', 'Ruido fisiológico', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-041-OP-D', 'COLMIL-LEN-041', 'D', 'Por Ferdinand Saussure', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-042
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-042', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', 'Cuando en el proceso de comunicación participan aparatos electrónicos y eléctricos que interfieran en la claridad del mensaje a ¿Qué tipo de barrera nos referimos?', 'Media', 658)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-042', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Barreras físicas".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-042-OP-A', 'COLMIL-LEN-042', 'A', 'Barreras físicas', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-042-OP-B', 'COLMIL-LEN-042', 'B', 'El Emisor.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-042-OP-C', 'COLMIL-LEN-042', 'C', 'Es el ruido.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-042-OP-D', 'COLMIL-LEN-042', 'D', 'Es el contexto', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-043
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-043', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cómo se llama a la capacidad que el hombre tiene para transmitir sus intenciones, deseos, sentimientos, saberes y experiencias de persona a persona?', 'Media', 659)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-043', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la comunicación Humana a través del lenguaje.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-043-OP-A', 'COLMIL-LEN-043', 'A', 'Son las que afirman o niegan.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-043-OP-B', 'COLMIL-LEN-043', 'B', 'La comunicación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-043-OP-C', 'COLMIL-LEN-043', 'C', 'Por Ferdinand Saussure', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-043-OP-D', 'COLMIL-LEN-043', 'D', 'Es la comunicación Humana a través del lenguaje.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-044
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-044', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿A qué nos referimos cuándo hablamos de un sistema de signos ordenados en un lenguaje que producen información y significación?', 'Media', 660)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-044', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La lengua.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-044-OP-A', 'COLMIL-LEN-044', 'A', 'Antónimas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-044-OP-B', 'COLMIL-LEN-044', 'B', 'Compuestas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-044-OP-C', 'COLMIL-LEN-044', 'C', 'La lengua.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-044-OP-D', 'COLMIL-LEN-044', 'D', 'Indica la procedencia geográfica.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-045
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-045', 'colmil', 'tema_colmil_morfolog_a_y_formaci_n_de_palabras', '¿Cómo se llaman los morfemas que indican número, género, tiempo y persona?', 'Media', 661)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-045', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Morfema flexivo-Desinencias".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-045-OP-A', 'COLMIL-LEN-045', 'A', 'Despectivos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-045-OP-B', 'COLMIL-LEN-045', 'B', 'Morfema flexivo-Desinencias', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-045-OP-C', 'COLMIL-LEN-045', 'C', 'Independientes y dependientes (flexiones y afijos)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-045-OP-D', 'COLMIL-LEN-045', 'D', 'Composición.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-046
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-046', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cómo se llama la ciencia que estudia la función que cumplen los órganos humanos en el lenguaje?', 'Media', 662)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-046', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Fonética".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-046-OP-A', 'COLMIL-LEN-046', 'A', 'Por Ferdinand Saussure', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-046-OP-B', 'COLMIL-LEN-046', 'B', 'Ruido fisiológico', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-046-OP-C', 'COLMIL-LEN-046', 'C', 'Es el contexto', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-046-OP-D', 'COLMIL-LEN-046', 'D', 'Fonética', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-047
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-047', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la lengua?', 'Media', 663)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-047', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un sistema de signos ordenados en un lenguaje que producen información y significación.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-047-OP-A', 'COLMIL-LEN-047', 'A', 'Descriptivo, narrativo, argumentativo, expositivo, dialogado e instructivo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-047-OP-B', 'COLMIL-LEN-047', 'B', 'Es un sistema de signos ordenados en un lenguaje que producen información y significación.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-047-OP-C', 'COLMIL-LEN-047', 'C', 'Es un conjunto de letras orales o escritas que tiene significado.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-047-OP-D', 'COLMIL-LEN-047', 'D', 'Lineal Horizontal, Estructural, de Realce y Lateral.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-048
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-048', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es el lenguaje?', 'Media', 664)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-048', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el sistema a través del cual el hombre o los animales comunican sus sentimientos e ideas.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-048-OP-A', 'COLMIL-LEN-048', 'A', 'Su objetivo es entregar información de actualidad.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-048-OP-B', 'COLMIL-LEN-048', 'B', 'Son: informativo, opinión, interpretativo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-048-OP-C', 'COLMIL-LEN-048', 'C', 'Forma de expresión lingüística habitual, no sujeta a la medida y cadencia del verso.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-048-OP-D', 'COLMIL-LEN-048', 'D', 'Es el sistema a través del cual el hombre o los animales comunican sus sentimientos e ideas.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-049
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-049', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿A qué tipo de comunicación pertenecen los gestos faciales, visuales y movimientos?', 'Media', 665)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-049', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "A la mímica".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-049-OP-A', 'COLMIL-LEN-049', 'A', 'Ruido fisiológico', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-049-OP-B', 'COLMIL-LEN-049', 'B', 'El verbo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-049-OP-C', 'COLMIL-LEN-049', 'C', 'Argumentativo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-049-OP-D', 'COLMIL-LEN-049', 'D', 'A la mímica', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-050
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-050', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cuál es la ciencia que estudia la producción de sonidos, las articulaciones relacionadas con la estructura que intervienen en el proceso de emisión de los sonidos?', 'Media', 666)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-050', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La fonética articulatoria".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-050-OP-A', 'COLMIL-LEN-050', 'A', 'Texto narrativo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-050-OP-B', 'COLMIL-LEN-050', 'B', 'La jerga', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-050-OP-C', 'COLMIL-LEN-050', 'C', 'La fonética articulatoria', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-050-OP-D', 'COLMIL-LEN-050', 'D', 'Del, al', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-051
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-051', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cómo se llama a la ciencia general que estudia los signos?', 'Media', 667)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-051', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La semiología es una ciencia que se encarga del estudio de los signos en la vida social.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-051-OP-A', 'COLMIL-LEN-051', 'A', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-051-OP-B', 'COLMIL-LEN-051', 'B', 'El estudio de las reglas y principios que gobiernan el uso de las lenguas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-051-OP-C', 'COLMIL-LEN-051', 'C', 'La semiología es una ciencia que se encarga del estudio de los signos en la vida social.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-051-OP-D', 'COLMIL-LEN-051', 'D', 'Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-052
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-052', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es un código?', 'Media', 668)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-052', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-052-OP-A', 'COLMIL-LEN-052', 'A', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-052-OP-B', 'COLMIL-LEN-052', 'B', 'Narración popular que cuenta un hecho real o fabuloso adornado con elementos fantásticos o maravillosos del folclore, que en su origen se transmitía de forma oral.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-052-OP-C', 'COLMIL-LEN-052', 'C', 'Abreviatura formada por las letras iniciales de una frase o de una expresión que son normalmente nombres de instituciones, empresas, etc.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-052-OP-D', 'COLMIL-LEN-052', 'D', 'Relato oral o escrito en el que se cuenta algo que ha sucedido realmente, hechos o historias ficticias.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-053
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-053', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la palabra?', 'Media', 669)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-053', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un conjunto de letras orales o escritas que tiene significado.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-053-OP-A', 'COLMIL-LEN-053', 'A', 'Es un conjunto de letras orales o escritas que tiene significado.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-053-OP-B', 'COLMIL-LEN-053', 'B', 'Son: informativo, opinión, interpretativo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-053-OP-C', 'COLMIL-LEN-053', 'C', 'Es el significado o definición comprensiva de un término no directo pero asociado.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-053-OP-D', 'COLMIL-LEN-053', 'D', 'Por dos o más proposiciones.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-054
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-054', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cómo se llama a la interferencia que impide la comunicación eficaz del mensaje?', 'Media', 670)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-054', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Las barreras en el proceso de comunicación.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-054-OP-A', 'COLMIL-LEN-054', 'A', 'Las barreras en el proceso de comunicación.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-054-OP-B', 'COLMIL-LEN-054', 'B', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-054-OP-C', 'COLMIL-LEN-054', 'C', 'Separa dos párrafos distintos de contenidos diferentes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-054-OP-D', 'COLMIL-LEN-054', 'D', 'Es la comunicación Humana a través del lenguaje.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-055
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-055', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cuál es la función primordial del lenguaje?', 'Media', 671)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-055', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La comunicación.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-055-OP-A', 'COLMIL-LEN-055', 'A', 'Barreras físicas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-055-OP-B', 'COLMIL-LEN-055', 'B', 'Fonética', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-055-OP-C', 'COLMIL-LEN-055', 'C', 'Ruido fisiológico', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-055-OP-D', 'COLMIL-LEN-055', 'D', 'La comunicación.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-056
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-056', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué estudia la gramática sincrónica?', 'Media', 672)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-056', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Estudia el conjunto de reglas que rigen a un idioma o lengua en un momento concreto de su evolución.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-056-OP-A', 'COLMIL-LEN-056', 'A', 'Es lo que se quiere transmitir, la información.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-056-OP-B', 'COLMIL-LEN-056', 'B', 'Estudia el conjunto de reglas que rigen a un idioma o lengua en un momento concreto de su evolución.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-056-OP-C', 'COLMIL-LEN-056', 'C', 'Son aquellos en los que, además de informar de un suceso o acontecimiento, el periodista expresa su opinión.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-056-OP-D', 'COLMIL-LEN-056', 'D', 'Actividad que consiste en construir, descifrar e interpretar el significado de cualquier tipo de signo que nos proporciona conocimiento.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-057
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-057', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cuál es la función de la gramática diacrónica?', 'Media', 673)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-057', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Se interesa en la historia de la lengua, y estudia su evolución.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-057-OP-A', 'COLMIL-LEN-057', 'A', 'La crítica periodística cumple tres funciones simultáneas: informa, orienta y educa a los lectores.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-057-OP-B', 'COLMIL-LEN-057', 'B', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-057-OP-C', 'COLMIL-LEN-057', 'C', 'Son oraciones excluyentes que son separadas por la conjunción disyuntiva', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-057-OP-D', 'COLMIL-LEN-057', 'D', 'Se interesa en la historia de la lengua, y estudia su evolución.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-058
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-058', 'colmil', 'tema_colmil_sem_ntica_y_vicios_de_dicci_n', '¿Cuáles son las partes de la gramática?', 'Media', 674)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-058', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Fonética, fonología, morfología, sintaxis y semántica.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-058-OP-A', 'COLMIL-LEN-058', 'A', 'Palabras con significado parecido o igual con una escritura diferente.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-058-OP-B', 'COLMIL-LEN-058', 'B', 'Palabras con significado y escritura diferente pero con un sonido igual.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-058-OP-C', 'COLMIL-LEN-058', 'C', 'Palabras con significado contrario, opuesto y diferente escritura.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-058-OP-D', 'COLMIL-LEN-058', 'D', 'Fonética, fonología, morfología, sintaxis y semántica.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-059
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-059', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué estudia la fonética?', 'Media', 675)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-059', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la ciencia que estudia cómo se producen y se perciben los sonidos de una lengua.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-059-OP-A', 'COLMIL-LEN-059', 'A', 'Es la ciencia que estudia cómo se producen y se perciben los sonidos de una lengua.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-059-OP-B', 'COLMIL-LEN-059', 'B', 'De llaves, de rayas, de números y de letras, diagramas, barras y desarrollo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-059-OP-C', 'COLMIL-LEN-059', 'C', 'El resumen es la exposición breve oral o escrita, de lo esencial de un tema o materia.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-059-OP-D', 'COLMIL-LEN-059', 'D', 'Es lo que se quiere transmitir, la información.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;



END $$;