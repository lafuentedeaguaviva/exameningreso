-- ============================================================================
-- PARTE 11 de 13: Preguntas COLMIL (150 reactivos)
-- ============================================================================

DO $$
BEGIN




-- Pregunta COLMIL-LEN-135
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-135', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Cuáles son los grados del adjetivo?', 'Media', 751)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-135', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Positivo, comparativo y superlativo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-135-OP-A', 'COLMIL-LEN-135', 'A', 'Positivo, comparativo y superlativo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-135-OP-B', 'COLMIL-LEN-135', 'B', 'Sustantivo colectivo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-135-OP-C', 'COLMIL-LEN-135', 'C', 'Los verbos transitivos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-135-OP-D', 'COLMIL-LEN-135', 'D', 'Es la clase de verbo cuyo significado denota una acción.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-136
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-136', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Qué es la sílaba tónica?', 'Media', 752)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-136', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La sílaba que lleva la mayor entonación de voz.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-136-OP-A', 'COLMIL-LEN-136', 'A', 'En la sílaba débil que tenga elevación de voz.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-136-OP-B', 'COLMIL-LEN-136', 'B', 'La sílaba que lleva la mayor entonación de voz.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-136-OP-C', 'COLMIL-LEN-136', 'C', 'Signos de interrogación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-136-OP-D', 'COLMIL-LEN-136', 'D', 'Palabras agudas (u oxítonas).', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-137
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-137', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Qué es la sílaba átona?', 'Media', 753)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-137', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La sílaba que no tiene fuerza en su pronunciación.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-137-OP-A', 'COLMIL-LEN-137', 'A', 'Diptongo Creciente', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-137-OP-B', 'COLMIL-LEN-137', 'B', 'Monosílaba, bisílaba, trisílaba y polisílaba.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-137-OP-C', 'COLMIL-LEN-137', 'C', 'Mala ubicación de los signos de puntuación', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-137-OP-D', 'COLMIL-LEN-137', 'D', 'La sílaba que no tiene fuerza en su pronunciación.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-138
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-138', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la concordancia?', 'Media', 754)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-138', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la coherencia entre palabras acorde al género y número.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-138-OP-A', 'COLMIL-LEN-138', 'A', 'Es divertir y enseñar.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-138-OP-B', 'COLMIL-LEN-138', 'B', 'De llaves, de rayas, de números y de letras, diagramas, barras y desarrollo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-138-OP-C', 'COLMIL-LEN-138', 'C', 'Es una expresión fija cuyo significado no puede deducirse de las palabras que la componen.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-138-OP-D', 'COLMIL-LEN-138', 'D', 'Es la coherencia entre palabras acorde al género y número.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-139
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-139', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Qué son los determinantes?', 'Media', 755)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-139', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son palabras que acompañan al sustantivo para concretarlo y delimitarlo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-139-OP-A', 'COLMIL-LEN-139', 'A', 'Los adjetivos calificativos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-139-OP-B', 'COLMIL-LEN-139', 'B', 'En tres formas: superioridad, inferioridad, igualdad', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-139-OP-C', 'COLMIL-LEN-139', 'C', 'Es la clase de verbo cuyo significado denota una acción.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-139-OP-D', 'COLMIL-LEN-139', 'D', 'Son palabras que acompañan al sustantivo para concretarlo y delimitarlo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-140
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-140', 'colmil', 'tema_colmil_morfolog_a_y_formaci_n_de_palabras', '¿Qué es el prefijo?', 'Media', 756)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-140', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Afijo que se añade al comienzo de una palabra para formar una palabra derivada.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-140-OP-A', 'COLMIL-LEN-140', 'A', 'Son clases de morfemas que permiten crear nuevas palabras o modificar a las mismas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-140-OP-B', 'COLMIL-LEN-140', 'B', 'Parasíntesis, dando lugar a las palabras parasintéticas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-140-OP-C', 'COLMIL-LEN-140', 'C', 'Es la ciencia que describe y clasifica a las palabras recurriendo al monema.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-140-OP-D', 'COLMIL-LEN-140', 'D', 'Afijo que se añade al comienzo de una palabra para formar una palabra derivada.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-141
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-141', 'colmil', 'tema_colmil_morfolog_a_y_formaci_n_de_palabras', '¿Qué es el sufijo?', 'Media', 757)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-141', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Afijo que se añade al final de una palabra para formar una palabra derivada.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-141-OP-A', 'COLMIL-LEN-141', 'A', 'Afijo que se añade al final de una palabra para formar una palabra derivada.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-141-OP-B', 'COLMIL-LEN-141', 'B', 'Relato o composición literaria en prosa que proporciona una enseñanza o consejo moral.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-141-OP-C', 'COLMIL-LEN-141', 'C', 'Es la ciencia que describe y clasifica a las palabras recurriendo al monema.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-141-OP-D', 'COLMIL-LEN-141', 'D', 'Porque el lexema no sufre ninguna modificación', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-142
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-142', 'colmil', 'tema_colmil_sem_ntica_y_vicios_de_dicci_n', '¿De qué se trata la polisemia?', 'Media', 758)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-142', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es cuando una palabra tiene varios significados.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-142-OP-A', 'COLMIL-LEN-142', 'A', 'Palabras con significado diferente y escritura igual.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-142-OP-B', 'COLMIL-LEN-142', 'B', 'Palabras con significado contrario, opuesto y diferente escritura.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-142-OP-C', 'COLMIL-LEN-142', 'C', 'Es cuando una palabra tiene varios significados.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-142-OP-D', 'COLMIL-LEN-142', 'D', 'Fonética, fonología, morfología, sintaxis y semántica.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-143
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-143', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué son las palabras monosémicas?', 'Media', 759)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-143', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es cuando la palabra solo tiene un significado único.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-143-OP-A', 'COLMIL-LEN-143', 'A', 'Es cuando la palabra solo tiene un significado único.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-143-OP-B', 'COLMIL-LEN-143', 'B', 'Es lo que se quiere transmitir, la información.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-143-OP-C', 'COLMIL-LEN-143', 'C', 'Palabras de significado particular que son parte de otra palabra de significado general.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-143-OP-D', 'COLMIL-LEN-143', 'D', 'Lingüística y antiguamente era la gramática.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-144
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-144', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿A qué se dice gentilicios?', 'Media', 760)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-144', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Indica la procedencia geográfica.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-144-OP-A', 'COLMIL-LEN-144', 'A', 'Por dos o más proposiciones.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-144-OP-B', 'COLMIL-LEN-144', 'B', 'Gramática sincrónica.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-144-OP-C', 'COLMIL-LEN-144', 'C', 'Las oraciones.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-144-OP-D', 'COLMIL-LEN-144', 'D', 'Indica la procedencia geográfica.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-145
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-145', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Qué es la oración unimembre?', 'Media', 761)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-145', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son las que contienen un solo elemento sintáctico: Sujeto o Predicado.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-145-OP-A', 'COLMIL-LEN-145', 'A', 'Son las que poseen dos miembros: Sujeto y Predicado', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-145-OP-B', 'COLMIL-LEN-145', 'B', 'Error en la sintaxis o en la conjugación verbal que le quitan pureza y exactitud a un idioma.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-145-OP-C', 'COLMIL-LEN-145', 'C', 'Son las que contienen un solo elemento sintáctico: Sujeto o Predicado.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-145-OP-D', 'COLMIL-LEN-145', 'D', 'Los que no tienen un sujeto que realiza la acción.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-146
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-146', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Qué es la oración bimembre?', 'Media', 762)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-146', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son las que poseen dos miembros: Sujeto y Predicado".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-146-OP-A', 'COLMIL-LEN-146', 'A', 'Son las que poseen dos miembros: Sujeto y Predicado', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-146-OP-B', 'COLMIL-LEN-146', 'B', 'Sustantivas, adjetivas y adverbiales.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-146-OP-C', 'COLMIL-LEN-146', 'C', 'Dos tipos de predicado: Verbal y Nominal.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-146-OP-D', 'COLMIL-LEN-146', 'D', 'Aquella que tiene un solo verbo (simple, compuesto o perífrasis verbal)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-147
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-147', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Cuántas clases de predicado existen?', 'Media', 763)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-147', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Dos tipos de predicado: Verbal y Nominal.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-147-OP-A', 'COLMIL-LEN-147', 'A', 'Sustantivas, adjetivas y adverbiales.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-147-OP-B', 'COLMIL-LEN-147', 'B', 'Dos tipos de predicado: Verbal y Nominal.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-147-OP-C', 'COLMIL-LEN-147', 'C', 'Oración principal, oraciones secundarias, coherencia y cohesión.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-147-OP-D', 'COLMIL-LEN-147', 'D', 'Los que no tienen un sujeto que realiza la acción.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-148
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-148', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Cuáles son las clases de verbo que existen?', 'Media', 764)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-148', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Copulativo, predicativo, transitivo, intransitivo, reflexivo, reciproco, impersonal, defectivo, regular, irregular, perífrasis verbal y auxiliares.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-148-OP-A', 'COLMIL-LEN-148', 'A', 'Copulativo, predicativo, transitivo, intransitivo, reflexivo, reciproco, impersonal, defectivo, regular, irregular, perífrasis verbal y auxiliares.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-148-OP-B', 'COLMIL-LEN-148', 'B', 'Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-148-OP-C', 'COLMIL-LEN-148', 'C', 'Son palabras que acompañan al sustantivo para concretarlo y delimitarlo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-148-OP-D', 'COLMIL-LEN-148', 'D', 'La palabra que remplaza, sustituye o va en lugar de un sustantivo anteriormente mencionado.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-149
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-149', 'colmil', 'tema_colmil_morfolog_a_y_formaci_n_de_palabras', '¿Por qué se le dice verbo regular?', 'Media', 765)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-149', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Porque el lexema no sufre ninguna modificación".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-149-OP-A', 'COLMIL-LEN-149', 'A', 'Morfema flexivo-Desinencias', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-149-OP-B', 'COLMIL-LEN-149', 'B', 'Independientes y dependientes (flexiones y afijos)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-149-OP-C', 'COLMIL-LEN-149', 'C', 'Porque el lexema no sufre ninguna modificación', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-149-OP-D', 'COLMIL-LEN-149', 'D', 'Parasíntesis, dando lugar a las palabras parasintéticas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-150
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-150', 'colmil', 'tema_colmil_morfolog_a_y_formaci_n_de_palabras', '¿Por qué se le dice verbo irregular?', 'Media', 766)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-150', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Porque el lexema sufre una modificación total o parcial".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-150-OP-A', 'COLMIL-LEN-150', 'A', 'Para modificar el significado de una palabra y eso permite crear nuevas palabras.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-150-OP-B', 'COLMIL-LEN-150', 'B', 'Porque el lexema sufre una modificación total o parcial', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-150-OP-C', 'COLMIL-LEN-150', 'C', 'Porque el lexema no sufre ninguna modificación', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-150-OP-D', 'COLMIL-LEN-150', 'D', 'Parasíntesis, dando lugar a las palabras parasintéticas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-151
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-151', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Cuándo se dice que es un verbo transitivo?', 'Media', 767)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-151', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Aquellos que tiene un objeto directo".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-151-OP-A', 'COLMIL-LEN-151', 'A', 'Oraciones compuestas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-151-OP-B', 'COLMIL-LEN-151', 'B', 'Aquellos que tiene un objeto directo', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-151-OP-C', 'COLMIL-LEN-151', 'C', 'Modo subjuntivo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-151-OP-D', 'COLMIL-LEN-151', 'D', 'Positivo, comparativo y superlativo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-152
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-152', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Cuándo se dice que es un verbo intransitivo?', 'Media', 768)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-152', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Aquellos que mantienen la acción en sí mismos.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-152-OP-A', 'COLMIL-LEN-152', 'A', 'Aquellos que tiene un objeto directo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-152-OP-B', 'COLMIL-LEN-152', 'B', 'A las preposiciones', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-152-OP-C', 'COLMIL-LEN-152', 'C', 'La preposición “a” y “para”, actualmente es solo la primera preposición.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-152-OP-D', 'COLMIL-LEN-152', 'D', 'Aquellos que mantienen la acción en sí mismos.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-153
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-153', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Qué son los verbos impersonales?', 'Media', 769)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-153', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los que no tienen un sujeto que realiza la acción.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-153-OP-A', 'COLMIL-LEN-153', 'A', 'Los que no tienen un sujeto que realiza la acción.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-153-OP-B', 'COLMIL-LEN-153', 'B', 'Concepto, proposición y palabras de enlace y líneas de conexión.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-153-OP-C', 'COLMIL-LEN-153', 'C', 'Dos tipos de predicado: Verbal y Nominal.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-153-OP-D', 'COLMIL-LEN-153', 'D', 'Son las que poseen dos miembros: Sujeto y Predicado', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-154
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-154', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Por qué se dice verbo defectivo?', 'Media', 770)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-154', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los que carecen de alguna conjugación.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-154-OP-A', 'COLMIL-LEN-154', 'A', 'Oraciones compuestas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-154-OP-B', 'COLMIL-LEN-154', 'B', 'Los que carecen de alguna conjugación.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-154-OP-C', 'COLMIL-LEN-154', 'C', 'Tiempo, persona, modo, aspecto, voz y número.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-154-OP-D', 'COLMIL-LEN-154', 'D', 'Los verbos transitivos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-155
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-155', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Por qué se denomina verbo reflexivo?', 'Media', 771)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-155', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Acción recae sobre el mismo sujeto que la realiza.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-155-OP-A', 'COLMIL-LEN-155', 'A', 'Oración principal, oraciones secundarias, coherencia y cohesión.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-155-OP-B', 'COLMIL-LEN-155', 'B', 'Son las que poseen dos miembros: Sujeto y Predicado', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-155-OP-C', 'COLMIL-LEN-155', 'C', 'Acción recae sobre el mismo sujeto que la realiza.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-155-OP-D', 'COLMIL-LEN-155', 'D', 'Sustantivas, adjetivas y adverbiales.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-156
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-156', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Cuándo se dice que es un verbo recíproco?', 'Media', 772)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-156', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Cuando la acción la realizan varias personas y ellos mismos se benefician recíprocamente.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-156-OP-A', 'COLMIL-LEN-156', 'A', 'Copulativo, predicativo, transitivo, intransitivo, reflexivo, reciproco, impersonal, defectivo, regular, irregular, perífrasis verbal y auxiliares.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-156-OP-B', 'COLMIL-LEN-156', 'B', 'Tiempo, persona, modo, aspecto, voz y número.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-156-OP-C', 'COLMIL-LEN-156', 'C', 'Cuando la acción la realizan varias personas y ellos mismos se benefician recíprocamente.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-156-OP-D', 'COLMIL-LEN-156', 'D', 'Los que carecen de alguna conjugación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-157
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-157', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Qué son los verbos copulativos?', 'Media', 773)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-157', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son verbos que sirven para conectar al sujeto con su descripción denominado como atributo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-157-OP-A', 'COLMIL-LEN-157', 'A', 'Error en la sintaxis o en la conjugación verbal que le quitan pureza y exactitud a un idioma.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-157-OP-B', 'COLMIL-LEN-157', 'B', 'Son las que poseen dos miembros: Sujeto y Predicado', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-157-OP-C', 'COLMIL-LEN-157', 'C', 'Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-157-OP-D', 'COLMIL-LEN-157', 'D', 'Son verbos que sirven para conectar al sujeto con su descripción denominado como atributo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-158
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-158', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Quiénes son los verbos predicativos?', 'Media', 774)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-158', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la clase de verbo cuyo significado denota una acción.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-158-OP-A', 'COLMIL-LEN-158', 'A', 'Es la clase de verbo cuyo significado denota una acción.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-158-OP-B', 'COLMIL-LEN-158', 'B', 'Es un determinante que precisa al sustantivo y concuerda con este en género y número.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-158-OP-C', 'COLMIL-LEN-158', 'C', 'Indican proximidad o lejanía respecto a las personas que hablan y escuchan.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-158-OP-D', 'COLMIL-LEN-158', 'D', 'A las preposiciones', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-159
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-159', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué son los hipónimos?', 'Media', 775)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-159', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras de significado particular que son parte de otra palabra de significado general.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-159-OP-A', 'COLMIL-LEN-159', 'A', 'Es la ciencia que estudia cómo se producen y se perciben los sonidos de una lengua.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-159-OP-B', 'COLMIL-LEN-159', 'B', 'Palabras de significado particular que son parte de otra palabra de significado general.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-159-OP-C', 'COLMIL-LEN-159', 'C', 'Es la explicación y desarrollo de un tema seleccionado ante un público que se basa en ciertas reglas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-159-OP-D', 'COLMIL-LEN-159', 'D', 'Es un sistema de signos ordenados en un lenguaje que producen información y significación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-160
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-160', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué son los hiperónimos?', 'Media', 776)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-160', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Término general que engloba a otro término más específico.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-160-OP-A', 'COLMIL-LEN-160', 'A', 'El resumen es la exposición breve oral o escrita, de lo esencial de un tema o materia.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-160-OP-B', 'COLMIL-LEN-160', 'B', 'Término general que engloba a otro término más específico.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-160-OP-C', 'COLMIL-LEN-160', 'C', 'Gramática sincrónica.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-160-OP-D', 'COLMIL-LEN-160', 'D', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-161
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-161', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Qué es la locución?', 'Media', 777)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-161', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la combinación de dos o más palabras que funcionan como una unidad, y cuyo significado no se puede deducir de las palabras que la componen.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-161-OP-A', 'COLMIL-LEN-161', 'A', 'Es cualquier problema fisiológico, que sea en el cuerpo del receptor o emisor, que interfiera con la comunicación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-161-OP-B', 'COLMIL-LEN-161', 'B', 'Es la combinación de dos o más palabras que funcionan como una unidad, y cuyo significado no se puede deducir de las palabras que la componen.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-161-OP-C', 'COLMIL-LEN-161', 'C', 'Función apelativa o conativa. (Según funciones del lenguaje) Es quien escucha y decodifica el mensaje. (Dentro de un proceso comunicativo)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-161-OP-D', 'COLMIL-LEN-161', 'D', 'Es quien realiza la acción o de lo que se habla en la oración.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-162
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-162', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿En qué consiste el loísmo?', 'Media', 778)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-162', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "lo"".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-162-OP-A', 'COLMIL-LEN-162', 'A', 'Son: Coordinantes y subordinantes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-162-OP-B', 'COLMIL-LEN-162', 'B', 'Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-162-OP-C', 'COLMIL-LEN-162', 'C', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "lo"', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-162-OP-D', 'COLMIL-LEN-162', 'D', 'Es un determinante que precisa al sustantivo y concuerda con este en género y número.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-163
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-163', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿En qué consiste el laísmo?', 'Media', 779)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-163', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "la"".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-163-OP-A', 'COLMIL-LEN-163', 'A', 'Tiempo, persona, modo, aspecto, voz y número.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-163-OP-B', 'COLMIL-LEN-163', 'B', 'Es la sustitución de los pronombres personales “lo” y “la” (que representa al objeto directo) por “le”', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-163-OP-C', 'COLMIL-LEN-163', 'C', 'Son palabras que acompañan al sustantivo para concretarlo y delimitarlo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-163-OP-D', 'COLMIL-LEN-163', 'D', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "la"', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-164
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-164', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Por qué se denomina Leísmo?', 'Media', 780)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-164', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la sustitución de los pronombres personales “lo” y “la” (que representa al objeto directo) por “le”".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-164-OP-A', 'COLMIL-LEN-164', 'A', 'Los que carecen de alguna conjugación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-164-OP-B', 'COLMIL-LEN-164', 'B', 'Es la sustitución de los pronombres personales “lo” y “la” (que representa al objeto directo) por “le”', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-164-OP-C', 'COLMIL-LEN-164', 'C', 'Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-164-OP-D', 'COLMIL-LEN-164', 'D', 'Tiempo, persona, modo, aspecto, voz y número.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-165
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-165', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la coherencia?', 'Media', 781)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-165', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-165-OP-A', 'COLMIL-LEN-165', 'A', 'Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-165-OP-B', 'COLMIL-LEN-165', 'B', 'Son palabras que derivan de otra palabra conocida como primitiva.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-165-OP-C', 'COLMIL-LEN-165', 'C', 'Son proposiciones que están conectadas principalmente por comas "," o puntos y coma ";" o dos puntos (:) y no presentan palabras como nexos de unión.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-165-OP-D', 'COLMIL-LEN-165', 'D', 'Para diferenciar el significado y dar entonación en cada palabra.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-166
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-166', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la cohesión?', 'Media', 782)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-166', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Está asociada a las relaciones que se establecen entre los propios elementos que componen el texto(es decir, las oraciones) y los vínculos que establecen entre sí para asegurar la correcta transmisión del mensaje.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-166-OP-A', 'COLMIL-LEN-166', 'A', 'Uso habitual de dos lenguas indistintamente por parte de un individuo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-166-OP-B', 'COLMIL-LEN-166', 'B', 'Son aquellos en los que, además de informar de un suceso o acontecimiento, el periodista expresa su opinión.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-166-OP-C', 'COLMIL-LEN-166', 'C', 'Está asociada a las relaciones que se establecen entre los propios elementos que componen el texto(es decir, las oraciones) y los vínculos que establecen entre sí para asegurar la correcta transmisión del mensaje.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-166-OP-D', 'COLMIL-LEN-166', 'D', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-167
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-167', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Por qué se llama oración coordinada?', 'Media', 783)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-167', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son aquellas que por medio de un nexo coordinante (conjunción) tienen una relación entre dos o más proposiciones independientes.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-167-OP-A', 'COLMIL-LEN-167', 'A', 'Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-167-OP-B', 'COLMIL-LEN-167', 'B', 'Son aquellas que por medio de un nexo coordinante (conjunción) tienen una relación entre dos o más proposiciones independientes.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-167-OP-C', 'COLMIL-LEN-167', 'C', 'Son las que contienen un solo elemento sintáctico: Sujeto o Predicado.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-167-OP-D', 'COLMIL-LEN-167', 'D', 'Se refieren a un referente anterior, o antecedente, e introducen una proposición subordinada adjetiva de la que forman parte.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-168
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-168', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿En qué consiste las oraciones yuxtapuestas?', 'Media', 784)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-168', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son proposiciones que están conectadas principalmente por comas "," o puntos y coma ";" o dos puntos (:) y no presentan palabras como nexos de unión.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-168-OP-A', 'COLMIL-LEN-168', 'A', 'Son herramientas gráficas para organizar y representar el conocimiento.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-168-OP-B', 'COLMIL-LEN-168', 'B', 'Son proposiciones que están conectadas principalmente por comas "," o puntos y coma ";" o dos puntos (:) y no presentan palabras como nexos de unión.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-168-OP-C', 'COLMIL-LEN-168', 'C', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-168-OP-D', 'COLMIL-LEN-168', 'D', 'Es una expresión fija cuyo significado no puede deducirse de las palabras que la componen.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-169
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-169', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Qué es la perífrasis Verbal?', 'Media', 785)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-169', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una construcción compuesta de al menos dos formas verbales: la primera llamada auxiliar (verbo conjugado) y la otra como verbo principal (un verboide) y pueden tener un nexo entre ellos.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-169-OP-A', 'COLMIL-LEN-169', 'A', 'Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-169-OP-B', 'COLMIL-LEN-169', 'B', 'Lugar, tiempo, modo, causa, cantidad, interrogativos, afirmativos, negación, duda.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-169-OP-C', 'COLMIL-LEN-169', 'C', 'El que nombra o designa: personas, animas, cosas, pensamientos, sentimientos, alimentos e ideales.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-169-OP-D', 'COLMIL-LEN-169', 'D', 'Es una construcción compuesta de al menos dos formas verbales: la primera llamada auxiliar (verbo conjugado) y la otra como verbo principal (un verboide) y pueden tener un nexo entre ellos.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-170
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-170', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la aposición?', 'Media', 786)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-170', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una construcción elementos que se encuentra entre comas y donde uno especifica al otro.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-170-OP-A', 'COLMIL-LEN-170', 'A', 'Expresa el destinatario o beneficiario de la acción.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-170-OP-B', 'COLMIL-LEN-170', 'B', 'Es el relato de un acontecimiento de actualidad que suscita el interés del público.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-170-OP-C', 'COLMIL-LEN-170', 'C', 'Es una construcción elementos que se encuentra entre comas y donde uno especifica al otro.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-170-OP-D', 'COLMIL-LEN-170', 'D', 'Lengua que una persona adquiere en su entorno familiar y mediante la cual se comunica normalmente.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-171
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-171', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cuándo se da los términos homónimos?', 'Media', 787)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-171', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son palabras que tiene un significado diferente pero pueden tener una escritura o una pronunciación igual.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-171-OP-A', 'COLMIL-LEN-171', 'A', 'Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-171-OP-B', 'COLMIL-LEN-171', 'B', 'Es una construcción elementos que se encuentra entre comas y donde uno especifica al otro.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-171-OP-C', 'COLMIL-LEN-171', 'C', 'Son palabras que tiene un significado diferente pero pueden tener una escritura o una pronunciación igual.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-171-OP-D', 'COLMIL-LEN-171', 'D', 'Lineal Horizontal, Estructural, de Realce y Lateral.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-172
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-172', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué son los géneros literarios?', 'Media', 788)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-172', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son los distintos grupos o categorías en que podemos clasificar las obras literarias atendiendo a su contenido.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-172-OP-A', 'COLMIL-LEN-172', 'A', 'Consiste en un texto expositivo-argumentativo, normalmente no firmado, que explica, valora y juzga un hecho noticioso de especial importancia.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-172-OP-B', 'COLMIL-LEN-172', 'B', 'Son los distintos grupos o categorías en que podemos clasificar las obras literarias atendiendo a su contenido.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-172-OP-C', 'COLMIL-LEN-172', 'C', 'Es aquel que representa algún episodio o conflicto de la vida de los seres humanos por medio del diálogo de los personajes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-172-OP-D', 'COLMIL-LEN-172', 'D', 'A qué nos referimos cuándo hablamos de un sistema de signos ordenados en un lenguaje que producen información y significación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-173
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-173', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué son los géneros periodísticos?', 'Media', 789)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-173', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son formas de expresión escrita que difieren según las necesidades u objetivos de quien lo hace.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-173-OP-A', 'COLMIL-LEN-173', 'A', 'Es lo que se quiere transmitir, la información.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-173-OP-B', 'COLMIL-LEN-173', 'B', 'Son formas de expresión escrita que difieren según las necesidades u objetivos de quien lo hace.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-173-OP-C', 'COLMIL-LEN-173', 'C', 'Es el relato de un acontecimiento de actualidad que suscita el interés del público.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-173-OP-D', 'COLMIL-LEN-173', 'D', 'Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo pequeño.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-174
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-174', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cuál es el objetivo del género informativo?', 'Media', 790)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-174', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Su objetivo es entregar información de actualidad.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-174-OP-A', 'COLMIL-LEN-174', 'A', 'Su objetivo es entregar información de actualidad.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-174-OP-B', 'COLMIL-LEN-174', 'B', 'Descriptivo, narrativo, argumentativo, expositivo, dialogado e instructivo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-174-OP-C', 'COLMIL-LEN-174', 'C', 'Uso habitual de dos lenguas indistintamente por parte de un individuo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-174-OP-D', 'COLMIL-LEN-174', 'D', '3 tipos de puntos que son: seguido, aparte y final.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-175
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-175', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la lectura?', 'Media', 791)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-175', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Actividad que consiste en construir, descifrar e interpretar el significado de cualquier tipo de signo que nos proporciona conocimiento.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-175-OP-A', 'COLMIL-LEN-175', 'A', 'Lineal Horizontal, Estructural, de Realce y Lateral.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-175-OP-B', 'COLMIL-LEN-175', 'B', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-175-OP-C', 'COLMIL-LEN-175', 'C', 'La semiología es una ciencia que se encarga del estudio de los signos en la vida social.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-175-OP-D', 'COLMIL-LEN-175', 'D', 'Actividad que consiste en construir, descifrar e interpretar el significado de cualquier tipo de signo que nos proporciona conocimiento.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-176
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-176', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la exposición académica?', 'Media', 792)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-176', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la explicación y desarrollo de un tema seleccionado ante un público que se basa en ciertas reglas.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-176-OP-A', 'COLMIL-LEN-176', 'A', 'Es una construcción elementos que se encuentra entre comas y donde uno especifica al otro.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-176-OP-B', 'COLMIL-LEN-176', 'B', 'Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-176-OP-C', 'COLMIL-LEN-176', 'C', 'Variedad de una lengua que se habla en un territorio determinado.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-176-OP-D', 'COLMIL-LEN-176', 'D', 'Es la explicación y desarrollo de un tema seleccionado ante un público que se basa en ciertas reglas.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-177
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-177', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la hoja de vida?', 'Media', 793)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-177', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-177-OP-A', 'COLMIL-LEN-177', 'A', '3 tipos de puntos que son: seguido, aparte y final.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-177-OP-B', 'COLMIL-LEN-177', 'B', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-177-OP-C', 'COLMIL-LEN-177', 'C', 'Es aquella obra de arte que se presenta en forma escrita, táctil u oral.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-177-OP-D', 'COLMIL-LEN-177', 'D', 'Son palabras con significado contrario/opuesto y escritura diferente.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-178
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-178', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Qué es la conjugación?', 'Media', 794)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-178', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-178-OP-A', 'COLMIL-LEN-178', 'A', 'Son palabras que acompañan al sustantivo para concretarlo y delimitarlo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-178-OP-B', 'COLMIL-LEN-178', 'B', 'Son las formas no personales del verbo: infinitivo, gerundio y participio.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-178-OP-C', 'COLMIL-LEN-178', 'C', 'Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-178-OP-D', 'COLMIL-LEN-178', 'D', 'Cuando la acción la realizan varias personas y ellos mismos se benefician recíprocamente.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-179
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-179', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Qué son los verbos de régimen?', 'Media', 795)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-179', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son una variante de los verbos transitivos que requieren un complemento obligatorio que va introducido por una preposición.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-179-OP-A', 'COLMIL-LEN-179', 'A', 'Son una variante de los verbos transitivos que requieren un complemento obligatorio que va introducido por una preposición.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-179-OP-B', 'COLMIL-LEN-179', 'B', 'Aquellos que mantienen la acción en sí mismos.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-179-OP-C', 'COLMIL-LEN-179', 'C', 'Copulativo, predicativo, transitivo, intransitivo, reflexivo, reciproco, impersonal, defectivo, regular, irregular, perífrasis verbal y auxiliares.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-179-OP-D', 'COLMIL-LEN-179', 'D', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "la"', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-180
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-180', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Cómo se llama a la categoría gramatical invariable que sirve de enlace para las oraciones y frases?', 'Media', 796)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-180', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Conjunción".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-180-OP-A', 'COLMIL-LEN-180', 'A', 'Son: Coordinantes y subordinantes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-180-OP-B', 'COLMIL-LEN-180', 'B', 'Adverbios', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-180-OP-C', 'COLMIL-LEN-180', 'C', 'Conjunción', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-180-OP-D', 'COLMIL-LEN-180', 'D', 'Modo subjuntivo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-181
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-181', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Cuáles son los dos tipos de conjunciones?', 'Media', 797)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-181', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son: Coordinantes y subordinantes.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-181-OP-A', 'COLMIL-LEN-181', 'A', 'Oraciones compuestas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-181-OP-B', 'COLMIL-LEN-181', 'B', 'Aquellos que tiene un objeto directo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-181-OP-C', 'COLMIL-LEN-181', 'C', 'Son: Coordinantes y subordinantes.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-181-OP-D', 'COLMIL-LEN-181', 'D', 'Es la clase de verbo cuyo significado denota una acción.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-182
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-182', 'colmil', 'tema_colmil_morfolog_a_y_formaci_n_de_palabras', '¿Para qué sirven los prefijos y sufijos?', 'Media', 798)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-182', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Para modificar el significado de una palabra y eso permite crear nuevas palabras.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-182-OP-A', 'COLMIL-LEN-182', 'A', 'Es la ciencia que describe y clasifica a las palabras recurriendo al monema.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-182-OP-B', 'COLMIL-LEN-182', 'B', 'Independientes y dependientes (flexiones y afijos)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-182-OP-C', 'COLMIL-LEN-182', 'C', 'Para modificar el significado de una palabra y eso permite crear nuevas palabras.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-182-OP-D', 'COLMIL-LEN-182', 'D', 'Morfema flexivo-Desinencias', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-183
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-183', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Qué es la monografía?', 'Media', 799)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-183', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un documento escrito que tiene la función de informar de forma argumentativa sobre un tema.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-183-OP-A', 'COLMIL-LEN-183', 'A', 'Es un documento escrito que tiene la función de informar de forma argumentativa sobre un tema.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-183-OP-B', 'COLMIL-LEN-183', 'B', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-183-OP-C', 'COLMIL-LEN-183', 'C', 'Alterna las acciones. Utiliza siempre dos conjunciones: bien /bien, unas /otras, ora /ora, etc.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-183-OP-D', 'COLMIL-LEN-183', 'D', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-184
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-184', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cuál es la función de la monografía?', 'Media', 800)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-184', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Estudio detallado sobre un aspecto concreto y particular de una materia.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-184-OP-A', 'COLMIL-LEN-184', 'A', 'Es el medio por el cual se envía el mensaje.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-184-OP-B', 'COLMIL-LEN-184', 'B', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-184-OP-C', 'COLMIL-LEN-184', 'C', 'Son las que afirman o niegan.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-184-OP-D', 'COLMIL-LEN-184', 'D', 'Es quien realiza la acción o de lo que se habla en la oración.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-185
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-185', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Qué es la oración compuesta?', 'Media', 801)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-185', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Aquella que tiene dos o más verbos.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-185-OP-A', 'COLMIL-LEN-185', 'A', 'El dequeísmo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-185-OP-B', 'COLMIL-LEN-185', 'B', 'Sustantivas, adjetivas y adverbiales.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-185-OP-C', 'COLMIL-LEN-185', 'C', 'Dos tipos de predicado: Verbal y Nominal.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-185-OP-D', 'COLMIL-LEN-185', 'D', 'Aquella que tiene dos o más verbos.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-186
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-186', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cuáles son los modos como accidentes gramaticales y en cuántos se dividen?', 'Media', 802)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-186', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Modo indicativo (10), subjuntivo (6) e imperativo (1).".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-186-OP-A', 'COLMIL-LEN-186', 'A', 'Modo indicativo (10), subjuntivo (6) e imperativo (1).', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-186-OP-B', 'COLMIL-LEN-186', 'B', 'Es un conjunto de letras orales o escritas que tiene significado.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-186-OP-C', 'COLMIL-LEN-186', 'C', 'Término general que engloba a otro término más específico.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-186-OP-D', 'COLMIL-LEN-186', 'D', 'Es una palabra o frase que se toma de otro idioma.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-187
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-187', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Qué son las interjecciones?', 'Media', 803)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-187', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sintácticamente funciona como oración independiente con significado completo. Morfológicamente es invariable y suele ir entre signos de exclamación y semánticamente expresa sentimientos muy vivos.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-187-OP-A', 'COLMIL-LEN-187', 'A', 'Es una combinación de palabras que desempeña alguna función sintáctica dentro de la oración.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-187-OP-B', 'COLMIL-LEN-187', 'B', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-187-OP-C', 'COLMIL-LEN-187', 'C', 'Son oraciones excluyentes que son separadas por la conjunción disyuntiva', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-187-OP-D', 'COLMIL-LEN-187', 'D', 'Sintácticamente funciona como oración independiente con significado completo. Morfológicamente es invariable y suele ir entre signos de exclamación y semánticamente expresa sentimientos muy vivos.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-188
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-188', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Qué estudia la gramática?', 'Media', 804)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-188', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el estudio de las reglas y principios de una lengua que rigen la forma de usar y organizar palabras en una oración.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-188-OP-A', 'COLMIL-LEN-188', 'A', 'Aquella que tiene un solo verbo (simple, compuesto o perífrasis verbal)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-188-OP-B', 'COLMIL-LEN-188', 'B', 'Es el estudio de las reglas y principios de una lengua que rigen la forma de usar y organizar palabras en una oración.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-188-OP-C', 'COLMIL-LEN-188', 'C', 'Concepto, proposición y palabras de enlace y líneas de conexión.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-188-OP-D', 'COLMIL-LEN-188', 'D', 'Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-189
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-189', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Cuál es la categoría gramatical que expresa las cualidades de los sustantivos a los que se refiere, acompaña al sustantivo?', 'Media', 805)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-189', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los adjetivos calificativos".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-189-OP-A', 'COLMIL-LEN-189', 'A', 'Los adjetivos calificativos', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-189-OP-B', 'COLMIL-LEN-189', 'B', 'Los que carecen de alguna conjugación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-189-OP-C', 'COLMIL-LEN-189', 'C', 'Pronombres reflexivos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-189-OP-D', 'COLMIL-LEN-189', 'D', 'Adjetivo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-190
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-190', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cuáles son los tipos de género periodístico?', 'Media', 806)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-190', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son: informativo, opinión, interpretativo".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-190-OP-A', 'COLMIL-LEN-190', 'A', 'Son: informativo, opinión, interpretativo', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-190-OP-B', 'COLMIL-LEN-190', 'B', 'Son aquellos que hablan de algo que conocemos y podemos identificar.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-190-OP-C', 'COLMIL-LEN-190', 'C', 'Para diferenciar el significado y dar entonación en cada palabra.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-190-OP-D', 'COLMIL-LEN-190', 'D', 'Gramática sincrónica.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-191
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-191', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la redacción?', 'Media', 807)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-191', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-191-OP-A', 'COLMIL-LEN-191', 'A', 'Es aquella obra de arte que se presenta en forma escrita, táctil u oral.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-191-OP-B', 'COLMIL-LEN-191', 'B', 'Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-191-OP-C', 'COLMIL-LEN-191', 'C', 'Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-191-OP-D', 'COLMIL-LEN-191', 'D', 'Son palabras que tiene un significado diferente pero pueden tener una escritura o una pronunciación igual.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-192
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-192', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cuál es la finalidad del género de opinión dentro de los géneros periodísticos?', 'Media', 808)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-192', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Expresar el punto de vista de quién escribe, que interpreta y comenta la realidad, evalúa las circunstancias en que se han producido los hechos, y expresa juicios sobre los motivos y sobre las consecuencias que puedan derivarse de ellas.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-192-OP-A', 'COLMIL-LEN-192', 'A', 'Expresar el punto de vista de quién escribe, que interpreta y comenta la realidad, evalúa las circunstancias en que se han producido los hechos, y expresa juicios sobre los motivos y sobre las consecuencias que puedan derivarse de ellas.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-192-OP-B', 'COLMIL-LEN-192', 'B', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-192-OP-C', 'COLMIL-LEN-192', 'C', 'Es un diagrama usado para representar palabras, ideas, tareas, dibujos, u otros conceptos ligados y dispuestos radialmente alrededor de una palabra clave o de una idea central. Utiliza colores e imágenes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-192-OP-D', 'COLMIL-LEN-192', 'D', 'Estudia el conjunto de reglas que rigen a un idioma o lengua en un momento concreto de su evolución.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-193
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-193', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cuáles son los géneros de opinión?', 'Media', 809)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-193', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El editorial, el artículo de opinión, y sus modalidades el comentario o la columna, la crítica y las cartas al director.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-193-OP-A', 'COLMIL-LEN-193', 'A', 'Es una palabra o frase que se toma de otro idioma.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-193-OP-B', 'COLMIL-LEN-193', 'B', 'El editorial, el artículo de opinión, y sus modalidades el comentario o la columna, la crítica y las cartas al director.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-193-OP-C', 'COLMIL-LEN-193', 'C', 'Expresa el destinatario o beneficiario de la acción.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-193-OP-D', 'COLMIL-LEN-193', 'D', 'Abreviatura formada por las letras iniciales de una frase o de una expresión que son normalmente nombres de instituciones, empresas, etc.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-194
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-194', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿A qué se refiere el género interpretativo?', 'Media', 810)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-194', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son aquellos en los que, además de informar de un suceso o acontecimiento, el periodista expresa su opinión.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-194-OP-A', 'COLMIL-LEN-194', 'A', 'Es la ciencia que estudia cómo se producen y se perciben los sonidos de una lengua.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-194-OP-B', 'COLMIL-LEN-194', 'B', 'Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-194-OP-C', 'COLMIL-LEN-194', 'C', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-194-OP-D', 'COLMIL-LEN-194', 'D', 'Son aquellos en los que, además de informar de un suceso o acontecimiento, el periodista expresa su opinión.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-195
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-195', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la noticia?', 'Media', 811)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-195', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el relato de un acontecimiento de actualidad que suscita el interés del público.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-195-OP-A', 'COLMIL-LEN-195', 'A', 'Son palabras que no deriva de ninguna otra palabra.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-195-OP-B', 'COLMIL-LEN-195', 'B', 'Palabras compuestas y palabras simples.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-195-OP-C', 'COLMIL-LEN-195', 'C', 'Lineal Horizontal, Estructural, de Realce y Lateral.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-195-OP-D', 'COLMIL-LEN-195', 'D', 'Es el relato de un acontecimiento de actualidad que suscita el interés del público.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-196
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-196', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cuáles son las funciones que cumple la crítica?', 'Media', 812)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-196', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La crítica periodística cumple tres funciones simultáneas: informa, orienta y educa a los lectores.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-196-OP-A', 'COLMIL-LEN-196', 'A', 'Es el medio por el cual se envía el mensaje.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-196-OP-B', 'COLMIL-LEN-196', 'B', 'Separa dos párrafos distintos de contenidos diferentes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-196-OP-C', 'COLMIL-LEN-196', 'C', 'Convencer o persuadir al receptor para que actúe de una manera determinada.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-196-OP-D', 'COLMIL-LEN-196', 'D', 'La crítica periodística cumple tres funciones simultáneas: informa, orienta y educa a los lectores.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-197
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-197', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Con que otro nombre se lo conoce al acento diacrítico?', 'Media', 813)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-197', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Acento distinto".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-197-OP-A', 'COLMIL-LEN-197', 'A', 'Hiato o Adiptongo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-197-OP-B', 'COLMIL-LEN-197', 'B', 'Sílaba Tónica', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-197-OP-C', 'COLMIL-LEN-197', 'C', 'Acento distinto', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-197-OP-D', 'COLMIL-LEN-197', 'D', 'Virgulilla', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-198
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-198', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Cuál es el otro nombre con el que se lo conoce al acento prosódico?', 'Media', 814)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-198', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Acento Tónico, Intensidad o Arsis.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-198-OP-A', 'COLMIL-LEN-198', 'A', 'Signos de interrogación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-198-OP-B', 'COLMIL-LEN-198', 'B', 'Acento Tónico, Intensidad o Arsis.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-198-OP-C', 'COLMIL-LEN-198', 'C', 'Esdrújulas y sobreesdrújulas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-198-OP-D', 'COLMIL-LEN-198', 'D', 'Palabras agudas (u oxítonas).', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-199
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-199', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cuáles son los tipos de signos que existen?', 'Media', 815)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-199', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Indicio, icono y símbolo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-199-OP-A', 'COLMIL-LEN-199', 'A', 'Las oraciones.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-199-OP-B', 'COLMIL-LEN-199', 'B', 'Parasintéticas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-199-OP-C', 'COLMIL-LEN-199', 'C', 'Indicio, icono y símbolo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-199-OP-D', 'COLMIL-LEN-199', 'D', 'Homógrafas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-200
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-200', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cuál es el modo que expresa la acción en forma de ruego o mandato?', 'Media', 816)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-200', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Modo Imperativo".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-200-OP-A', 'COLMIL-LEN-200', 'A', 'Palabras compuestas y palabras simples.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-200-OP-B', 'COLMIL-LEN-200', 'B', 'Homógrafas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-200-OP-C', 'COLMIL-LEN-200', 'C', 'Modo Imperativo', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-200-OP-D', 'COLMIL-LEN-200', 'D', 'Significado claro y directo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-201
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-201', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Cuál es el modo del verbo que expresa la acción como deseo y posibilidad?', 'Media', 817)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-201', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Modo subjuntivo".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-201-OP-A', 'COLMIL-LEN-201', 'A', 'Aquellos que tiene un objeto directo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-201-OP-B', 'COLMIL-LEN-201', 'B', 'Adjetivo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-201-OP-C', 'COLMIL-LEN-201', 'C', 'Sustantivo colectivo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-201-OP-D', 'COLMIL-LEN-201', 'D', 'Modo subjuntivo', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-202
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-202', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿A qué se denomina palabras juntas y separadas?', 'Media', 818)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-202', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras compuestas y palabras simples.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-202-OP-A', 'COLMIL-LEN-202', 'A', 'Por dos o más proposiciones.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-202-OP-B', 'COLMIL-LEN-202', 'B', 'Palabras compuestas y palabras simples.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-202-OP-C', 'COLMIL-LEN-202', 'C', 'Expresa el destinatario o beneficiario de la acción.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-202-OP-D', 'COLMIL-LEN-202', 'D', 'Es divertir y enseñar.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-203
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-203', 'colmil', 'tema_colmil_sem_ntica_y_vicios_de_dicci_n', '¿Qué es una oración subordinada?', 'Media', 819)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-203', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Aquella que depende sintácticamente y semántica de una proposición principal.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-203-OP-A', 'COLMIL-LEN-203', 'A', 'Fonética, fonología, morfología, sintaxis y semántica.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-203-OP-B', 'COLMIL-LEN-203', 'B', 'Aquella que depende sintácticamente y semántica de una proposición principal.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-203-OP-C', 'COLMIL-LEN-203', 'C', 'Palabras con significado diferente y escritura casi parecida.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-203-OP-D', 'COLMIL-LEN-203', 'D', 'Palabras con significado contrario, opuesto y diferente escritura.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-204
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-204', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cuáles son los tipos de textos existentes?', 'Media', 820)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-204', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Descriptivo, narrativo, argumentativo, expositivo, dialogado e instructivo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-204-OP-A', 'COLMIL-LEN-204', 'A', 'Lengua que una persona adquiere en su entorno familiar y mediante la cual se comunica normalmente.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-204-OP-B', 'COLMIL-LEN-204', 'B', 'Descriptivo, narrativo, argumentativo, expositivo, dialogado e instructivo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-204-OP-C', 'COLMIL-LEN-204', 'C', 'Palabra o expresión más suave o decorosa con que se sustituye otra considerada tabú, de mal gusto, grosera o demasiado franca.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-204-OP-D', 'COLMIL-LEN-204', 'D', 'Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-205
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-205', 'colmil', 'tema_colmil_categor_as_gramaticales', 'Las palabras “de, con, en, por, para, entre” ¿a qué categoría gramatical pertenecen?', 'Media', 821)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-205', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "A las preposiciones".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-205-OP-A', 'COLMIL-LEN-205', 'A', 'A las preposiciones', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-205-OP-B', 'COLMIL-LEN-205', 'B', 'Sustantivo colectivo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-205-OP-C', 'COLMIL-LEN-205', 'C', 'Positivo, comparativo y superlativo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-205-OP-D', 'COLMIL-LEN-205', 'D', 'Modo subjuntivo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-206
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-206', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Qué función cumple el sujeto?', 'Media', 822)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-206', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es quien realiza la acción o de lo que se habla en la oración.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-206-OP-A', 'COLMIL-LEN-206', 'A', 'La función copulativa es la de unir dos o más proposiciones con conjunción coordinantes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-206-OP-B', 'COLMIL-LEN-206', 'B', 'Es quien realiza la acción o de lo que se habla en la oración.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-206-OP-C', 'COLMIL-LEN-206', 'C', 'Las barreras en el proceso de comunicación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-206-OP-D', 'COLMIL-LEN-206', 'D', 'Separa dos párrafos distintos de contenidos diferentes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-207
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-207', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Qué función cumple el predicado?', 'Media', 823)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-207', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la acción (el verbo) realizada por el sujeto y otorga información completa de una ida a través de sus complementos (directo, indirecto, agente, atributo, de régimen, predicativo y circunstancial).".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-207-OP-A', 'COLMIL-LEN-207', 'A', 'Es la acción (el verbo) realizada por el sujeto y otorga información completa de una ida a través de sus complementos (directo, indirecto, agente, atributo, de régimen, predicativo y circunstancial).', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-207-OP-B', 'COLMIL-LEN-207', 'B', 'Es cualquier problema fisiológico, que sea en el cuerpo del receptor o emisor, que interfiera con la comunicación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-207-OP-C', 'COLMIL-LEN-207', 'C', 'Es quien realiza la acción o de lo que se habla en la oración.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-207-OP-D', 'COLMIL-LEN-207', 'D', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-208
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-208', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué son las palabras tabú?', 'Media', 824)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-208', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son palabras moralmente inaceptables por una sociedad o religión.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-208-OP-A', 'COLMIL-LEN-208', 'A', 'Es cuando la palabra solo tiene un significado único.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-208-OP-B', 'COLMIL-LEN-208', 'B', 'Son palabras moralmente inaceptables por una sociedad o religión.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-208-OP-C', 'COLMIL-LEN-208', 'C', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-208-OP-D', 'COLMIL-LEN-208', 'D', 'Es una palabra o frase que se toma de otro idioma.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-209
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-209', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Quiénes pueden llegar a formar el complemento directo?', 'Media', 825)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-209', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los verbos transitivos".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-209-OP-A', 'COLMIL-LEN-209', 'A', 'Los verbos transitivos', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-209-OP-B', 'COLMIL-LEN-209', 'B', 'Aquellos que mantienen la acción en sí mismos.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-209-OP-C', 'COLMIL-LEN-209', 'C', 'Pronombres reflexivos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-209-OP-D', 'COLMIL-LEN-209', 'D', 'Adjetivo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;



END $$;