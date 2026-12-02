-- ============================================================================
-- PARTE 7 de 13: Preguntas COLMIL (150 reactivos)
-- ============================================================================

DO $$
BEGIN




-- Pregunta COLMIL-GEO-388
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-388', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuenca se encuentra y cuál es la longitud de rio Pilcomayo?', 'Media', 451)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-388', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca La Plata Con 700 km".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-388-OP-A', 'COLMIL-GEO-388', 'A', 'Río Guaporé o Iténez', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-388-OP-B', 'COLMIL-GEO-388', 'B', 'En la cuenca La Plata Con 700 km', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-388-OP-C', 'COLMIL-GEO-388', 'C', 'Lago Titicaca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-388-OP-D', 'COLMIL-GEO-388', 'D', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-389
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-389', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuenca se encuentra y cuál es la longitud de rio Pirai?', 'Media', 452)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-389', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca amazónica con 280 km".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-389-OP-A', 'COLMIL-GEO-389', 'A', 'Lago Titicaca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-389-OP-B', 'COLMIL-GEO-389', 'B', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-389-OP-C', 'COLMIL-GEO-389', 'C', 'Nevado Illimani', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-389-OP-D', 'COLMIL-GEO-389', 'D', 'En la cuenca amazónica con 280 km', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-390
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-390', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuenca se encuentra y cuál es la longitud de rio Yacuma?', 'Media', 453)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-390', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca amazónica con 260 km".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-390-OP-A', 'COLMIL-GEO-390', 'A', 'Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-390-OP-B', 'COLMIL-GEO-390', 'B', 'En la cuenca amazónica con 260 km', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-390-OP-C', 'COLMIL-GEO-390', 'C', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-390-OP-D', 'COLMIL-GEO-390', 'D', 'Cuenca del Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-391
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-391', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuenca se encuentra y cuál es la longitud de rio Yata?', 'Media', 454)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-391', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca amazónica con 480 km".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-391-OP-A', 'COLMIL-GEO-391', 'A', 'En la cuenca amazónica con 480 km', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-391-OP-B', 'COLMIL-GEO-391', 'B', 'Cuenca del Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-391-OP-C', 'COLMIL-GEO-391', 'C', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-391-OP-D', 'COLMIL-GEO-391', 'D', '1.098.581 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-392
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-392', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Dónde se encuentra el rio Lauca?', 'Media', 455)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-392', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentra en Potosí y pasa a Chile.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-392-OP-A', 'COLMIL-GEO-392', 'A', 'Nevado Sajama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-392-OP-B', 'COLMIL-GEO-392', 'B', 'Nevado Illimani', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-392-OP-C', 'COLMIL-GEO-392', 'C', 'Salar de Uyuni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-392-OP-D', 'COLMIL-GEO-392', 'D', 'Se encuentra en Potosí y pasa a Chile.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-393
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-393', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué países abarca el imperio incaico?', 'Media', 456)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-393', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Abarca Perú, Bolivia, al norte de Chile, Parte de Ecuador y parte de Argentina. R.Tiene un clima Tropical, clima templado, clima estepario, clima nevado.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-393-OP-A', 'COLMIL-GEO-393', 'A', 'Cuenca del Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-393-OP-B', 'COLMIL-GEO-393', 'B', 'Zona Subandina o Valles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-393-OP-C', 'COLMIL-GEO-393', 'C', 'Abarca Perú, Bolivia, al norte de Chile, Parte de Ecuador y parte de Argentina. R.Tiene un clima Tropical, clima templado, clima estepario, clima nevado.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-393-OP-D', 'COLMIL-GEO-393', 'D', '3.423 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-394
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-394', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿E l 29 de enero de 1826 se clarifico la división política de Bolivia gracias a que presidente?', 'Media', 457)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-394', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "José Antonio de Sucre y Alcala. R.Abarca La Paz, Oruro y Potosí, se subdivide en altiplano del sur.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-394-OP-A', 'COLMIL-GEO-394', 'A', 'Lago Poopó', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-394-OP-B', 'COLMIL-GEO-394', 'B', '1.047 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-394-OP-C', 'COLMIL-GEO-394', 'C', 'José Antonio de Sucre y Alcala. R.Abarca La Paz, Oruro y Potosí, se subdivide en altiplano del sur.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-394-OP-D', 'COLMIL-GEO-394', 'D', 'Serranía de San Simón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-395
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-395', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Dónde nace el rio AMARU MAYU y como es conocido en Bolivia?', 'Media', 458)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-395', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Madre de Dios nace en la cordillera de Villcanota.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-395-OP-A', 'COLMIL-GEO-395', 'A', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-395-OP-B', 'COLMIL-GEO-395', 'B', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-395-OP-C', 'COLMIL-GEO-395', 'C', 'Lago Titicaca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-395-OP-D', 'COLMIL-GEO-395', 'D', 'Madre de Dios nace en la cordillera de Villcanota.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-396
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-396', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Dónde se encuentran las ruinas de Samaipata?', 'Media', 459)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-396', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Las ruinas de Samaipata se encuentra en Santa Cruz.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-396-OP-A', 'COLMIL-GEO-396', 'A', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-396-OP-B', 'COLMIL-GEO-396', 'B', 'Río Mamoré', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-396-OP-C', 'COLMIL-GEO-396', 'C', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-396-OP-D', 'COLMIL-GEO-396', 'D', 'Las ruinas de Samaipata se encuentra en Santa Cruz.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-397
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-397', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué departamentos abarca la amazonia boliviana?', 'Media', 460)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-397', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Abarca Santa Cruz, Beni y Pando.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-397-OP-A', 'COLMIL-GEO-397', 'A', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-397-OP-B', 'COLMIL-GEO-397', 'B', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-397-OP-C', 'COLMIL-GEO-397', 'C', 'Zona de los Llanos u Oriente', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-397-OP-D', 'COLMIL-GEO-397', 'D', 'Abarca Santa Cruz, Beni y Pando.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-398
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-398', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Que se llama el punto tripartito de Bolivia, Perú y Brasil?', 'Media', 461)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-398', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se llama BOLPEBRA, es un límite entre Bolivia, Perú y Brasil.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-398-OP-A', 'COLMIL-GEO-398', 'A', 'Salar de Uyuni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-398-OP-B', 'COLMIL-GEO-398', 'B', 'Se llama BOLPEBRA, es un límite entre Bolivia, Perú y Brasil.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-398-OP-C', 'COLMIL-GEO-398', 'C', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-398-OP-D', 'COLMIL-GEO-398', 'D', '3.423 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-399
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-399', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cómo se llama la reserva más grande d hierro de Bolivia y en qué provincia y departamento se encuentra?', 'Media', 462)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-399', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se llama MUTUN (Santa Cruz, Beni sur)".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-399-OP-A', 'COLMIL-GEO-399', 'A', 'Río Bermejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-399-OP-B', 'COLMIL-GEO-399', 'B', 'Se llama MUTUN (Santa Cruz, Beni sur)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-399-OP-C', 'COLMIL-GEO-399', 'C', 'Serranía de San Simón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-399-OP-D', 'COLMIL-GEO-399', 'D', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-400
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-400', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Indique la principal elevación del departamento de La Paz y altura?', 'Media', 463)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-400', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Illimani con 6.421 mts.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-400-OP-A', 'COLMIL-GEO-400', 'A', '850 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-400-OP-B', 'COLMIL-GEO-400', 'B', 'El Illimani con 6.421 mts.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-400-OP-C', 'COLMIL-GEO-400', 'C', 'Nevado Huayna Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-400-OP-D', 'COLMIL-GEO-400', 'D', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-401
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-401', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En cuántas regiones se divide el Estado Plurinacional de Bolivia y cuáles son?', 'Media', 464)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-401', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se divide en región Andina, Subandina y Llanos.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-401-OP-A', 'COLMIL-GEO-401', 'A', 'Nevado Huayna Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-401-OP-B', 'COLMIL-GEO-401', 'B', 'Se divide en región Andina, Subandina y Llanos.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-401-OP-C', 'COLMIL-GEO-401', 'C', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-401-OP-D', 'COLMIL-GEO-401', 'D', 'Río Beni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-402
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-402', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál es la extensión de la Región Andina y por qué lugares está comprendida?', 'Media', 465)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-402', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tiene una extensión de 37.000 km2 y comprende La Paz, Oruro y Potosí.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-402-OP-A', 'COLMIL-GEO-402', 'A', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-402-OP-B', 'COLMIL-GEO-402', 'B', 'Tiene una extensión de 37.000 km2 y comprende La Paz, Oruro y Potosí.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-402-OP-C', 'COLMIL-GEO-402', 'C', 'Serranía de San Simón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-402-OP-D', 'COLMIL-GEO-402', 'D', '3.423 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-403
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-403', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál es la extensión de la Región Sub-Andina y por qué lugares está comprendida?', 'Media', 466)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-403', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tiene una extensión de 2.500 mts sobre el nivel del mar y tiene un 17% del territorio comprende los Valles y los Yungas.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-403-OP-A', 'COLMIL-GEO-403', 'A', 'Zona de los Llanos u Oriente', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-403-OP-B', 'COLMIL-GEO-403', 'B', 'Zona Andina o Altiplano', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-403-OP-C', 'COLMIL-GEO-403', 'C', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-403-OP-D', 'COLMIL-GEO-403', 'D', 'Tiene una extensión de 2.500 mts sobre el nivel del mar y tiene un 17% del territorio comprende los Valles y los Yungas.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-404
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-404', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál es la extensión de la Región de los Llanos y por qué lugares está comprendida?', 'Media', 467)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-404', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "59% del territorio la más grande región amazónica plántense y el chaco.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-404-OP-A', 'COLMIL-GEO-404', 'A', '59% del territorio la más grande región amazónica plántense y el chaco.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-404-OP-B', 'COLMIL-GEO-404', 'B', 'Cordillera Occidental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-404-OP-C', 'COLMIL-GEO-404', 'C', 'Cuenca del Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-404-OP-D', 'COLMIL-GEO-404', 'D', '1.047 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-405
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-405', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál es el porcentaje en territorio de la Región de la Amazonia y por qué lugares está comprendida?', 'Media', 468)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-405', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "30% del territorio con 824.000 km2 y comprende los departamentos de Santa Cruz, Beni, Pando y parte de Cochabamba.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-405-OP-A', 'COLMIL-GEO-405', 'A', 'Nevado Illimani', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-405-OP-B', 'COLMIL-GEO-405', 'B', 'Nevado Sajama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-405-OP-C', 'COLMIL-GEO-405', 'C', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-405-OP-D', 'COLMIL-GEO-405', 'D', '30% del territorio con 824.000 km2 y comprende los departamentos de Santa Cruz, Beni, Pando y parte de Cochabamba.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-406
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-406', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Indique cuál es el área total de agua del Estado Plurinacional de Bolivia?', 'Media', 469)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-406', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "1098.581 km2, departamentos de Beni, Pando, Santa Cruz, La Paz, Cochabamba.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-406-OP-A', 'COLMIL-GEO-406', 'A', '850 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-406-OP-B', 'COLMIL-GEO-406', 'B', '1098.581 km2, departamentos de Beni, Pando, Santa Cruz, La Paz, Cochabamba.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-406-OP-C', 'COLMIL-GEO-406', 'C', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-406-OP-D', 'COLMIL-GEO-406', 'D', 'Zona Subandina o Valles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-407
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-407', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué institución del Estado está encargada la elaboración de la cartografía Nacional?', 'Media', 470)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-407', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Instituto Geográfico Militar.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-407-OP-A', 'COLMIL-GEO-407', 'A', '1.098.581 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-407-OP-B', 'COLMIL-GEO-407', 'B', 'Zona Andina o Altiplano', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-407-OP-C', 'COLMIL-GEO-407', 'C', 'Instituto Geográfico Militar.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-407-OP-D', 'COLMIL-GEO-407', 'D', 'Serranía de San Simón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-408
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-408', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué lugar habitan los Yuracares?', 'Media', 471)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-408', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Habitan en el departamento de Cochabamba y Beni.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-408-OP-A', 'COLMIL-GEO-408', 'A', 'Habitan en el departamento de Cochabamba y Beni.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-408-OP-B', 'COLMIL-GEO-408', 'B', 'Nevado Huayna Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-408-OP-C', 'COLMIL-GEO-408', 'C', '850 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-408-OP-D', 'COLMIL-GEO-408', 'D', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-409
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-409', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué lugar habitan los Wenahayek?', 'Media', 472)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-409', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Habitan en el departamento de Tarija.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-409-OP-A', 'COLMIL-GEO-409', 'A', 'Habitan en el departamento de Tarija.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-409-OP-B', 'COLMIL-GEO-409', 'B', '1.098.581 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-409-OP-C', 'COLMIL-GEO-409', 'C', 'Río Bermejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-409-OP-D', 'COLMIL-GEO-409', 'D', 'Salar de Uyuni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-410
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-410', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál es el rio más grande del departamento beniano?', 'Media', 473)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-410', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El rio más grande del departamento de Beni, es el Rio Beni.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-410-OP-A', 'COLMIL-GEO-410', 'A', 'Nevado Illimani', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-410-OP-B', 'COLMIL-GEO-410', 'B', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-410-OP-C', 'COLMIL-GEO-410', 'C', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-410-OP-D', 'COLMIL-GEO-410', 'D', 'El rio más grande del departamento de Beni, es el Rio Beni.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-411
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-411', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál es la denominada ciudad fluvial, por donde pasan los ríos Beni y Madre de Dios?', 'Media', 474)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-411', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El departamento de Trinidad.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-411-OP-A', 'COLMIL-GEO-411', 'A', 'Cerro Rico de Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-411-OP-B', 'COLMIL-GEO-411', 'B', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-411-OP-C', 'COLMIL-GEO-411', 'C', 'El departamento de Trinidad.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-411-OP-D', 'COLMIL-GEO-411', 'D', 'Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-412
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-412', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué lugar habitan los moxos?', 'Media', 475)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-412', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Habitan en el departamento de Beni.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-412-OP-A', 'COLMIL-GEO-412', 'A', 'Habitan en el departamento de Beni.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-412-OP-B', 'COLMIL-GEO-412', 'B', 'Río Mamoré', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-412-OP-C', 'COLMIL-GEO-412', 'C', 'Nevado Illimani', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-412-OP-D', 'COLMIL-GEO-412', 'D', 'Zona de los Llanos u Oriente', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-413
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-413', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué lugar habitan los chiquitanos?', 'Media', 476)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-413', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Habitan en el departamento de Santa Cruz.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-413-OP-A', 'COLMIL-GEO-413', 'A', 'Habitan en el departamento de Santa Cruz.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-413-OP-B', 'COLMIL-GEO-413', 'B', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-413-OP-C', 'COLMIL-GEO-413', 'C', 'Cordillera Occidental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-413-OP-D', 'COLMIL-GEO-413', 'D', 'Lago Titicaca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-414
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-414', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿A qué se llamaban las reducciones?', 'Media', 477)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-414', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El termino reducción quiere decir cortar ter reno.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-414-OP-A', 'COLMIL-GEO-414', 'A', 'El termino reducción quiere decir cortar ter reno.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-414-OP-B', 'COLMIL-GEO-414', 'B', 'Lago Titicaca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-414-OP-C', 'COLMIL-GEO-414', 'C', 'Cuenca del Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-414-OP-D', 'COLMIL-GEO-414', 'D', 'Zona Andina o Altiplano', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-415
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-415', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué son los Yungas?', 'Media', 478)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-415', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los yungas es una zona Tropical que se encuentra en la ciudad de La Paz. R.Las zonas agrícolas son: - Zona de los Valles - Zona de los Llanos - Zona Altiplánica. R.Las zonas ganaderas de Bolivia está en los departamentos de Beni, Santa Cruz y Pando.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-415-OP-A', 'COLMIL-GEO-415', 'A', 'Cuenca del Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-415-OP-B', 'COLMIL-GEO-415', 'B', '850 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-415-OP-C', 'COLMIL-GEO-415', 'C', 'Los yungas es una zona Tropical que se encuentra en la ciudad de La Paz. R.Las zonas agrícolas son: - Zona de los Valles - Zona de los Llanos - Zona Altiplánica. R.Las zonas ganaderas de Bolivia está en los departamentos de Beni, Santa Cruz y Pando.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-415-OP-D', 'COLMIL-GEO-415', 'D', 'Salar de Uyuni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-416
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-416', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué significa Acuifero?', 'Media', 479)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-416', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los Acuíferos son bolsones de agua que se encuentran bajo la superficie de l a tierra.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-416-OP-A', 'COLMIL-GEO-416', 'A', 'Río Guaporé o Iténez', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-416-OP-B', 'COLMIL-GEO-416', 'B', 'Los Acuíferos son bolsones de agua que se encuentran bajo la superficie de l a tierra.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-416-OP-C', 'COLMIL-GEO-416', 'C', 'Lago Poopó', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-416-OP-D', 'COLMIL-GEO-416', 'D', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-417
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-417', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Dónde se encuentra el acuífero Guarani?', 'Media', 480)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-417', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El acuífero guaraní se encuentra en las regiones de Tarija, Chuquisaca y Santa Cruz.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-417-OP-A', 'COLMIL-GEO-417', 'A', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-417-OP-B', 'COLMIL-GEO-417', 'B', 'El acuífero guaraní se encuentra en las regiones de Tarija, Chuquisaca y Santa Cruz.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-417-OP-C', 'COLMIL-GEO-417', 'C', 'Río Mamoré', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-417-OP-D', 'COLMIL-GEO-417', 'D', 'Río Beni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-418
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-418', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Dónde se encuentra Misicuni?', 'Media', 481)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-418', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El misicuni se encuentra en el departamento de Cochabamba.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-418-OP-A', 'COLMIL-GEO-418', 'A', 'El misicuni se encuentra en el departamento de Cochabamba.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-418-OP-B', 'COLMIL-GEO-418', 'B', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-418-OP-C', 'COLMIL-GEO-418', 'C', '2.363.769 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-418-OP-D', 'COLMIL-GEO-418', 'D', '1.098.581 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-419
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-419', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuáles son las provinci as del departamento de Tarija?', 'Media', 482)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-419', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El departamento de Tarija cuenta con 6 provincias.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-419-OP-A', 'COLMIL-GEO-419', 'A', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-419-OP-B', 'COLMIL-GEO-419', 'B', 'El departamento de Tarija cuenta con 6 provincias.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-419-OP-C', 'COLMIL-GEO-419', 'C', 'Cerro Rico de Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-419-OP-D', 'COLMIL-GEO-419', 'D', 'Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-420
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-420', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué ríos pasan por Tarija y se dirigen a la Hoya del Plata?', 'Media', 483)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-420', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Rio Pilcomayo, Rio Bermejo y el Rio Guadalquivir.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-420-OP-A', 'COLMIL-GEO-420', 'A', '850 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-420-OP-B', 'COLMIL-GEO-420', 'B', 'Nevado Huayna Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-420-OP-C', 'COLMIL-GEO-420', 'C', 'Río Beni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-420-OP-D', 'COLMIL-GEO-420', 'D', 'El Rio Pilcomayo, Rio Bermejo y el Rio Guadalquivir.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-421
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-421', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué departamento existen temperaturas extremas en Bolivia?', 'Media', 484)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-421', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En los departamentos de Potosí y Pando.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-421-OP-A', 'COLMIL-GEO-421', 'A', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-421-OP-B', 'COLMIL-GEO-421', 'B', '850 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-421-OP-C', 'COLMIL-GEO-421', 'C', 'En los departamentos de Potosí y Pando.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-421-OP-D', 'COLMIL-GEO-421', 'D', 'Nevado Huayna Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-422
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-422', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál es el departamento que tiene en menor número de provincias?', 'Media', 485)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-422', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El departamento de Pando.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-422-OP-A', 'COLMIL-GEO-422', 'A', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-422-OP-B', 'COLMIL-GEO-422', 'B', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-422-OP-C', 'COLMIL-GEO-422', 'C', '1.047 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-422-OP-D', 'COLMIL-GEO-422', 'D', 'El departamento de Pando.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-423
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-423', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuáles son los ríos principales de la cuenca del Plata?', 'Media', 486)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-423', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El pantanal boliviano se encuen tra en el departamento de Beni.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-423-OP-A', 'COLMIL-GEO-423', 'A', 'Nevado Sajama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-423-OP-B', 'COLMIL-GEO-423', 'B', 'Cordillera Occidental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-423-OP-C', 'COLMIL-GEO-423', 'C', 'El pantanal boliviano se encuen tra en el departamento de Beni.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-423-OP-D', 'COLMIL-GEO-423', 'D', 'Río Guaporé o Iténez', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-424
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-424', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué región se encuentra El Bala?', 'Media', 487)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-424', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentra en la ciudad de La Paz.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-424-OP-A', 'COLMIL-GEO-424', 'A', 'Nevado Sajama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-424-OP-B', 'COLMIL-GEO-424', 'B', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-424-OP-C', 'COLMIL-GEO-424', 'C', 'Zona Subandina o Valles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-424-OP-D', 'COLMIL-GEO-424', 'D', 'Se encuentra en la ciudad de La Paz.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-425
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-425', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué minerales son explotados en el departamento de Potosí?', 'Media', 488)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-425', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Minerales como: La Plata, el Estaño, el Wólfram.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-425-OP-A', 'COLMIL-GEO-425', 'A', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-425-OP-B', 'COLMIL-GEO-425', 'B', 'Minerales como: La Plata, el Estaño, el Wólfram.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-425-OP-C', 'COLMIL-GEO-425', 'C', '3.423 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-425-OP-D', 'COLMIL-GEO-425', 'D', 'Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-426
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-426', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué departamento quedan las po blaciones de Cotagaita, Betanzos y Colquechaca?', 'Media', 489)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-426', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En el departamento de Potosí.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-426-OP-A', 'COLMIL-GEO-426', 'A', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-426-OP-B', 'COLMIL-GEO-426', 'B', 'En el departamento de Potosí.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-426-OP-C', 'COLMIL-GEO-426', 'C', 'Río Mamoré', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-426-OP-D', 'COLMIL-GEO-426', 'D', 'Cerro Rico de Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-427
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-427', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué otro nombre tiene el cerro de Potosí?', 'Media', 490)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-427', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es conocido también como Sumaj Orko.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-427-OP-A', 'COLMIL-GEO-427', 'A', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-427-OP-B', 'COLMIL-GEO-427', 'B', 'Es conocido también como Sumaj Orko.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-427-OP-C', 'COLMIL-GEO-427', 'C', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-427-OP-D', 'COLMIL-GEO-427', 'D', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-428
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-428', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Dónde se encuentra la Mina Portugalete?', 'Media', 491)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-428', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentra en Atocha - Potosí.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-428-OP-A', 'COLMIL-GEO-428', 'A', 'Nevado Sajama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-428-OP-B', 'COLMIL-GEO-428', 'B', 'Lago Poopó', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-428-OP-C', 'COLMIL-GEO-428', 'C', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-428-OP-D', 'COLMIL-GEO-428', 'D', 'Se encuentra en Atocha - Potosí.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-429
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-429', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Dónde se encuen tra la Laguna de Gaiba?', 'Media', 492)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-429', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentra en el departamento de Santa Cruz.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-429-OP-A', 'COLMIL-GEO-429', 'A', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-429-OP-B', 'COLMIL-GEO-429', 'B', 'Salar de Uyuni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-429-OP-C', 'COLMIL-GEO-429', 'C', 'Se encuentra en el departamento de Santa Cruz.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-429-OP-D', 'COLMIL-GEO-429', 'D', 'Cuenca del Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-430
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-430', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Dónde está situada la laguna de Tarapacaya?', 'Media', 493)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-430', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentra en el departamento de Potosí.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-430-OP-A', 'COLMIL-GEO-430', 'A', '3.423 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-430-OP-B', 'COLMIL-GEO-430', 'B', 'Río Bermejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-430-OP-C', 'COLMIL-GEO-430', 'C', 'Se encuentra en el departamento de Potosí.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-430-OP-D', 'COLMIL-GEO-430', 'D', 'Cerro Rico de Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-431
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-431', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Quiénes fueron los primitivos habitantes de estas tierras mineras de Oruro en las márgenes del rio Desaguadero y el Lago Poopo?', 'Media', 494)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-431', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los primeros habitantes fueron los Viscachanis.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-431-OP-A', 'COLMIL-GEO-431', 'A', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-431-OP-B', 'COLMIL-GEO-431', 'B', 'Nevado Huayna Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-431-OP-C', 'COLMIL-GEO-431', 'C', 'Los primeros habitantes fueron los Viscachanis.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-431-OP-D', 'COLMIL-GEO-431', 'D', 'Cuenca del Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-432
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-432', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Dónde queda el rio Tagarete?', 'Media', 495)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-432', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Que da en el departamento de Oruro.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-432-OP-A', 'COLMIL-GEO-432', 'A', 'Cerro Rico de Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-432-OP-B', 'COLMIL-GEO-432', 'B', '1.098.581 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-432-OP-C', 'COLMIL-GEO-432', 'C', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-432-OP-D', 'COLMIL-GEO-432', 'D', 'Que da en el departamento de Oruro.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-433
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-433', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué lago está situado cerca de la ciudad de Cochabamba?', 'Media', 496)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-433', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El lago de La Angostura.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-433-OP-A', 'COLMIL-GEO-433', 'A', 'Cordillera Oriental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-433-OP-B', 'COLMIL-GEO-433', 'B', 'El lago de La Angostura.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-433-OP-C', 'COLMIL-GEO-433', 'C', 'Río Bermejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-433-OP-D', 'COLMIL-GEO-433', 'D', 'Lago Titicaca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-434
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-434', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál es depar tamento que tiene más provincias?', 'Media', 497)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-434', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es el departamento de La Paz. R.El Rio Paraguay, el Rio Pilcomayo, el Rio Bermejo y el Rio Guadalquivir".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-434-OP-A', 'COLMIL-GEO-434', 'A', 'Es el departamento de La Paz. R.El Rio Paraguay, el Rio Pilcomayo, el Rio Bermejo y el Rio Guadalquivir', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-434-OP-B', 'COLMIL-GEO-434', 'B', 'Zona Andina o Altiplano', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-434-OP-C', 'COLMIL-GEO-434', 'C', 'Salar de Uyuni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-434-OP-D', 'COLMIL-GEO-434', 'D', 'Nevado Illimani', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-435
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-435', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuáles son los ríos principales de la cuenca del Amazonas?', 'Media', 498)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-435', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los principales ríos son el Rio Madera, Rio Mamore y el Rio Madre de Dios.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-435-OP-A', 'COLMIL-GEO-435', 'A', 'Cuenca del Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-435-OP-B', 'COLMIL-GEO-435', 'B', 'Los principales ríos son el Rio Madera, Rio Mamore y el Rio Madre de Dios.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-435-OP-C', 'COLMIL-GEO-435', 'C', 'Río Guaporé o Iténez', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-435-OP-D', 'COLMIL-GEO-435', 'D', '1.098.581 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-436
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-436', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuáles son los principales lagos que se encuentran en el altiplano Boliviano?', 'Media', 499)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-436', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los principales lagos son Titicaca, Lago Poopó y Lago Urus.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-436-OP-A', 'COLMIL-GEO-436', 'A', 'Los principales lagos son Titicaca, Lago Poopó y Lago Urus.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-436-OP-B', 'COLMIL-GEO-436', 'B', 'Zona Andina o Altiplano', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-436-OP-C', 'COLMIL-GEO-436', 'C', 'Salar de Uyuni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-436-OP-D', 'COLMIL-GEO-436', 'D', '2.363.769 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-437
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-437', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál es la superficie del lago Titicaca en la parte boliviana?', 'Media', 500)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-437', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La superficie del lago Titicaca es de 8.372 km2.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-437-OP-A', 'COLMIL-GEO-437', 'A', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-437-OP-B', 'COLMIL-GEO-437', 'B', 'Cordillera Occidental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-437-OP-C', 'COLMIL-GEO-437', 'C', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-437-OP-D', 'COLMIL-GEO-437', 'D', 'La superficie del lago Titicaca es de 8.372 km2.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-438
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-438', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál era la extensión del Departamento del Litoral?', 'Media', 501)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-438', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El litoral tenía una extensión de 120.000 km2.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-438-OP-A', 'COLMIL-GEO-438', 'A', 'Nevado Huayna Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-438-OP-B', 'COLMIL-GEO-438', 'B', 'Río Guaporé o Iténez', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-438-OP-C', 'COLMIL-GEO-438', 'C', 'Río Bermejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-438-OP-D', 'COLMIL-GEO-438', 'D', 'El litoral tenía una extensión de 120.000 km2.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-439
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-439', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuantos Kms2 de territorio patrio se perdieron en la Guerra del Acre?', 'Media', 502)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-439', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se perdieron 439.700 km2".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-439-OP-A', 'COLMIL-GEO-439', 'A', 'Cuenca del Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-439-OP-B', 'COLMIL-GEO-439', 'B', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-439-OP-C', 'COLMIL-GEO-439', 'C', '2.363.769 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-439-OP-D', 'COLMIL-GEO-439', 'D', 'Se perdieron 439.700 km2', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-440
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-440', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué primitivos selváticos poblaban antiguamente las regiones benianas?', 'Media', 503)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-440', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Habitaban los Cabineños - Moseteñez.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-440-OP-A', 'COLMIL-GEO-440', 'A', 'Habitaban los Cabineños - Moseteñez.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-440-OP-B', 'COLMIL-GEO-440', 'B', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-440-OP-C', 'COLMIL-GEO-440', 'C', 'Zona Subandina o Valles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-440-OP-D', 'COLMIL-GEO-440', 'D', 'Nevado Illimani', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-441
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-441', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué población indígena habita en las cercanías de la ciudad de Chuquisaca?', 'Media', 504)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-441', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Habitan los Tinkus.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-441-OP-A', 'COLMIL-GEO-441', 'A', 'Cuenca del Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-441-OP-B', 'COLMIL-GEO-441', 'B', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-441-OP-C', 'COLMIL-GEO-441', 'C', 'Habitan los Tinkus.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-441-OP-D', 'COLMIL-GEO-441', 'D', 'Río Mamoré', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-442
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-442', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué superficie tiene el Departamento de Chuquisaca?', 'Media', 505)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-442', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tiene una superficie de".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-442-OP-A', 'COLMIL-GEO-442', 'A', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-442-OP-B', 'COLMIL-GEO-442', 'B', 'Lago Poopó', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-442-OP-C', 'COLMIL-GEO-442', 'C', 'Tiene una superficie de', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-442-OP-D', 'COLMIL-GEO-442', 'D', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-443
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-443', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿A qué ciudad se la denomina la ciudad de los cuatro nombres?', 'Media', 506)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-443', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se lo denomina al departamento de Chuquisaca.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-443-OP-A', 'COLMIL-GEO-443', 'A', 'Zona de los Llanos u Oriente', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-443-OP-B', 'COLMIL-GEO-443', 'B', 'Cuenca del Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-443-OP-C', 'COLMIL-GEO-443', 'C', 'Río Mamoré', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-443-OP-D', 'COLMIL-GEO-443', 'D', 'Se lo denomina al departamento de Chuquisaca.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-444
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-444', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuáles son los cerros custodios de la capital?', 'Media', 507)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-444', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Cerro Churuquella, Cerro Chuquisaca, Cerro Oropeza y Cerro Sucre.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-444-OP-A', 'COLMIL-GEO-444', 'A', 'Lago Titicaca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-444-OP-B', 'COLMIL-GEO-444', 'B', '3.423 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-444-OP-C', 'COLMIL-GEO-444', 'C', 'El Cerro Churuquella, Cerro Chuquisaca, Cerro Oropeza y Cerro Sucre.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-444-OP-D', 'COLMIL-GEO-444', 'D', 'Cuenca del Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-445
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-445', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué superficie tiene el departamento de Cochabamba?', 'Media', 508)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-445', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Cochabamba tiene una superficie de 55.631 km2.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-445-OP-A', 'COLMIL-GEO-445', 'A', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-445-OP-B', 'COLMIL-GEO-445', 'B', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-445-OP-C', 'COLMIL-GEO-445', 'C', 'Serranía de San Simón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-445-OP-D', 'COLMIL-GEO-445', 'D', 'Cochabamba tiene una superficie de 55.631 km2.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-446
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-446', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál es la extensión de su superficie del Departamento de Santa Cruz?', 'Media', 509)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-446', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Santa Cruz tiene una superficie de 370.621 km2.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-446-OP-A', 'COLMIL-GEO-446', 'A', 'Cuenca del Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-446-OP-B', 'COLMIL-GEO-446', 'B', '2.363.769 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-446-OP-C', 'COLMIL-GEO-446', 'C', 'Santa Cruz tiene una superficie de 370.621 km2.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-446-OP-D', 'COLMIL-GEO-446', 'D', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-447
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-447', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En la provincia o´ Connor se encuentra un poblado conocido como el poblado de los 4 nombres cual es este poblado?', 'Media', 510)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-447', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El poblado de Villa de San Bernardo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-447-OP-A', 'COLMIL-GEO-447', 'A', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-447-OP-B', 'COLMIL-GEO-447', 'B', 'El poblado de Villa de San Bernardo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-447-OP-C', 'COLMIL-GEO-447', 'C', '2.363.769 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-447-OP-D', 'COLMIL-GEO-447', 'D', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-448
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-448', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál es la altitud nivel medio del mar de la ciudad de Tarija?', 'Media', 511)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-448', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La altitud es 1.876 mts. Sobre el nivel del mar.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-448-OP-A', 'COLMIL-GEO-448', 'A', '1.047 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-448-OP-B', 'COLMIL-GEO-448', 'B', 'La altitud es 1.876 mts. Sobre el nivel del mar.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-448-OP-C', 'COLMIL-GEO-448', 'C', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-448-OP-D', 'COLMIL-GEO-448', 'D', 'Zona Subandina o Valles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-449
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-449', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué afluentes recibe el Rio Madre de Dios?', 'Media', 512)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-449', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Rio Manu, Rio Inanbari.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-449-OP-A', 'COLMIL-GEO-449', 'A', '1.047 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-449-OP-B', 'COLMIL-GEO-449', 'B', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-449-OP-C', 'COLMIL-GEO-449', 'C', 'Cerro Rico de Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-449-OP-D', 'COLMIL-GEO-449', 'D', 'Rio Manu, Rio Inanbari.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-450
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-450', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuántas provincias, municipios y cantones tiene el Departamento de La Paz?', 'Media', 513)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-450', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El departamento de La Paz cuenta con 20 provincias.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-450-OP-A', 'COLMIL-GEO-450', 'A', 'Nevado Huayna Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-450-OP-B', 'COLMIL-GEO-450', 'B', 'Zona Subandina o Valles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-450-OP-C', 'COLMIL-GEO-450', 'C', 'El departamento de La Paz cuenta con 20 provincias.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-450-OP-D', 'COLMIL-GEO-450', 'D', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-451
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-451', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Indique usted cual es la extensión total de territorio perdido?', 'Media', 514)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-451', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Una extensión de".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-451-OP-A', 'COLMIL-GEO-451', 'A', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-451-OP-B', 'COLMIL-GEO-451', 'B', 'Zona Andina o Altiplano', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-451-OP-C', 'COLMIL-GEO-451', 'C', 'Una extensión de', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-451-OP-D', 'COLMIL-GEO-451', 'D', 'Nevado Illimani', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-452
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-452', 'colmil', 'tema_colmil_geograf_a_de_bolivia', 'En el gobierno de Melgarejo ¿Cuántos kilómetros de territorio se entregaron al Brasil?', 'Media', 515)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-452', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se entregaron 50.730 km2.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-452-OP-A', 'COLMIL-GEO-452', 'A', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-452-OP-B', 'COLMIL-GEO-452', 'B', 'Se entregaron 50.730 km2.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-452-OP-C', 'COLMIL-GEO-452', 'C', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-452-OP-D', 'COLMIL-GEO-452', 'D', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-453
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-453', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál es la montaña más alta del departamento de La Paz?', 'Media', 516)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-453', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La montaña Illimani.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-453-OP-A', 'COLMIL-GEO-453', 'A', 'Nevado Sajama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-453-OP-B', 'COLMIL-GEO-453', 'B', 'La montaña Illimani.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-453-OP-C', 'COLMIL-GEO-453', 'C', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-453-OP-D', 'COLMIL-GEO-453', 'D', 'Cuenca del Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-454
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-454', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué fecha declaro la UNESCO, a la ciudad de Sucre patrimonio cultural de la humanidad?', 'Media', 517)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-454', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La UNESCO declaro a Chuquisaca como patrimonio cultural de la humanidad el 13 de diciembre de".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-454-OP-A', 'COLMIL-GEO-454', 'A', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-454-OP-B', 'COLMIL-GEO-454', 'B', 'La UNESCO declaro a Chuquisaca como patrimonio cultural de la humanidad el 13 de diciembre de', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-454-OP-C', 'COLMIL-GEO-454', 'C', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-454-OP-D', 'COLMIL-GEO-454', 'D', 'Lago Poopó', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;

  -- Asegurar Tema: Geografía Universal y Física
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_geograf_a_universal_y_f_sica', 'area_geografia_colmil', 'Geografía Universal y Física')
  ON CONFLICT (id) DO NOTHING;





-- Pregunta COLMIL-GEO-455
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-455', 'colmil', 'tema_colmil_geograf_a_universal_y_f_sica', '146. ¿Sucre la capital de Bolivia se encuentra a que altura sobre el nivel del mar?', 'Media', 518)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-455', '🍎 Piensa con manzanas: En Geografía Universal y Física, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Sucre se encuentra a 2.790 mts sobre el nivel del mar.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-455-OP-A', 'COLMIL-GEO-455', 'A', 'Sucre se encuentra a 2.790 mts sobre el nivel del mar.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-455-OP-B', 'COLMIL-GEO-455', 'B', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-455-OP-C', 'COLMIL-GEO-455', 'C', 'Zona de los Llanos u Oriente', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-455-OP-D', 'COLMIL-GEO-455', 'D', '1.047 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-456
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-456', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál es la capital llamada “perla del Acre”?', 'Media', 519)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-456', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Ese nombre recibe el departamento de Cobija.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-456-OP-A', 'COLMIL-GEO-456', 'A', 'Ese nombre recibe el departamento de Cobija.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-456-OP-B', 'COLMIL-GEO-456', 'B', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-456-OP-C', 'COLMIL-GEO-456', 'C', '1.047 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-456-OP-D', 'COLMIL-GEO-456', 'D', '2.363.769 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-457
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-457', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Mencione los actuales límites de Bolivia con el Brasil?', 'Media', 520)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-457', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Comienza en Bolpebra sigue por el Rio Acre, Rio Chipamanu, Rio Abuna, Rio Madera, Rio Beni y Rio Mamore.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-457-OP-A', 'COLMIL-GEO-457', 'A', 'Cordillera Oriental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-457-OP-B', 'COLMIL-GEO-457', 'B', 'Cuenca del Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-457-OP-C', 'COLMIL-GEO-457', 'C', 'Cuenca del Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-457-OP-D', 'COLMIL-GEO-457', 'D', 'Comienza en Bolpebra sigue por el Rio Acre, Rio Chipamanu, Rio Abuna, Rio Madera, Rio Beni y Rio Mamore.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-458
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-458', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Mencione las principales poblaciones limítrofes de Bolivia y el Brasil?', 'Media', 521)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-458', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Cobija, Fortin Nanaw, Villa Bella, San Matias, Puerto Gutierrez.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-458-OP-A', 'COLMIL-GEO-458', 'A', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-458-OP-B', 'COLMIL-GEO-458', 'B', 'Cobija, Fortin Nanaw, Villa Bella, San Matias, Puerto Gutierrez.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-458-OP-C', 'COLMIL-GEO-458', 'C', 'Cordillera Oriental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-458-OP-D', 'COLMIL-GEO-458', 'D', 'Nevado Sajama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-459
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-459', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Identificar los hitos actuales entre Argentina y Bolivia de acuerdo al Tratado Eduardo Diez de Medina – Horacio Carrillo del 9 de Julio de 1925?', 'Media', 522)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-459', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Cerro Zapaleri, Cerro Panizo, Cerro Malpaso, Cerro Bermejo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-459-OP-A', 'COLMIL-GEO-459', 'A', 'Zona Andina o Altiplano', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-459-OP-B', 'COLMIL-GEO-459', 'B', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-459-OP-C', 'COLMIL-GEO-459', 'C', '2.363.769 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-459-OP-D', 'COLMIL-GEO-459', 'D', 'Cerro Zapaleri, Cerro Panizo, Cerro Malpaso, Cerro Bermejo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-460
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-460', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Explique cuando se estableció los límites actuales con el Paraguay?', 'Media', 523)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-460', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Puesto Esmeralda, Puesto la estrella, Cerro Ustariz, Hito Chovereca, hasta bahía negra.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-460-OP-A', 'COLMIL-GEO-460', 'A', 'Zona Andina o Altiplano', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-460-OP-B', 'COLMIL-GEO-460', 'B', '850 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-460-OP-C', 'COLMIL-GEO-460', 'C', 'Puesto Esmeralda, Puesto la estrella, Cerro Ustariz, Hito Chovereca, hasta bahía negra.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-460-OP-D', 'COLMIL-GEO-460', 'D', 'Cuenca del Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-461
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-461', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuáles son los hitos establecidos en los límites actuales con el Paraguay?', 'Media', 524)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-461', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Puesto Esmeralda, Puesto la estrella, Cerro Ustariz, Hito Chovoreca, hasta bahía negra.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-461-OP-A', 'COLMIL-GEO-461', 'A', 'Puesto Esmeralda, Puesto la estrella, Cerro Ustariz, Hito Chovoreca, hasta bahía negra.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-461-OP-B', 'COLMIL-GEO-461', 'B', 'Lago Poopó', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-461-OP-C', 'COLMIL-GEO-461', 'C', '1.098.581 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-461-OP-D', 'COLMIL-GEO-461', 'D', 'Río Beni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-GEO-462
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-462', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál es la importancia de los asentamientos humanos en las fronteras?', 'Media', 525)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-462', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La importancia de los asentamientos humanos en las fronteras era Centrar Soberania.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-462-OP-A', 'COLMIL-GEO-462', 'A', 'La importancia de los asentamientos humanos en las fronteras era Centrar Soberania.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-462-OP-B', 'COLMIL-GEO-462', 'B', 'Cordillera Oriental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-462-OP-C', 'COLMIL-GEO-462', 'C', '1.047 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-462-OP-D', 'COLMIL-GEO-462', 'D', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;



END $$;