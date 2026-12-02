-- ============================================================================
-- PARTE 3 de 6: Preguntas COLMIL (160 reactivos: 321 al 480)
-- ============================================================================

DO $$
BEGIN

-- Pregunta COLMIL-HIS-258
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-258', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Qué se denominaba composición de la sociedad boliviana ha variado con el transcurrir de las historia, en la época de los aymaras y del imperio incaico estaba?', 'Media', 321)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-258', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Mestizaje.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-258-OP-A', 'COLMIL-HIS-258', 'A', 'Batalla del Alto de la Alianza', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-258-OP-B', 'COLMIL-HIS-258', 'B', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-258-OP-C', 'COLMIL-HIS-258', 'C', 'Mariano Melgarejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-258-OP-D', 'COLMIL-HIS-258', 'D', 'El Mestizaje.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-259
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-259', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cómo son los conocidos los grupos de vástagos de las uniones legítimas de los conquistadores con mujeres indígenas?', 'Media', 322)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-259', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Son conocidos como Mestizos.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-259-OP-A', 'COLMIL-HIS-259', 'A', 'Son conocidos como Mestizos.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-259-OP-B', 'COLMIL-HIS-259', 'B', 'Simón Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-259-OP-C', 'COLMIL-HIS-259', 'C', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-259-OP-D', 'COLMIL-HIS-259', 'D', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-260
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-260', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién fue capturado en Vallegrande en el campo de batalla, siendo poco después ejecutado?', 'Media', 323)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-260', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Ernesto Che Guevara.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-260-OP-A', 'COLMIL-HIS-260', 'A', 'Constitución Vitalicia de 1826', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-260-OP-B', 'COLMIL-HIS-260', 'B', 'Ernesto Che Guevara.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-260-OP-C', 'COLMIL-HIS-260', 'C', 'Víctor Paz Estenssoro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-260-OP-D', 'COLMIL-HIS-260', 'D', 'Germán Busch', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-261
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-261', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Cuánto duro el gobierno del presidente Pedro Blanco?', 'Media', 324)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-261', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Duro".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-261-OP-A', 'COLMIL-HIS-261', 'A', 'Duro', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-261-OP-B', 'COLMIL-HIS-261', 'B', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-261-OP-C', 'COLMIL-HIS-261', 'C', 'Manuel Isidoro Belzu', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-261-OP-D', 'COLMIL-HIS-261', 'D', 'Antonio José de Sucre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-262
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-262', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué año se inicia la Batalla de Ingavi?', 'Media', 325)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-262', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La Batalla de Ingavi inicio el 18 de noviembre de 1841.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-262-OP-A', 'COLMIL-HIS-262', 'A', 'República de Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-262-OP-B', 'COLMIL-HIS-262', 'B', 'La Batalla de Ingavi inicio el 18 de noviembre de 1841.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-262-OP-C', 'COLMIL-HIS-262', 'C', 'Combate de Tambillo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-262-OP-D', 'COLMIL-HIS-262', 'D', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-263
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-263', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién fue el héroe de la Revolución Libertaria de la ciudad de Potosí?', 'Media', 326)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-263', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue Bernardo Monteagudo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-263-OP-A', 'COLMIL-HIS-263', 'A', 'Tratado de 1874', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-263-OP-B', 'COLMIL-HIS-263', 'B', 'Real Audiencia de Charcas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-263-OP-C', 'COLMIL-HIS-263', 'C', 'República de Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-263-OP-D', 'COLMIL-HIS-263', 'D', 'Fue Bernardo Monteagudo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-264
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-264', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuándo concluyo la presidencia de Simón Bolívar?', 'Media', 327)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-264', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Concluyo el 29 de diciembre de 1825.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-264-OP-A', 'COLMIL-HIS-264', 'A', 'José Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-264-OP-B', 'COLMIL-HIS-264', 'B', 'Concluyo el 29 de diciembre de 1825.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-264-OP-C', 'COLMIL-HIS-264', 'C', 'Real Audiencia de Charcas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-264-OP-D', 'COLMIL-HIS-264', 'D', 'Manuel Isidoro Belzu', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-265
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-265', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', 'El derrocamiento del presidente Salamanca en plena Guerra del Chaco, en una acción bélica se la denomino:.', 'Media', 328)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-265', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Corralito de Villamontes.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-265-OP-A', 'COLMIL-HIS-265', 'A', 'Gualberto Villarroel', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-265-OP-B', 'COLMIL-HIS-265', 'B', 'Corralito de Villamontes.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-265-OP-C', 'COLMIL-HIS-265', 'C', 'Mariano Melgarejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-265-OP-D', 'COLMIL-HIS-265', 'D', 'Batalla de Boquerón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-266
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-266', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Qué año comenzó la Guerra del Chaco?', 'Media', 329)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-266', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La Guerra del Chaco comenzó el año 1932.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-266-OP-A', 'COLMIL-HIS-266', 'A', 'Germán Busch', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-266-OP-B', 'COLMIL-HIS-266', 'B', 'La Guerra del Chaco comenzó el año 1932.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-266-OP-C', 'COLMIL-HIS-266', 'C', 'Antonio José de Sucre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-266-OP-D', 'COLMIL-HIS-266', 'D', 'Virreinato del Perú', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-267
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-267', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuántas fases se reconocen a lo largo de la Guerra del Chaco:?', 'Media', 330)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-267', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se reconocen 4 fases.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-267-OP-A', 'COLMIL-HIS-267', 'A', 'Mariano Melgarejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-267-OP-B', 'COLMIL-HIS-267', 'B', 'Batalla de Boquerón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-267-OP-C', 'COLMIL-HIS-267', 'C', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-267-OP-D', 'COLMIL-HIS-267', 'D', 'Se reconocen 4 fases.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-268
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-268', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Qué año finalizo su gobierno el presidente José María Linares?', 'Media', 331)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-268', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El gobierno de José María Linares finalizo el año 1861.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-268-OP-A', 'COLMIL-HIS-268', 'A', 'Antonio José de Sucre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-268-OP-B', 'COLMIL-HIS-268', 'B', 'El gobierno de José María Linares finalizo el año 1861.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-268-OP-C', 'COLMIL-HIS-268', 'C', 'Tratado de Petrópolis de 1903', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-268-OP-D', 'COLMIL-HIS-268', 'D', 'Tratado de 1866', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-269
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-269', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuál es el tercer partido político que nació durante la presidencia de Gregorio Pacheco el año 1884 aparte del conservador y demócrata?', 'Media', 332)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-269', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El partido Democrático.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-269-OP-A', 'COLMIL-HIS-269', 'A', 'Germán Busch', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-269-OP-B', 'COLMIL-HIS-269', 'B', 'El partido Democrático.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-269-OP-C', 'COLMIL-HIS-269', 'C', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-269-OP-D', 'COLMIL-HIS-269', 'D', 'La Paz, 16 de julio de 1809', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-270
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-270', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Virreinato de Nueva España, Virreinato de Nueva Granada Virreinato de Rio de la Plata fueron Los dominios españoles en América después de la conquista fueron divididos en 4 virreinatos cual es el cuarto?', 'Media', 333)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-270', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El cuarto Virreinato es Virreinato del Perú.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-270-OP-A', 'COLMIL-HIS-270', 'A', 'La Paz, 16 de julio de 1809', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-270-OP-B', 'COLMIL-HIS-270', 'B', 'Víctor Paz Estenssoro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-270-OP-C', 'COLMIL-HIS-270', 'C', 'Santa Cruz, 24 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-270-OP-D', 'COLMIL-HIS-270', 'D', 'El cuarto Virreinato es Virreinato del Perú.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-271
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-271', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué año fue creado el departamento del Beni?', 'Media', 334)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-271', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El departamento del Beni fue creado el 18 de noviembre de 1842.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-271-OP-A', 'COLMIL-HIS-271', 'A', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-271-OP-B', 'COLMIL-HIS-271', 'B', 'Tratado de Paz y Amistad de 1904', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-271-OP-C', 'COLMIL-HIS-271', 'C', 'Batalla de Boquerón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-271-OP-D', 'COLMIL-HIS-271', 'D', 'El departamento del Beni fue creado el 18 de noviembre de 1842.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-272
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-272', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿En qué año fue la última reforma a la Bandera Boliviana?', 'Media', 335)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-272', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-272-OP-A', 'COLMIL-HIS-272', 'A', 'Combate de Tambillo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-272-OP-B', 'COLMIL-HIS-272', 'B', 'El', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-272-OP-C', 'COLMIL-HIS-272', 'C', 'Gualberto Villarroel', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-272-OP-D', 'COLMIL-HIS-272', 'D', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-273
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-273', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quien murió en un extraño accidente de helicóptero en abril de 1969?', 'Media', 336)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-273', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Rene Barrientos Ortuño.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-273-OP-A', 'COLMIL-HIS-273', 'A', 'Rene Barrientos Ortuño.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-273-OP-B', 'COLMIL-HIS-273', 'B', 'Santa Cruz, 24 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-273-OP-C', 'COLMIL-HIS-273', 'C', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-273-OP-D', 'COLMIL-HIS-273', 'D', 'Constitución Vitalicia de 1826', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-274
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-274', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Quién es el autor de la música del himno nacional de Bolivia?', 'Media', 337)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-274', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El autor es Benedetto Vicenti.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-274-OP-A', 'COLMIL-HIS-274', 'A', 'El autor es Benedetto Vicenti.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-274-OP-B', 'COLMIL-HIS-274', 'B', 'Tratado de Paz y Amistad de 1904', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-274-OP-C', 'COLMIL-HIS-274', 'C', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-274-OP-D', 'COLMIL-HIS-274', 'D', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-275
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-275', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿A quién corresponde las palabras “Belzu ha muerto! ¿quién vive ahora”?', 'Media', 338)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-275', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Corresponde a Mariano Melgarejo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-275-OP-A', 'COLMIL-HIS-275', 'A', 'Corresponde a Mariano Melgarejo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-275-OP-B', 'COLMIL-HIS-275', 'B', 'Daniel Salamanca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-275-OP-C', 'COLMIL-HIS-275', 'C', 'Batalla de Boquerón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-275-OP-D', 'COLMIL-HIS-275', 'D', 'Manuel Isidoro Belzu', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-276
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-276', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿A qué presidente de denominaban “Tata”?', 'Media', 339)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-276', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se lo denominaba a Manuel Isidoro Belzu.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-276-OP-A', 'COLMIL-HIS-276', 'A', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-276-OP-B', 'COLMIL-HIS-276', 'B', 'República de Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-276-OP-C', 'COLMIL-HIS-276', 'C', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-276-OP-D', 'COLMIL-HIS-276', 'D', 'Se lo denominaba a Manuel Isidoro Belzu.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-277
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-277', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué año el conflicto internacional entre Paraguay y Bolivia se inicia con la acción bélica sobre la laguna de Chuquisaca?', 'Media', 340)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-277', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El año 1932".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-277-OP-A', 'COLMIL-HIS-277', 'A', 'El año 1932', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-277-OP-B', 'COLMIL-HIS-277', 'B', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-277-OP-C', 'COLMIL-HIS-277', 'C', 'Andrés de Santa Cruz', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-277-OP-D', 'COLMIL-HIS-277', 'D', 'Tratado de Petrópolis de 1903', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-278
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-278', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién defendió con su vida el fortín boquerón?', 'Media', 341)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-278', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Cnel. Emilio Aguirre.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-278-OP-A', 'COLMIL-HIS-278', 'A', 'El Cnel. Emilio Aguirre.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-278-OP-B', 'COLMIL-HIS-278', 'B', 'República de Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-278-OP-C', 'COLMIL-HIS-278', 'C', 'Germán Busch', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-278-OP-D', 'COLMIL-HIS-278', 'D', 'Antonio José de Sucre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-279
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-279', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuál fue el periodo de tiempo que duro la Guerra de la independencia en el alto Perú?', 'Media', 342)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-279', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La guerra de la independencia duro 16 años.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-279-OP-A', 'COLMIL-HIS-279', 'A', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-279-OP-B', 'COLMIL-HIS-279', 'B', 'La Paz, 16 de julio de 1809', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-279-OP-C', 'COLMIL-HIS-279', 'C', 'Víctor Paz Estenssoro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-279-OP-D', 'COLMIL-HIS-279', 'D', 'La guerra de la independencia duro 16 años.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-280
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-280', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién fue uno de los grandes héroes de la Guerra del chaco protagonista de kilómetro 7 y la Defensa de Villamontes?', 'Media', 343)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-280', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue Bernardino Bilbao Rioja y German Jordán.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-280-OP-A', 'COLMIL-HIS-280', 'A', 'Víctor Paz Estenssoro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-280-OP-B', 'COLMIL-HIS-280', 'B', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-280-OP-C', 'COLMIL-HIS-280', 'C', 'Andrés de Santa Cruz', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-280-OP-D', 'COLMIL-HIS-280', 'D', 'Fue Bernardino Bilbao Rioja y German Jordán.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-281
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-281', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué guerra batalla del Alto de la Alianza fue la última?', 'Media', 344)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-281', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la Guerra del Pacífico.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-281-OP-A', 'COLMIL-HIS-281', 'A', 'En la Guerra del Pacífico.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-281-OP-B', 'COLMIL-HIS-281', 'B', 'Combate de Tambillo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-281-OP-C', 'COLMIL-HIS-281', 'C', 'Santa Cruz, 24 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-281-OP-D', 'COLMIL-HIS-281', 'D', 'La Paz, 16 de julio de 1809', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-282
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-282', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Con que nombre fue fundado el departamento de Oruro el 1° de noviembre de 1606 por Manuel Castro Padilla?', 'Media', 345)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-282', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Con el nombre de Villa de San Felipe de Austria.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-282-OP-A', 'COLMIL-HIS-282', 'A', 'Batalla de Ingavi', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-282-OP-B', 'COLMIL-HIS-282', 'B', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-282-OP-C', 'COLMIL-HIS-282', 'C', 'Con el nombre de Villa de San Felipe de Austria.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-282-OP-D', 'COLMIL-HIS-282', 'D', 'Antonio José de Sucre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-283
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-283', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Cómo se denominara el periodo de la independencia, en que nuestros antepasados tuvieron que luchar con los españoles para dejarnos una patria libre?', 'Media', 346)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-283', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es denominado el periodo Colonial.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-283-OP-A', 'COLMIL-HIS-283', 'A', 'Es denominado el periodo Colonial.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-283-OP-B', 'COLMIL-HIS-283', 'B', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-283-OP-C', 'COLMIL-HIS-283', 'C', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-283-OP-D', 'COLMIL-HIS-283', 'D', 'La Paz, 16 de julio de 1809', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-284
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-284', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuál es el nombre del militar alemán que vino a Bolivia para ser comandante del ejército durante la Guerra del Chaco?', 'Media', 347)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-284', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El nombre del militar alemán es Hans Kuntd.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-284-OP-A', 'COLMIL-HIS-284', 'A', 'El nombre del militar alemán es Hans Kuntd.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-284-OP-B', 'COLMIL-HIS-284', 'B', 'Manuel Isidoro Belzu', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-284-OP-C', 'COLMIL-HIS-284', 'C', 'Cochabamba, 14 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-284-OP-D', 'COLMIL-HIS-284', 'D', 'José Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-285
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-285', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Bajo qué gobierno y en qué año se perdió definitivamente el Litoral por medio de un acuerdo funesto?', 'Media', 348)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-285', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Bajo el gobierno de Ismael Montes Gamboa.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-285-OP-A', 'COLMIL-HIS-285', 'A', 'Bajo el gobierno de Ismael Montes Gamboa.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-285-OP-B', 'COLMIL-HIS-285', 'B', 'Simón Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-285-OP-C', 'COLMIL-HIS-285', 'C', 'Cochabamba, 14 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-285-OP-D', 'COLMIL-HIS-285', 'D', 'Potosí, 10 de noviembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-286
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-286', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué gobierno se implementa el plan de estabilización económica durante la etapa de la revolución nacional?', 'Media', 349)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-286', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En el gobierno de Hernan Siles Suazo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-286-OP-A', 'COLMIL-HIS-286', 'A', 'En el gobierno de Hernan Siles Suazo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-286-OP-B', 'COLMIL-HIS-286', 'B', 'Combate de Tambillo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-286-OP-C', 'COLMIL-HIS-286', 'C', 'Cochabamba, 14 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-286-OP-D', 'COLMIL-HIS-286', 'D', 'Daniel Salamanca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-287
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-287', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Bajo qué gobierno se produjo la “masacre se San Juan” que dejó como saldo varias docenas de mineros muertos?', 'Media', 350)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-287', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Bajo el gobierno de Rene Barrientos Ortuño.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-287-OP-A', 'COLMIL-HIS-287', 'A', 'Batalla del Alto de la Alianza', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-287-OP-B', 'COLMIL-HIS-287', 'B', 'Virreinato del Perú', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-287-OP-C', 'COLMIL-HIS-287', 'C', 'Bajo el gobierno de Rene Barrientos Ortuño.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-287-OP-D', 'COLMIL-HIS-287', 'D', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-288
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-288', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Por qué motivo el gobierno del Gral. Juan José Torrez tomo la decisión de expulsar al “cuerpo de paz” estadounidense?', 'Media', 351)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-288', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Por qué descubrió que esterilizaba a las mujeres campesinas.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-288-OP-A', 'COLMIL-HIS-288', 'A', 'La Paz, 16 de julio de 1809', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-288-OP-B', 'COLMIL-HIS-288', 'B', 'Constitución Política del Estado de 2009', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-288-OP-C', 'COLMIL-HIS-288', 'C', 'Por qué descubrió que esterilizaba a las mujeres campesinas.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-288-OP-D', 'COLMIL-HIS-288', 'D', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-289
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-289', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué gobierno se producen los actos de liberación del E.G.T.K y del C.N.P.Z?', 'Media', 352)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-289', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En el gobierno de Jaime Paz Zamora.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-289-OP-A', 'COLMIL-HIS-289', 'A', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-289-OP-B', 'COLMIL-HIS-289', 'B', 'Simón Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-289-OP-C', 'COLMIL-HIS-289', 'C', 'En el gobierno de Jaime Paz Zamora.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-289-OP-D', 'COLMIL-HIS-289', 'D', 'Cochabamba, 14 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-290
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-290', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Por qué existía un vacío de poder en las colonias que fue aprovechado por los revolucionarios antes del inicio de la guerra de la independencia?', 'Media', 353)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-290', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Porque España estaba en guerra.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-290-OP-A', 'COLMIL-HIS-290', 'A', 'Hernando Siles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-290-OP-B', 'COLMIL-HIS-290', 'B', 'Porque España estaba en guerra.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-290-OP-C', 'COLMIL-HIS-290', 'C', 'Simón Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-290-OP-D', 'COLMIL-HIS-290', 'D', 'Virreinato del Perú', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-291
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-291', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Quién fue designado presidente de la Junta Tuitiva al proclamarse la Revolución de La Paz, siguiendo el levantamiento de Chuquisaca?', 'Media', 354)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-291', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue designado Pedro Domingo Murillo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-291-OP-A', 'COLMIL-HIS-291', 'A', 'Fue designado Pedro Domingo Murillo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-291-OP-B', 'COLMIL-HIS-291', 'B', 'Hernando Siles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-291-OP-C', 'COLMIL-HIS-291', 'C', 'Daniel Salamanca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-291-OP-D', 'COLMIL-HIS-291', 'D', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-292
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-292', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué fecha las mujeres cochabambinas hicieron gala de su heroísmo enfrentando al ejército realista?', 'Media', 355)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-292', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-292-OP-A', 'COLMIL-HIS-292', 'A', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-292-OP-B', 'COLMIL-HIS-292', 'B', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-292-OP-C', 'COLMIL-HIS-292', 'C', 'El', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-292-OP-D', 'COLMIL-HIS-292', 'D', 'Batalla de Ingavi', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-293
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-293', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cómo se denominan los ejércitos no regulares que apoyaban la causa de la independencia y que actuaban en todo el espacio de charcas?', 'Media', 356)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-293', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Eran denominados Guerrilleros.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-293-OP-A', 'COLMIL-HIS-293', 'A', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-293-OP-B', 'COLMIL-HIS-293', 'B', 'República de Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-293-OP-C', 'COLMIL-HIS-293', 'C', 'Eran denominados Guerrilleros.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-293-OP-D', 'COLMIL-HIS-293', 'D', 'Potosí, 10 de noviembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-294
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-294', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cómo se denominaban los espacios geográficos determinados que constituyeron entidades políticas independientes durante la Guerra de la Independencia?', 'Media', 357)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-294', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Son denominados Republiquetas.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-294-OP-A', 'COLMIL-HIS-294', 'A', 'Real Audiencia de Charcas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-294-OP-B', 'COLMIL-HIS-294', 'B', 'Hernando Siles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-294-OP-C', 'COLMIL-HIS-294', 'C', 'Daniel Salamanca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-294-OP-D', 'COLMIL-HIS-294', 'D', 'Son denominados Republiquetas.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-295
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-295', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién comando la guerrilla en Tarija durante la guerra de la independencia?', 'Media', 358)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-295', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Comando Moto Méndez.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-295-OP-A', 'COLMIL-HIS-295', 'A', 'República de Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-295-OP-B', 'COLMIL-HIS-295', 'B', 'Batalla de Aroma', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-295-OP-C', 'COLMIL-HIS-295', 'C', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-295-OP-D', 'COLMIL-HIS-295', 'D', 'Comando Moto Méndez.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-296
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-296', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿A qué militar peruano venció Ballivian en la batalla de Ingavi?', 'Media', 359)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-296', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Militar Agustín Gamarra.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-296-OP-A', 'COLMIL-HIS-296', 'A', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-296-OP-B', 'COLMIL-HIS-296', 'B', 'El Militar Agustín Gamarra.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-296-OP-C', 'COLMIL-HIS-296', 'C', 'Gualberto Villarroel', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-296-OP-D', 'COLMIL-HIS-296', 'D', 'Batalla de Aroma', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-297
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-297', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', 'La confederación Perú – Boliviana se conforma durante el periodo presidencial de:.', 'Media', 360)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-297', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Durante la presidencia de Andrés de Santa Cruz.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-297-OP-A', 'COLMIL-HIS-297', 'A', 'Antonio José de Sucre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-297-OP-B', 'COLMIL-HIS-297', 'B', 'Manuel Isidoro Belzu', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-297-OP-C', 'COLMIL-HIS-297', 'C', 'Potosí, 10 de noviembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-297-OP-D', 'COLMIL-HIS-297', 'D', 'Durante la presidencia de Andrés de Santa Cruz.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-298
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-298', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Qué presidente dividió a Bolivia en provincias y cantones?', 'Media', 361)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-298', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El presidente José Antonio de Sucre.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-298-OP-A', 'COLMIL-HIS-298', 'A', 'Andrés de Santa Cruz', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-298-OP-B', 'COLMIL-HIS-298', 'B', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-298-OP-C', 'COLMIL-HIS-298', 'C', 'El presidente José Antonio de Sucre.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-298-OP-D', 'COLMIL-HIS-298', 'D', 'Víctor Paz Estenssoro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-299
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-299', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Dónde nació el Mcal. Andrés de Santa Cruz Calahumana?', 'Media', 362)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-299', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Mcal. Andrés de Santa Cruz nació en el departamento de La Paz.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-299-OP-A', 'COLMIL-HIS-299', 'A', 'Manuel Isidoro Belzu', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-299-OP-B', 'COLMIL-HIS-299', 'B', 'El Mcal. Andrés de Santa Cruz nació en el departamento de La Paz.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-299-OP-C', 'COLMIL-HIS-299', 'C', 'Real Audiencia de Charcas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-299-OP-D', 'COLMIL-HIS-299', 'D', 'República de Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-300
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-300', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Durante la presidencia de quien se crea la Universidad Mayor de San Andrés?', 'Media', 363)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-300', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se crea durante la presidencia de José Antonio de Sucre.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-300-OP-A', 'COLMIL-HIS-300', 'A', 'Se crea durante la presidencia de José Antonio de Sucre.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-300-OP-B', 'COLMIL-HIS-300', 'B', 'Daniel Salamanca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-300-OP-C', 'COLMIL-HIS-300', 'C', 'Tratado de 1874', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-300-OP-D', 'COLMIL-HIS-300', 'D', 'Constitución Política de 1967', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-301
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-301', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Quién fue presidente de Bolivia al finalizar la Guerra del Pacífico?', 'Media', 364)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-301', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue Narciso Campero.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-301-OP-A', 'COLMIL-HIS-301', 'A', 'Fue Narciso Campero.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-301-OP-B', 'COLMIL-HIS-301', 'B', 'Santa Cruz, 24 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-301-OP-C', 'COLMIL-HIS-301', 'C', 'Germán Busch', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-301-OP-D', 'COLMIL-HIS-301', 'D', 'Daniel Salamanca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-302
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-302', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuál es el hecho final que da fin a la Guerra del Chaco?', 'Media', 365)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-302', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La defensa de Villamontes.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-302-OP-A', 'COLMIL-HIS-302', 'A', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-302-OP-B', 'COLMIL-HIS-302', 'B', 'Daniel Salamanca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-302-OP-C', 'COLMIL-HIS-302', 'C', 'La defensa de Villamontes.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-302-OP-D', 'COLMIL-HIS-302', 'D', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-303
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-303', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', 'El BNB fue creado durante la presidencia de:.', 'Media', 366)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-303', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Durante la presidencia de Aniceto Arce.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-303-OP-A', 'COLMIL-HIS-303', 'A', 'Durante la presidencia de Aniceto Arce.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-303-OP-B', 'COLMIL-HIS-303', 'B', 'Combate de Tambillo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-303-OP-C', 'COLMIL-HIS-303', 'C', 'Real Audiencia de Charcas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-303-OP-D', 'COLMIL-HIS-303', 'D', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-304
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-304', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En que se basaba la economía boliviana durante el gobierno del partido liberal?', 'Media', 367)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-304', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La economía boliviana estaba basada en la explotación de minas de estaño.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-304-OP-A', 'COLMIL-HIS-304', 'A', 'Mariano Melgarejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-304-OP-B', 'COLMIL-HIS-304', 'B', 'Batalla del Alto de la Alianza', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-304-OP-C', 'COLMIL-HIS-304', 'C', 'La economía boliviana estaba basada en la explotación de minas de estaño.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-304-OP-D', 'COLMIL-HIS-304', 'D', 'Germán Busch', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-305
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-305', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Bajo qué presidencia se determina el servicio militar obligatorio sin restricciones para nadie?', 'Media', 368)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-305', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Bajo la presidencia de Ismael Montes.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-305-OP-A', 'COLMIL-HIS-305', 'A', 'Constitución Vitalicia de 1826', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-305-OP-B', 'COLMIL-HIS-305', 'B', 'Bajo la presidencia de Ismael Montes.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-305-OP-C', 'COLMIL-HIS-305', 'C', 'República de Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-305-OP-D', 'COLMIL-HIS-305', 'D', 'Gualberto Villarroel', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-306
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-306', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Cuál es el último presidente del periodo liberal oligarca?', 'Media', 369)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-306', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "José Gutiérrez Guerra.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-306-OP-A', 'COLMIL-HIS-306', 'A', 'Antonio José de Sucre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-306-OP-B', 'COLMIL-HIS-306', 'B', 'José Gutiérrez Guerra.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-306-OP-C', 'COLMIL-HIS-306', 'C', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-306-OP-D', 'COLMIL-HIS-306', 'D', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-307
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-307', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Con que otro nombre era conocido Andrés de Santa Cruz?', 'Media', 370)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-307', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Andrés de Santa Cruz era conocido como el Mariscal de Zepita.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-307-OP-A', 'COLMIL-HIS-307', 'A', 'Andrés de Santa Cruz era conocido como el Mariscal de Zepita.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-307-OP-B', 'COLMIL-HIS-307', 'B', 'Combate de Tambillo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-307-OP-C', 'COLMIL-HIS-307', 'C', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-307-OP-D', 'COLMIL-HIS-307', 'D', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-308
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-308', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Quién se desempeñó como presidente durante gran parte de la Guerra del Chaco?', 'Media', 371)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-308', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Durante el gobierno de Daniel Salamanca.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-308-OP-A', 'COLMIL-HIS-308', 'A', 'Batalla de Aroma', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-308-OP-B', 'COLMIL-HIS-308', 'B', 'Durante el gobierno de Daniel Salamanca.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-308-OP-C', 'COLMIL-HIS-308', 'C', 'Virreinato del Perú', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-308-OP-D', 'COLMIL-HIS-308', 'D', 'Mariano Melgarejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-309
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-309', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿A qué empresa extranjera se la acusa de haber impulsado de la guerra del chaco por el lado de Bolivia?', 'Media', 372)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-309', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "A la empresa Estándar Oíl Company y Rogul Durt Shell.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-309-OP-A', 'COLMIL-HIS-309', 'A', 'A la empresa Estándar Oíl Company y Rogul Durt Shell.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-309-OP-B', 'COLMIL-HIS-309', 'B', 'Germán Busch', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-309-OP-C', 'COLMIL-HIS-309', 'C', 'Potosí, 10 de noviembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-309-OP-D', 'COLMIL-HIS-309', 'D', 'Virreinato del Perú', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-310
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-310', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién comandaba el ejército boliviano durante la tercera fase de la Guerra del Chaco?', 'Media', 373)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-310', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Comando Enrique Peñaranda.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-310-OP-A', 'COLMIL-HIS-310', 'A', 'Santa Cruz, 24 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-310-OP-B', 'COLMIL-HIS-310', 'B', 'Comando Enrique Peñaranda.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-310-OP-C', 'COLMIL-HIS-310', 'C', 'Batalla de Aroma', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-310-OP-D', 'COLMIL-HIS-310', 'D', 'Tratado de 1866', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-311
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-311', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Bajo qué presidencia se crea Yacimientos Petrolíferos Fiscales Bolivianos?', 'Media', 374)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-311', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Bajo la presidencia de David Toro.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-311-OP-A', 'COLMIL-HIS-311', 'A', 'Batalla de Ingavi', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-311-OP-B', 'COLMIL-HIS-311', 'B', 'La Paz, 16 de julio de 1809', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-311-OP-C', 'COLMIL-HIS-311', 'C', 'Tratado de 1866', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-311-OP-D', 'COLMIL-HIS-311', 'D', 'Bajo la presidencia de David Toro.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-312
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-312', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Bajo qué presidencia se dio la fundación de la federación sindical de trabajadores mineros de Bolivia y la abolición del pongueaje?', 'Media', 375)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-312', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Bajo la presidencia de Gualberto Villarroel.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-312-OP-A', 'COLMIL-HIS-312', 'A', 'Tratado de Petrópolis de 1903', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-312-OP-B', 'COLMIL-HIS-312', 'B', 'Bajo la presidencia de Gualberto Villarroel.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-312-OP-C', 'COLMIL-HIS-312', 'C', 'José Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-312-OP-D', 'COLMIL-HIS-312', 'D', 'Cochabamba, 14 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-313
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-313', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Qué tendencia indo americanista y anti-imperialista, se expresó en el campo político mediante una organización política que nació en el Perú?', 'Media', 376)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-313', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El ejército Revolucionario Túpac Katari.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-313-OP-A', 'COLMIL-HIS-313', 'A', 'El ejército Revolucionario Túpac Katari.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-313-OP-B', 'COLMIL-HIS-313', 'B', 'Hernando Siles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-313-OP-C', 'COLMIL-HIS-313', 'C', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-313-OP-D', 'COLMIL-HIS-313', 'D', 'Tratado de 1874', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-314
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-314', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿En el gobierno de que presidente se implementa el llamado “Plan Decenal”?', 'Media', 377)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-314', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En el gobierno de Víctor Paz Estensoro.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-314-OP-A', 'COLMIL-HIS-314', 'A', 'Tratado de Paz y Amistad de 1904', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-314-OP-B', 'COLMIL-HIS-314', 'B', 'En el gobierno de Víctor Paz Estensoro.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-314-OP-C', 'COLMIL-HIS-314', 'C', 'República de Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-314-OP-D', 'COLMIL-HIS-314', 'D', 'Virreinato del Perú', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-315
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-315', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuál fue la principal empresa pública creada durante el gobierno del MNR luego de la revolución del 52?', 'Media', 378)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-315', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La principal empresa pública era “COMIBOL”".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-315-OP-A', 'COLMIL-HIS-315', 'A', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-315-OP-B', 'COLMIL-HIS-315', 'B', 'Antonio José de Sucre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-315-OP-C', 'COLMIL-HIS-315', 'C', 'Tratado de Paz y Amistad de 1904', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-315-OP-D', 'COLMIL-HIS-315', 'D', 'La principal empresa pública era “COMIBOL”', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-316
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-316', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Quién fue el encargado del derrocamiento del presidente Víctor Paz Estensoro en 1964?', 'Media', 379)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-316', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El encargado del derrocamiento fue Rene Barrientos Ortuño.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-316-OP-A', 'COLMIL-HIS-316', 'A', 'José Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-316-OP-B', 'COLMIL-HIS-316', 'B', 'El encargado del derrocamiento fue Rene Barrientos Ortuño.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-316-OP-C', 'COLMIL-HIS-316', 'C', 'Víctor Paz Estenssoro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-316-OP-D', 'COLMIL-HIS-316', 'D', 'Batalla de Aroma', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-317
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-317', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Quién presidio el golpe de estado que derroco a Walter Guevara Arce?', 'Media', 380)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-317', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Presidio Natuch Busch.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-317-OP-A', 'COLMIL-HIS-317', 'A', 'Presidio Natuch Busch.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-317-OP-B', 'COLMIL-HIS-317', 'B', 'La Paz, 16 de julio de 1809', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-317-OP-C', 'COLMIL-HIS-317', 'C', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-317-OP-D', 'COLMIL-HIS-317', 'D', 'Potosí, 10 de noviembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-318
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-318', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿A qué nombre correspondía la inicial de donde desprendió La teoría expuesta por San Agustín en “La ciudad de Dios”?', 'Media', 381)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-318', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La ciudad de Dios contra paganos o Historia Sagrada.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-318-OP-A', 'COLMIL-HIS-318', 'A', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-318-OP-B', 'COLMIL-HIS-318', 'B', 'La ciudad de Dios contra paganos o Historia Sagrada.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-318-OP-C', 'COLMIL-HIS-318', 'C', 'Tratado de 1874', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-318-OP-D', 'COLMIL-HIS-318', 'D', 'Hernando Siles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-319
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-319', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿A quién perteneció el último gobierno de facto, para dar inicio a la democracia en nuestro país?', 'Media', 382)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-319', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Perteneció a Guido Vildoso.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-319-OP-A', 'COLMIL-HIS-319', 'A', 'Batalla de Ingavi', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-319-OP-B', 'COLMIL-HIS-319', 'B', 'Perteneció a Guido Vildoso.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-319-OP-C', 'COLMIL-HIS-319', 'C', 'Simón Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-319-OP-D', 'COLMIL-HIS-319', 'D', 'Tratado de Paz y Amistad de 1904', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-320
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-320', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Bajo qué gobierno se dio inicio a la capitalización de las empresas bolivianas a consorcios extranjeros?', 'Media', 383)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-320', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Bajo el gobierno de Jaime Paz Zamora.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-320-OP-A', 'COLMIL-HIS-320', 'A', 'Santa Cruz, 24 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-320-OP-B', 'COLMIL-HIS-320', 'B', 'Bajo el gobierno de Jaime Paz Zamora.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-320-OP-C', 'COLMIL-HIS-320', 'C', 'Constitución Política del Estado de 2009', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-320-OP-D', 'COLMIL-HIS-320', 'D', 'Batalla de Junín', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-321
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-321', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuál fue el motivo que origino la hiperinflación durante el gobierno de Siles Suazo?', 'Media', 384)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-321', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El motivo que origino la hiperinflación fue La Baja de los Minerales.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-321-OP-A', 'COLMIL-HIS-321', 'A', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-321-OP-B', 'COLMIL-HIS-321', 'B', 'Batalla del Alto de la Alianza', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-321-OP-C', 'COLMIL-HIS-321', 'C', 'Gualberto Villarroel', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-321-OP-D', 'COLMIL-HIS-321', 'D', 'El motivo que origino la hiperinflación fue La Baja de los Minerales.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-322
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-322', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Durante que presidencia se produce la extradición de klauss Barbie?', 'Media', 385)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-322', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Durante la presidencia de Jaime Paz Zamora.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-322-OP-A', 'COLMIL-HIS-322', 'A', 'Durante la presidencia de Jaime Paz Zamora.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-322-OP-B', 'COLMIL-HIS-322', 'B', 'Daniel Salamanca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-322-OP-C', 'COLMIL-HIS-322', 'C', 'Real Audiencia de Charcas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-322-OP-D', 'COLMIL-HIS-322', 'D', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-323
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-323', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Qué se llama la ley que reconoce a las comunidades originarias, organizaciones indígenas tradicionales y territorios indígenas del oriente?', 'Media', 386)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-323', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Estado Plurinacional.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-323-OP-A', 'COLMIL-HIS-323', 'A', 'Andrés de Santa Cruz', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-323-OP-B', 'COLMIL-HIS-323', 'B', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-323-OP-C', 'COLMIL-HIS-323', 'C', 'República de Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-323-OP-D', 'COLMIL-HIS-323', 'D', 'Estado Plurinacional.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-324
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-324', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', 'Durante los conflictos de Amayapampa y Capacirca se tuvo la investigación de una organización internacional ¿Cuál fue la misma?', 'Media', 387)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-324', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue la Organización de estados americanos (OEA)".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-324-OP-A', 'COLMIL-HIS-324', 'A', 'La Paz, 16 de julio de 1809', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-324-OP-B', 'COLMIL-HIS-324', 'B', 'José Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-324-OP-C', 'COLMIL-HIS-324', 'C', 'Tratado de 1874', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-324-OP-D', 'COLMIL-HIS-324', 'D', 'Fue la Organización de estados americanos (OEA)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-325
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-325', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Qué se llama el plan que durante la década del 70 estuvo en boga destinado a eliminar las cabezas revolucionarias izquierdistas?', 'Media', 388)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-325', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Plan Cóndor.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-325-OP-A', 'COLMIL-HIS-325', 'A', 'El Plan Cóndor.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-325-OP-B', 'COLMIL-HIS-325', 'B', 'Germán Busch', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-325-OP-C', 'COLMIL-HIS-325', 'C', 'Constitución Política de 1967', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-325-OP-D', 'COLMIL-HIS-325', 'D', 'Batalla de Ingavi', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-326
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-326', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué gobierno fue fundada la Universidad Mayor Juan Misael Saracho de Tarija?', 'Media', 389)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-326', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En el Gobierno de Gualberto Villarroel el 6 de junio de 1946.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-326-OP-A', 'COLMIL-HIS-326', 'A', 'Hernando Siles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-326-OP-B', 'COLMIL-HIS-326', 'B', 'Daniel Salamanca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-326-OP-C', 'COLMIL-HIS-326', 'C', 'En el Gobierno de Gualberto Villarroel el 6 de junio de 1946.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-326-OP-D', 'COLMIL-HIS-326', 'D', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-327
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-327', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién fundo la ciudad de Cochabamba fue fundada el 2 de agosto de 1571?', 'Media', 390)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-327', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La ciudad de Cochabamba fue fundada por Gerónimo de Osorio.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-327-OP-A', 'COLMIL-HIS-327', 'A', 'La ciudad de Cochabamba fue fundada por Gerónimo de Osorio.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-327-OP-B', 'COLMIL-HIS-327', 'B', 'Tratado de Petrópolis de 1903', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-327-OP-C', 'COLMIL-HIS-327', 'C', 'Potosí, 10 de noviembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-327-OP-D', 'COLMIL-HIS-327', 'D', 'Combate de Tambillo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-328
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-328', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién fue el héroe Chuquisaqueño que hizo posible el levantamiento libertario?', 'Media', 391)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-328', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El héroe Chuquisaqueño fue Jaime Zudáñez.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-328-OP-A', 'COLMIL-HIS-328', 'A', 'Batalla de Junín', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-328-OP-B', 'COLMIL-HIS-328', 'B', 'El héroe Chuquisaqueño fue Jaime Zudáñez.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-328-OP-C', 'COLMIL-HIS-328', 'C', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-328-OP-D', 'COLMIL-HIS-328', 'D', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-329
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-329', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué año fue fundado el departamento de Potosí?', 'Media', 392)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-329', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El departamento de Chuquisaca fue fundado el 1 de abril de 1545.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-329-OP-A', 'COLMIL-HIS-329', 'A', 'Mariano Melgarejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-329-OP-B', 'COLMIL-HIS-329', 'B', 'Constitución Política del Estado de 2009', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-329-OP-C', 'COLMIL-HIS-329', 'C', 'Tratado de Petrópolis de 1903', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-329-OP-D', 'COLMIL-HIS-329', 'D', 'El departamento de Chuquisaca fue fundado el 1 de abril de 1545.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-330
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-330', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién fundo la ciudad de Cobija?', 'Media', 393)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-330', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La ciudad de Cobija fue fundada el 9 de febrero de 1906 por el teniente coronel Enrique Cornejo Fernández.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-330-OP-A', 'COLMIL-HIS-330', 'A', 'La ciudad de Cobija fue fundada el 9 de febrero de 1906 por el teniente coronel Enrique Cornejo Fernández.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-330-OP-B', 'COLMIL-HIS-330', 'B', 'Combate de Tambillo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-330-OP-C', 'COLMIL-HIS-330', 'C', 'Batalla de Ingavi', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-330-OP-D', 'COLMIL-HIS-330', 'D', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-331
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-331', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Cuándo fue creada la primera bandera nacional?', 'Media', 394)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-331', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La primera bandera nacional fue creada el 17 de agosto de 1825.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-331-OP-A', 'COLMIL-HIS-331', 'A', 'La primera bandera nacional fue creada el 17 de agosto de 1825.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-331-OP-B', 'COLMIL-HIS-331', 'B', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-331-OP-C', 'COLMIL-HIS-331', 'C', 'Batalla de Ingavi', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-331-OP-D', 'COLMIL-HIS-331', 'D', 'Santa Cruz, 24 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-332
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-332', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Qué cultura implemento los Suka Kollus?', 'Media', 395)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-332', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tihuanaco y tawantinsuyo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-332-OP-A', 'COLMIL-HIS-332', 'A', 'Tihuanaco y tawantinsuyo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-332-OP-B', 'COLMIL-HIS-332', 'B', 'Santa Cruz, 24 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-332-OP-C', 'COLMIL-HIS-332', 'C', 'Batalla de Ayacucho', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-332-OP-D', 'COLMIL-HIS-332', 'D', 'Tratado de Petrópolis de 1903', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Geografía de Bolivia
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_geograf_a_de_bolivia', 'area_geografia_colmil', 'Geografía de Bolivia')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta COLMIL-GEO-333
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-333', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál fue la superficie de Bolivia al nacer a la vida independiente?', 'Media', 396)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-333', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La superficie era 2.363.769 km2. R.La superficie a ctual es 1.098.581 km2 R.En la zona central de América del sur, entre los meridianos 57° 28’ y 69° 38’ de longitud oriental del meridiano de Green Wich y los paralelos 9° 38’ y 22° 53’. R.La región septentrional. R.La región meridional.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-333-OP-A', 'COLMIL-GEO-333', 'A', 'La superficie era 2.363.769 km2. R.La superficie a ctual es 1.098.581 km2 R.En la zona central de América del sur, entre los meridianos 57° 28’ y 69° 38’ de longitud oriental del meridiano de Green Wich y los paralelos 9° 38’ y 22° 53’. R.La región septentrional. R.La región meridional.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-333-OP-B', 'COLMIL-GEO-333', 'B', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-333-OP-C', 'COLMIL-GEO-333', 'C', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-333-OP-D', 'COLMIL-GEO-333', 'D', '1.098.581 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-334
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-334', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál es la Ubicación y Extensión Territorial de Bolivia?', 'Media', 397)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-334', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la zona central de América, superficie 1.098.581 km2.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-334-OP-A', 'COLMIL-GEO-334', 'A', 'En la zona central de América, superficie 1.098.581 km2.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-334-OP-B', 'COLMIL-GEO-334', 'B', 'Zona Subandina o Valles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-334-OP-C', 'COLMIL-GEO-334', 'C', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-334-OP-D', 'COLMIL-GEO-334', 'D', 'Nevado Huayna Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-335
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-335', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Quién descubrió las ruinas de Tiwanaku?', 'Media', 398)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-335', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Pedro Cieza de León.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-335-OP-A', 'COLMIL-GEO-335', 'A', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-335-OP-B', 'COLMIL-GEO-335', 'B', '1.047 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-335-OP-C', 'COLMIL-GEO-335', 'C', 'Nevado Huayna Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-335-OP-D', 'COLMIL-GEO-335', 'D', 'Pedro Cieza de León.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-336
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-336', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Dónde se descubrió las ruinas de Tiwanaku?', 'Media', 399)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-336', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Departamento de La Paz.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-336-OP-A', 'COLMIL-GEO-336', 'A', '1.098.581 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-336-OP-B', 'COLMIL-GEO-336', 'B', 'Departamento de La Paz.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-336-OP-C', 'COLMIL-GEO-336', 'C', '3.423 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-336-OP-D', 'COLMIL-GEO-336', 'D', 'Salar de Uyuni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-337
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-337', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué son los Suja Kollus?', 'Media', 400)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-337', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Eran de cultivo de las Culturas Andinas. R.Al norte con Brasil al oeste con Perú. R.Al sur con Argentina al este con Brasil y Paraguay".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-337-OP-A', 'COLMIL-GEO-337', 'A', 'Río Beni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-337-OP-B', 'COLMIL-GEO-337', 'B', 'Eran de cultivo de las Culturas Andinas. R.Al norte con Brasil al oeste con Perú. R.Al sur con Argentina al este con Brasil y Paraguay', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-337-OP-C', 'COLMIL-GEO-337', 'C', '1.047 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-337-OP-D', 'COLMIL-GEO-337', 'D', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-338
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-338', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué superficie se perdió en la guerra del Pacífico?', 'Media', 401)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-338', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Perdió una superficie de 120.000 km2.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-338-OP-A', 'COLMIL-GEO-338', 'A', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-338-OP-B', 'COLMIL-GEO-338', 'B', 'Lago Poopó', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-338-OP-C', 'COLMIL-GEO-338', 'C', 'Cordillera Oriental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-338-OP-D', 'COLMIL-GEO-338', 'D', 'Perdió una superficie de 120.000 km2.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-339
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-339', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué superficie de terreno se perdió en la guerra del chaco?', 'Media', 402)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-339', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Perdió una superficie 234.000 km2.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-339-OP-A', 'COLMIL-GEO-339', 'A', 'Perdió una superficie 234.000 km2.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-339-OP-B', 'COLMIL-GEO-339', 'B', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-339-OP-C', 'COLMIL-GEO-339', 'C', '2.363.769 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-339-OP-D', 'COLMIL-GEO-339', 'D', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-340
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-340', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué zona se perdió con el Paraguay?', 'Media', 403)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-340', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Perdió el Chaco Boreal.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-340-OP-A', 'COLMIL-GEO-340', 'A', 'Río Beni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-340-OP-B', 'COLMIL-GEO-340', 'B', '1.047 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-340-OP-C', 'COLMIL-GEO-340', 'C', 'Perdió el Chaco Boreal.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-340-OP-D', 'COLMIL-GEO-340', 'D', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-341
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-341', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué área se perdió con el Brasil?', 'Media', 404)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-341', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Perdió el Acre con un sup. 490.430 km2. R.Son los agentes Hidroticos, Heulicos y Antropicos. R.Son la Zona Andina Zona Sub Andina Zo na de los Llanos R.Abarca la Cordillera Oriental, El Altiplano, Cordillera Occidental (Departamento La Paz, Oruro, Potosi, Chuquisaca y parte de Cochabamba)".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-341-OP-A', 'COLMIL-GEO-341', 'A', 'Perdió el Acre con un sup. 490.430 km2. R.Son los agentes Hidroticos, Heulicos y Antropicos. R.Son la Zona Andina Zona Sub Andina Zo na de los Llanos R.Abarca la Cordillera Oriental, El Altiplano, Cordillera Occidental (Departamento La Paz, Oruro, Potosi, Chuquisaca y parte de Cochabamba)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-341-OP-B', 'COLMIL-GEO-341', 'B', 'Río Bermejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-341-OP-C', 'COLMIL-GEO-341', 'C', 'Cordillera Oriental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-341-OP-D', 'COLMIL-GEO-341', 'D', '1.047 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-342
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-342', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué abarca la zona geográfica Subandina de Bol ivia?', 'Media', 405)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-342', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los contrafuertes andinos, Los Valles y Los Yungas (Dep. de Cochabamba, Chuquisaca, Tarija, Potosi, La Paz, Santa Cruz y Beni) R.Los Llanos Chiquitanos, Moxos, Amazonica y el Parque Chaqueño y la Hilea.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-342-OP-A', 'COLMIL-GEO-342', 'A', 'Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-342-OP-B', 'COLMIL-GEO-342', 'B', 'Zona Subandina o Valles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-342-OP-C', 'COLMIL-GEO-342', 'C', 'Los contrafuertes andinos, Los Valles y Los Yungas (Dep. de Cochabamba, Chuquisaca, Tarija, Potosi, La Paz, Santa Cruz y Beni) R.Los Llanos Chiquitanos, Moxos, Amazonica y el Parque Chaqueño y la Hilea.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-342-OP-D', 'COLMIL-GEO-342', 'D', 'Cuenca del Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-343
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-343', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Por qué cordillera está comprendida la Orografía de Bolivia?', 'Media', 406)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-343', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Cordillera Occidental Cordillera Central Cordillera Oriental. (Orografía estudia todos los cerros picos y cordilleras)".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-343-OP-A', 'COLMIL-GEO-343', 'A', 'Cordillera Occidental Cordillera Central Cordillera Oriental. (Orografía estudia todos los cerros picos y cordilleras)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-343-OP-B', 'COLMIL-GEO-343', 'B', 'Lago Poopó', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-343-OP-C', 'COLMIL-GEO-343', 'C', 'Río Bermejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-343-OP-D', 'COLMIL-GEO-343', 'D', 'Zona de los Llanos u Oriente', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-344
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-344', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Dónde se encuentra ubicado el paso del Cóndor?', 'Media', 407)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-344', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Queda en el departamento de Potosí.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-344-OP-A', 'COLMIL-GEO-344', 'A', 'Río Guaporé o Iténez', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-344-OP-B', 'COLMIL-GEO-344', 'B', 'Serranía de San Simón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-344-OP-C', 'COLMIL-GEO-344', 'C', 'Queda en el departamento de Potosí.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-344-OP-D', 'COLMIL-GEO-344', 'D', 'Río Mamoré', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-345
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-345', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En cuántas secciones se divide la cordillera Occidental?', 'Media', 408)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-345', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tiene 3 secciones: Septentrional, Central Y Oriental.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-345-OP-A', 'COLMIL-GEO-345', 'A', '1.098.581 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-345-OP-B', 'COLMIL-GEO-345', 'B', 'Cordillera Occidental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-345-OP-C', 'COLMIL-GEO-345', 'C', 'Tiene 3 secciones: Septentrional, Central Y Oriental.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-345-OP-D', 'COLMIL-GEO-345', 'D', 'Cerro Rico de Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-346
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-346', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En cuántas secciones se divide la cordillera real u Oriental y cuáles son?', 'Media', 409)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-346', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tiene 3 secciones: Septentrion al, Central y Meridional.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-346-OP-A', 'COLMIL-GEO-346', 'A', 'Zona de los Llanos u Oriente', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-346-OP-B', 'COLMIL-GEO-346', 'B', 'Cuenca del Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-346-OP-C', 'COLMIL-GEO-346', 'C', 'Tiene 3 secciones: Septentrion al, Central y Meridional.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-346-OP-D', 'COLMIL-GEO-346', 'D', 'Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-347
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-347', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En cuántas provincias se divide la ciudad de La Paz?', 'Media', 410)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-347', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se divide en 20 provincias (es el departamento que más provincias tiene)".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-347-OP-A', 'COLMIL-GEO-347', 'A', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-347-OP-B', 'COLMIL-GEO-347', 'B', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-347-OP-C', 'COLMIL-GEO-347', 'C', 'Se divide en 20 provincias (es el departamento que más provincias tiene)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-347-OP-D', 'COLMIL-GEO-347', 'D', 'Nevado Illimani', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-348
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-348', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué comprende la Cordi llera de Los Andes?', 'Media', 411)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-348', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los Países de Argentina, Bolivia, Chile, Colombia, Ecuador, Perú y Venezuela.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-348-OP-A', 'COLMIL-GEO-348', 'A', 'Zona Andina o Altiplano', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-348-OP-B', 'COLMIL-GEO-348', 'B', 'Lago Titicaca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-348-OP-C', 'COLMIL-GEO-348', 'C', 'Cuenca del Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-348-OP-D', 'COLMIL-GEO-348', 'D', 'Los Países de Argentina, Bolivia, Chile, Colombia, Ecuador, Perú y Venezuela.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-349
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-349', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué comprende la Cordillera Real?', 'Media', 412)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-349', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Al norte con el nevado Ch aupi Orko, al sur hasta el cerro Zapaleri.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-349-OP-A', 'COLMIL-GEO-349', 'A', 'Nevado Huayna Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-349-OP-B', 'COLMIL-GEO-349', 'B', 'Lago Poopó', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-349-OP-C', 'COLMIL-GEO-349', 'C', 'Cuenca del Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-349-OP-D', 'COLMIL-GEO-349', 'D', 'Al norte con el nevado Ch aupi Orko, al sur hasta el cerro Zapaleri.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-350
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-350', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué comprende la Cordillera Central?', 'Media', 413)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-350', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se extiende desde el nudo Almazuga que se encuentra en Colombia hasta la serranía de San Lucas al".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-350-OP-A', 'COLMIL-GEO-350', 'A', 'Río Bermejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-350-OP-B', 'COLMIL-GEO-350', 'B', 'Lago Poopó', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-350-OP-C', 'COLMIL-GEO-350', 'C', '2.363.769 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-350-OP-D', 'COLMIL-GEO-350', 'D', 'Se extiende desde el nudo Almazuga que se encuentra en Colombia hasta la serranía de San Lucas al', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-351
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-351', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué características tiene el Sajama?', 'Media', 414)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-351', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Está en la cord illera oriental en el departamento de Oruro con un altura de 6.542 mts es el más alto de".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-351-OP-A', 'COLMIL-GEO-351', 'A', 'Zona Andina o Altiplano', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-351-OP-B', 'COLMIL-GEO-351', 'B', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-351-OP-C', 'COLMIL-GEO-351', 'C', 'Está en la cord illera oriental en el departamento de Oruro con un altura de 6.542 mts es el más alto de', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-351-OP-D', 'COLMIL-GEO-351', 'D', '2.363.769 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-352
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-352', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué características tiene el Illampu?', 'Media', 415)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-352', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Está ubicado en la cordillera real u oriental en el departamento de La Paz con una altura de 6.421 mts.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-352-OP-A', 'COLMIL-GEO-352', 'A', 'Está ubicado en la cordillera real u oriental en el departamento de La Paz con una altura de 6.421 mts.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-352-OP-B', 'COLMIL-GEO-352', 'B', '850 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-352-OP-C', 'COLMIL-GEO-352', 'C', 'Nevado Huayna Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-352-OP-D', 'COLMIL-GEO-352', 'D', 'Nevado Sajama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-353
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-353', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué caract erísticas tiene el Illimani?', 'Media', 416)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-353', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Queda en la cordillera real u oriental en La Paz con una altura de 6.042 mts.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-353-OP-A', 'COLMIL-GEO-353', 'A', '1.098.581 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-353-OP-B', 'COLMIL-GEO-353', 'B', 'Cordillera Oriental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-353-OP-C', 'COLMIL-GEO-353', 'C', 'Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-353-OP-D', 'COLMIL-GEO-353', 'D', 'Queda en la cordillera real u oriental en La Paz con una altura de 6.042 mts.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-354
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-354', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué características tiene el Parinacota?', 'Media', 417)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-354', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Queda en la cordillera occidental departamento de Oruro con 6.132 mts.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-354-OP-A', 'COLMIL-GEO-354', 'A', 'Queda en la cordillera occidental departamento de Oruro con 6.132 mts.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-354-OP-B', 'COLMIL-GEO-354', 'B', 'Serranía de San Simón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-354-OP-C', 'COLMIL-GEO-354', 'C', 'Cordillera Occidental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-354-OP-D', 'COLMIL-GEO-354', 'D', '1.047 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-355
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-355', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué características tiene el Huayna Potosi?', 'Media', 418)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-355', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Queda en la cordillera real u occidental departamento de la Paz con 6.088 mts. R.Queda en la cordillera occidental en Potosí con 6.008 mts. R.Cuenca del altiplano, cuenca de la plata, amazonas, la custre o central.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-355-OP-A', 'COLMIL-GEO-355', 'A', 'Queda en la cordillera real u occidental departamento de la Paz con 6.088 mts. R.Queda en la cordillera occidental en Potosí con 6.008 mts. R.Cuenca del altiplano, cuenca de la plata, amazonas, la custre o central.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-355-OP-B', 'COLMIL-GEO-355', 'B', 'Río Beni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-355-OP-C', 'COLMIL-GEO-355', 'C', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-355-OP-D', 'COLMIL-GEO-355', 'D', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-356
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-356', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué ríos comprende la Cuenca del Norte o del Amazonas?', 'Media', 419)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-356', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Lago bai pando, Rio Madre de Dios y Rio Beni.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-356-OP-A', 'COLMIL-GEO-356', 'A', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-356-OP-B', 'COLMIL-GEO-356', 'B', 'Cordillera Occidental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-356-OP-C', 'COLMIL-GEO-356', 'C', 'Río Guaporé o Iténez', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-356-OP-D', 'COLMIL-GEO-356', 'D', 'Lago bai pando, Rio Madre de Dios y Rio Beni.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-357
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-357', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cómo está comprendida la Cuenca Central o Lacustre?', 'Media', 420)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-357', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Lago Titicaca, Laguna Colo rada, Lago Poopo, y Rio Desaguadero.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-357-OP-A', 'COLMIL-GEO-357', 'A', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-357-OP-B', 'COLMIL-GEO-357', 'B', 'Lago Titicaca, Laguna Colo rada, Lago Poopo, y Rio Desaguadero.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-357-OP-C', 'COLMIL-GEO-357', 'C', 'Lago Poopó', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-357-OP-D', 'COLMIL-GEO-357', 'D', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-358
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-358', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué ríos comprende la Cuenca del Sur o de La Plata?', 'Media', 421)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-358', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Rio Pilcomayo, Rio Paraguay, Rio Bermejo".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-358-OP-A', 'COLMIL-GEO-358', 'A', 'Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-358-OP-B', 'COLMIL-GEO-358', 'B', '1.098.581 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-358-OP-C', 'COLMIL-GEO-358', 'C', 'Rio Pilcomayo, Rio Paraguay, Rio Bermejo', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-358-OP-D', 'COLMIL-GEO-358', 'D', 'Nevado Huayna Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-359
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-359', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Dónde está ubicado el Lago Poopó?', 'Media', 422)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-359', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El lago Poopó está ubicado en Oruro.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-359-OP-A', 'COLMIL-GEO-359', 'A', 'Zona de los Llanos u Oriente', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-359-OP-B', 'COLMIL-GEO-359', 'B', 'Cordillera Oriental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-359-OP-C', 'COLMIL-GEO-359', 'C', '1.047 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-359-OP-D', 'COLMIL-GEO-359', 'D', 'El lago Poopó está ubicado en Oruro.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-360
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-360', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuáles son los ríos que alimentan el caudal del Titicaca?', 'Media', 423)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-360', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Rio Desaguadero.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-360-OP-A', 'COLMIL-GEO-360', 'A', 'Cerro Rico de Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-360-OP-B', 'COLMIL-GEO-360', 'B', 'Salar de Uyuni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-360-OP-C', 'COLMIL-GEO-360', 'C', 'El Rio Desaguadero.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-360-OP-D', 'COLMIL-GEO-360', 'D', 'Nevado Illimani', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-361
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-361', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En cuántas provincias de divide el departamento de Potosí?', 'Media', 424)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-361', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El departamento de potosí cuenta con 16 provincias.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-361-OP-A', 'COLMIL-GEO-361', 'A', 'Lago Titicaca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-361-OP-B', 'COLMIL-GEO-361', 'B', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-361-OP-C', 'COLMIL-GEO-361', 'C', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-361-OP-D', 'COLMIL-GEO-361', 'D', 'El departamento de potosí cuenta con 16 provincias.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-362
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-362', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué ríos forman el Rio Ma dera?', 'Media', 425)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-362', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Rio Mamore y Rio Beni.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-362-OP-A', 'COLMIL-GEO-362', 'A', 'Rio Mamore y Rio Beni.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-362-OP-B', 'COLMIL-GEO-362', 'B', 'Serranía de San Simón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-362-OP-C', 'COLMIL-GEO-362', 'C', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-362-OP-D', 'COLMIL-GEO-362', 'D', 'Cordillera Occidental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-363
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-363', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Dónde nace el rio Madre de Dios?', 'Media', 426)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-363', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cordillera Occidental (Perú) R.El Rio Amazonas con 7.020 km. R.El Salar de Uyuni y el Salar de Coipasa.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-363-OP-A', 'COLMIL-GEO-363', 'A', 'Zona de los Llanos u Oriente', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-363-OP-B', 'COLMIL-GEO-363', 'B', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-363-OP-C', 'COLMIL-GEO-363', 'C', 'En la cordillera Occidental (Perú) R.El Rio Amazonas con 7.020 km. R.El Salar de Uyuni y el Salar de Coipasa.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-363-OP-D', 'COLMIL-GEO-363', 'D', 'Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-364
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-364', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué riqueza encierra el salar de Uyuni?', 'Media', 427)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-364', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Litio.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-364-OP-A', 'COLMIL-GEO-364', 'A', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-364-OP-B', 'COLMIL-GEO-364', 'B', '2.363.769 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-364-OP-C', 'COLMIL-GEO-364', 'C', 'Cordillera Occidental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-364-OP-D', 'COLMIL-GEO-364', 'D', 'El Litio.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-365
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-365', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Cuál es la superficie del salar de Uyuni?', 'Media', 428)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-365', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tiene una superficie de 12.000km2.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-365-OP-A', 'COLMIL-GEO-365', 'A', 'Río Guaporé o Iténez', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-365-OP-B', 'COLMIL-GEO-365', 'B', 'Tiene una superficie de 12.000km2.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-365-OP-C', 'COLMIL-GEO-365', 'C', 'Río Mamoré', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-365-OP-D', 'COLMIL-GEO-365', 'D', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-366
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-366', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿A qué altitud se encuentra el salar de Uyuni?', 'Media', 429)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-366', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se encuentra a 3.680 mts.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-366-OP-A', 'COLMIL-GEO-366', 'A', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-366-OP-B', 'COLMIL-GEO-366', 'B', 'Nevado Illimani', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-366-OP-C', 'COLMIL-GEO-366', 'C', '3.423 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-366-OP-D', 'COLMIL-GEO-366', 'D', 'Se encuentra a 3.680 mts.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-367
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-367', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué características tiene el Lago Titicaca?', 'Media', 430)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-367', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es el Lago más alto del mundo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-367-OP-A', 'COLMIL-GEO-367', 'A', '850 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-367-OP-B', 'COLMIL-GEO-367', 'B', 'Es el Lago más alto del mundo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-367-OP-C', 'COLMIL-GEO-367', 'C', 'Zona Subandina o Valles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-367-OP-D', 'COLMIL-GEO-367', 'D', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-368
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-368', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuenca se encuentra y cuál es la longitud de rio Itonamas?', 'Media', 431)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-368', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca Amazónica con".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-368-OP-A', 'COLMIL-GEO-368', 'A', 'Zona Subandina o Valles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-368-OP-B', 'COLMIL-GEO-368', 'B', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-368-OP-C', 'COLMIL-GEO-368', 'C', 'En la cuenca Amazónica con', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-368-OP-D', 'COLMIL-GEO-368', 'D', 'Cerro Rico de Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-369
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-369', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuenca se encuentra y cuál es la longitud de rio Madre de Dios?', 'Media', 432)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-369', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca amazónica con 1700 km".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-369-OP-A', 'COLMIL-GEO-369', 'A', 'Río Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-369-OP-B', 'COLMIL-GEO-369', 'B', 'En la cuenca amazónica con 1700 km', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-369-OP-C', 'COLMIL-GEO-369', 'C', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-369-OP-D', 'COLMIL-GEO-369', 'D', 'Serranía de San Simón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-370
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-370', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué características tiene el Lago Poopo?', 'Media', 433)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-370', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es el principal colector de Lago Uru Uru.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-370-OP-A', 'COLMIL-GEO-370', 'A', 'Es el principal colector de Lago Uru Uru.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-370-OP-B', 'COLMIL-GEO-370', 'B', 'Nevado Huayna Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-370-OP-C', 'COLMIL-GEO-370', 'C', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-370-OP-D', 'COLMIL-GEO-370', 'D', 'Salar de Uyuni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-371
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-371', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué características tiene el Lago Uru Uru?', 'Media', 434)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-371', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Está en Oruro formado por los desbordes del rio Desaguadero.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-371-OP-A', 'COLMIL-GEO-371', 'A', '850 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-371-OP-B', 'COLMIL-GEO-371', 'B', 'Río Mamoré', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-371-OP-C', 'COLMIL-GEO-371', 'C', 'Está en Oruro formado por los desbordes del rio Desaguadero.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-371-OP-D', 'COLMIL-GEO-371', 'D', '2.363.769 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-372
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-372', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué caracterís ticas tiene el Salar de Uyuni?', 'Media', 435)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-372', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El salar de Uyuni tiene LITIO.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-372-OP-A', 'COLMIL-GEO-372', 'A', 'Nevado Illimani', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-372-OP-B', 'COLMIL-GEO-372', 'B', 'Cuenca del Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-372-OP-C', 'COLMIL-GEO-372', 'C', 'El salar de Uyuni tiene LITIO.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-372-OP-D', 'COLMIL-GEO-372', 'D', 'Cerro Rico de Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-373
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-373', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué características tiene el salar de Coipasa?', 'Media', 436)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-373', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tiene una altitud de 3.657 mts sobre el nivel del mar y una superficie de 2.218 km2 y se encuentra en el departamento de Oruro.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-373-OP-A', 'COLMIL-GEO-373', 'A', 'Nevado Sajama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-373-OP-B', 'COLMIL-GEO-373', 'B', 'Lago Poopó', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-373-OP-C', 'COLMIL-GEO-373', 'C', 'Tiene una altitud de 3.657 mts sobre el nivel del mar y una superficie de 2.218 km2 y se encuentra en el departamento de Oruro.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-373-OP-D', 'COLMIL-GEO-373', 'D', 'Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-374
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-374', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuen ca se encuentra y cuál es la longitud del rio Abuna?', 'Media', 437)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-374', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca Amazónica con 400 km".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-374-OP-A', 'COLMIL-GEO-374', 'A', 'En la cuenca Amazónica con 400 km', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-374-OP-B', 'COLMIL-GEO-374', 'B', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-374-OP-C', 'COLMIL-GEO-374', 'C', '2.363.769 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-374-OP-D', 'COLMIL-GEO-374', 'D', '3.423 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-375
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-375', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuenca se encuentra y cuál es la longitus del rio Rapirran?', 'Media', 438)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-375', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenc a Amazónica con 3600 km".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-375-OP-A', 'COLMIL-GEO-375', 'A', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-375-OP-B', 'COLMIL-GEO-375', 'B', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-375-OP-C', 'COLMIL-GEO-375', 'C', '1.098.581 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-375-OP-D', 'COLMIL-GEO-375', 'D', 'En la cuenc a Amazónica con 3600 km', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-376
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-376', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuenca se encuentra y cuál es la longitud de rio Acr e?', 'Media', 439)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-376', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca Amazónica con 100 km".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-376-OP-A', 'COLMIL-GEO-376', 'A', '1.047 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-376-OP-B', 'COLMIL-GEO-376', 'B', 'En la cuenca Amazónica con 100 km', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-376-OP-C', 'COLMIL-GEO-376', 'C', 'Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-376-OP-D', 'COLMIL-GEO-376', 'D', '1.265.188 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-377
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-377', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuenca se encuentra y cuál es la longitud de rio Beni?', 'Media', 440)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-377', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca Amazónica con 980 km".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-377-OP-A', 'COLMIL-GEO-377', 'A', 'Zona de los Llanos u Oriente', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-377-OP-B', 'COLMIL-GEO-377', 'B', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-377-OP-C', 'COLMIL-GEO-377', 'C', 'En la cuenca Amazónica con 980 km', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-377-OP-D', 'COLMIL-GEO-377', 'D', 'Cuenca del Desaguadero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-378
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-378', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuenca se encuentra y cuál es la longitud de rio Chapare?', 'Media', 441)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-378', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca Amazónica con 380 km".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-378-OP-A', 'COLMIL-GEO-378', 'A', 'Serranía de San Simón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-378-OP-B', 'COLMIL-GEO-378', 'B', 'En la cuenca Amazónica con 380 km', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-378-OP-C', 'COLMIL-GEO-378', 'C', 'Río Guaporé o Iténez', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-378-OP-D', 'COLMIL-GEO-378', 'D', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-379
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-379', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuenc a se encuentra y cuál es la longitud de rio Desaguadero?', 'Media', 442)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-379', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca Central Lacustre con 360 km.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-379-OP-A', 'COLMIL-GEO-379', 'A', '850 km', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-379-OP-B', 'COLMIL-GEO-379', 'B', 'Zona de los Llanos u Oriente', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-379-OP-C', 'COLMIL-GEO-379', 'C', 'En la cuenca Central Lacustre con 360 km.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-379-OP-D', 'COLMIL-GEO-379', 'D', 'Cerro Rico de Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-380
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-380', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuenca se encuentra y cuál es la longitud de rio Itenez?', 'Media', 443)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-380', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca Amazónica con 600 km".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-380-OP-A', 'COLMIL-GEO-380', 'A', 'Cordillera Oriental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-380-OP-B', 'COLMIL-GEO-380', 'B', 'En la cuenca Amazónica con 600 km', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-380-OP-C', 'COLMIL-GEO-380', 'C', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-380-OP-D', 'COLMIL-GEO-380', 'D', 'Zona de los Llanos u Oriente', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-381
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-381', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuenca se encuentra y cuál es la longitud de rio Guapore?', 'Media', 444)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-381', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca Amazónica con 200 km".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-381-OP-A', 'COLMIL-GEO-381', 'A', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-381-OP-B', 'COLMIL-GEO-381', 'B', 'Zona Andina o Altiplano', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-381-OP-C', 'COLMIL-GEO-381', 'C', 'En la cuenca Amazónica con 200 km', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-381-OP-D', 'COLMIL-GEO-381', 'D', 'Cuenca del Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-382
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-382', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuenca se encuentra y cuál es la longitud de rio Ichilo?', 'Media', 445)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-382', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca Amazónica con 280 km".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-382-OP-A', 'COLMIL-GEO-382', 'A', 'En la cuenca Amazónica con 280 km', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-382-OP-B', 'COLMIL-GEO-382', 'B', 'Cordillera Occidental', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-382-OP-C', 'COLMIL-GEO-382', 'C', 'Zona Andina o Altiplano', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-382-OP-D', 'COLMIL-GEO-382', 'D', 'Lago Poopó', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-383
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-383', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuenca se encuentra y cuál es la longitud de rio Mamore?', 'Media', 446)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-383', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca amazónica con 2000km".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-383-OP-A', 'COLMIL-GEO-383', 'A', 'Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-383-OP-B', 'COLMIL-GEO-383', 'B', 'En la cuenca amazónica con 2000km', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-383-OP-C', 'COLMIL-GEO-383', 'C', 'Cerro Rico de Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-383-OP-D', 'COLMIL-GEO-383', 'D', 'Cuenca del Amazonas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-384
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-384', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿Qué superficie tenía el sector de Antofagasta, antes de la perdida territorial?', 'Media', 447)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-384', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tenía una superficie de 307 km2.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-384-OP-A', 'COLMIL-GEO-384', 'A', 'Río Guaporé o Iténez', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-384-OP-B', 'COLMIL-GEO-384', 'B', 'Zona Subandina o Valles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-384-OP-C', 'COLMIL-GEO-384', 'C', 'Tenía una superficie de 307 km2.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-384-OP-D', 'COLMIL-GEO-384', 'D', 'Nevado Sajama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-385
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-385', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿indique las provincias que se divide el departamento de Santa Cruz?', 'Media', 448)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-385', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El departamento de Santa Cruz tiene 15 provincias.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-385-OP-A', 'COLMIL-GEO-385', 'A', 'Cerro Rico de Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-385-OP-B', 'COLMIL-GEO-385', 'B', 'Salar de Uyuni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-385-OP-C', 'COLMIL-GEO-385', 'C', 'Río Mamoré', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-385-OP-D', 'COLMIL-GEO-385', 'D', 'El departamento de Santa Cruz tiene 15 provincias.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-386
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-386', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuenca se encuentra y cuál es la lo ngitud de rio Madidi?', 'Media', 449)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-386', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca amazónica con 320 km.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-386-OP-A', 'COLMIL-GEO-386', 'A', 'En la cuenca amazónica con 320 km.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-386-OP-B', 'COLMIL-GEO-386', 'B', '1.098.581 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-386-OP-C', 'COLMIL-GEO-386', 'C', 'Río Bermejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-386-OP-D', 'COLMIL-GEO-386', 'D', 'Nevado Huayna Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-GEO-387
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-GEO-387', 'colmil', 'tema_colmil_geograf_a_de_bolivia', '¿En qué cuenca se encuentra y cuál es la longitud de rio Parapeti?', 'Media', 450)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-GEO-387', '🍎 Piensa con manzanas: En Geografía de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la cuenca La Plata con 200 km".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-387-OP-A', 'COLMIL-GEO-387', 'A', 'Cuenca Altiplánica o Endorreica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-387-OP-B', 'COLMIL-GEO-387', 'B', 'Salar de Uyuni', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-387-OP-C', 'COLMIL-GEO-387', 'C', 'En la cuenca La Plata con 200 km', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-GEO-387-OP-D', 'COLMIL-GEO-387', 'D', 'Serranía de San Simón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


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


END $$;