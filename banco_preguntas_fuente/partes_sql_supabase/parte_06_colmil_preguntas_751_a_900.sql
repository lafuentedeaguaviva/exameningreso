-- ============================================================================
-- PARTE 6 de 7: Preguntas COLMIL (150 reactivos: 751 al 900)
-- ============================================================================

-- Pregunta: COLMIL-LEN-135
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-135',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cuáles son los grados del adjetivo?',
  'medio',
  751,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-135', 'A', 'Positivo, comparativo y superlativo.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Positivo, comparativo y superlativo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-135', 'B', 'Sustantivo colectivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-135', 'C', 'Los verbos transitivos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-135', 'D', 'Es la clase de verbo cuyo significado denota una acción.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-135', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Positivo, comparativo y superlativo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-136
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-136',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Qué es la sílaba tónica?',
  'medio',
  752,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-136', 'A', 'En la sílaba débil que tenga elevación de voz.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-136', 'B', 'La sílaba que lleva la mayor entonación de voz.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La sílaba que lleva la mayor entonación de voz.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-136', 'C', 'Signos de interrogación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-136', 'D', 'Palabras agudas (u oxítonas).', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-136', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La sílaba que lleva la mayor entonación de voz.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-137
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-137',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Qué es la sílaba átona?',
  'medio',
  753,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-137', 'A', 'Diptongo Creciente', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-137', 'B', 'Monosílaba, bisílaba, trisílaba y polisílaba.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-137', 'C', 'Mala ubicación de los signos de puntuación', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-137', 'D', 'La sílaba que no tiene fuerza en su pronunciación.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La sílaba que no tiene fuerza en su pronunciación.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-137', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La sílaba que no tiene fuerza en su pronunciación.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-138
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-138',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la concordancia?',
  'medio',
  754,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-138', 'A', 'Es divertir y enseñar.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-138', 'B', 'De llaves, de rayas, de números y de letras, diagramas, barras y desarrollo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-138', 'C', 'Es una expresión fija cuyo significado no puede deducirse de las palabras que la componen.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-138', 'D', 'Es la coherencia entre palabras acorde al género y número.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la coherencia entre palabras acorde al género y número.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-138', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la coherencia entre palabras acorde al género y número.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-139
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-139',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Qué son los determinantes?',
  'medio',
  755,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-139', 'A', 'Los adjetivos calificativos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-139', 'B', 'En tres formas: superioridad, inferioridad, igualdad', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-139', 'C', 'Es la clase de verbo cuyo significado denota una acción.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-139', 'D', 'Son palabras que acompañan al sustantivo para concretarlo y delimitarlo.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son palabras que acompañan al sustantivo para concretarlo y delimitarlo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-139', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son palabras que acompañan al sustantivo para concretarlo y delimitarlo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-140
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-140',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfología y Formación de Palabras' LIMIT 1),
  '¿Qué es el prefijo?',
  'medio',
  756,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-140', 'A', 'Son clases de morfemas que permiten crear nuevas palabras o modificar a las mismas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-140', 'B', 'Parasíntesis, dando lugar a las palabras parasintéticas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-140', 'C', 'Es la ciencia que describe y clasifica a las palabras recurriendo al monema.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-140', 'D', 'Afijo que se añade al comienzo de una palabra para formar una palabra derivada.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Afijo que se añade al comienzo de una palabra para formar una palabra derivada.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-140', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Afijo que se añade al comienzo de una palabra para formar una palabra derivada.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-141
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-141',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfología y Formación de Palabras' LIMIT 1),
  '¿Qué es el sufijo?',
  'medio',
  757,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-141', 'A', 'Afijo que se añade al final de una palabra para formar una palabra derivada.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Afijo que se añade al final de una palabra para formar una palabra derivada.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-141', 'B', 'Relato o composición literaria en prosa que proporciona una enseñanza o consejo moral.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-141', 'C', 'Es la ciencia que describe y clasifica a las palabras recurriendo al monema.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-141', 'D', 'Porque el lexema no sufre ninguna modificación', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-141', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Afijo que se añade al final de una palabra para formar una palabra derivada.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-142
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-142',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Semántica y Vicios de Dicción' LIMIT 1),
  '¿De qué se trata la polisemia?',
  'medio',
  758,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-142', 'A', 'Palabras con significado diferente y escritura igual.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-142', 'B', 'Palabras con significado contrario, opuesto y diferente escritura.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-142', 'C', 'Es cuando una palabra tiene varios significados.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es cuando una palabra tiene varios significados.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-142', 'D', 'Fonética, fonología, morfología, sintaxis y semántica.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-142', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es cuando una palabra tiene varios significados.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-143
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-143',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué son las palabras monosémicas?',
  'medio',
  759,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-143', 'A', 'Es cuando la palabra solo tiene un significado único.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es cuando la palabra solo tiene un significado único.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-143', 'B', 'Es lo que se quiere transmitir, la información.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-143', 'C', 'Palabras de significado particular que son parte de otra palabra de significado general.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-143', 'D', 'Lingüística y antiguamente era la gramática.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-143', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es cuando la palabra solo tiene un significado único.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-144
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-144',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿A qué se dice gentilicios?',
  'medio',
  760,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-144', 'A', 'Por dos o más proposiciones.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-144', 'B', 'Gramática sincrónica.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-144', 'C', 'Las oraciones.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-144', 'D', 'Indica la procedencia geográfica.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Indica la procedencia geográfica.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-144', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Indica la procedencia geográfica.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-145
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-145',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Qué es la oración unimembre?',
  'medio',
  761,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-145', 'A', 'Son las que poseen dos miembros: Sujeto y Predicado', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-145', 'B', 'Error en la sintaxis o en la conjugación verbal que le quitan pureza y exactitud a un idioma.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-145', 'C', 'Son las que contienen un solo elemento sintáctico: Sujeto o Predicado.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son las que contienen un solo elemento sintáctico: Sujeto o Predicado.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-145', 'D', 'Los que no tienen un sujeto que realiza la acción.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-145', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son las que contienen un solo elemento sintáctico: Sujeto o Predicado.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-146
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-146',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Qué es la oración bimembre?',
  'medio',
  762,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-146', 'A', 'Son las que poseen dos miembros: Sujeto y Predicado', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son las que poseen dos miembros: Sujeto y Predicado".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-146', 'B', 'Sustantivas, adjetivas y adverbiales.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-146', 'C', 'Dos tipos de predicado: Verbal y Nominal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-146', 'D', 'Aquella que tiene un solo verbo (simple, compuesto o perífrasis verbal)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-146', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son las que poseen dos miembros: Sujeto y Predicado".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-147
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-147',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Cuántas clases de predicado existen?',
  'medio',
  763,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-147', 'A', 'Sustantivas, adjetivas y adverbiales.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-147', 'B', 'Dos tipos de predicado: Verbal y Nominal.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Dos tipos de predicado: Verbal y Nominal.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-147', 'C', 'Oración principal, oraciones secundarias, coherencia y cohesión.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-147', 'D', 'Los que no tienen un sujeto que realiza la acción.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-147', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Dos tipos de predicado: Verbal y Nominal.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-148
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-148',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cuáles son las clases de verbo que existen?',
  'medio',
  764,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-148', 'A', 'Copulativo, predicativo, transitivo, intransitivo, reflexivo, reciproco, impersonal, defectivo, regular, irregular, perífrasis verbal y auxiliares.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Copulativo, predicativo, transitivo, intransitivo, reflexivo, reciproco, impersonal, defectivo, regular, irregular, perífrasis verbal y auxiliares.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-148', 'B', 'Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-148', 'C', 'Son palabras que acompañan al sustantivo para concretarlo y delimitarlo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-148', 'D', 'La palabra que remplaza, sustituye o va en lugar de un sustantivo anteriormente mencionado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-148', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Copulativo, predicativo, transitivo, intransitivo, reflexivo, reciproco, impersonal, defectivo, regular, irregular, perífrasis verbal y auxiliares.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-149
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-149',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfología y Formación de Palabras' LIMIT 1),
  '¿Por qué se le dice verbo regular?',
  'medio',
  765,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-149', 'A', 'Morfema flexivo-Desinencias', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-149', 'B', 'Independientes y dependientes (flexiones y afijos)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-149', 'C', 'Porque el lexema no sufre ninguna modificación', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Porque el lexema no sufre ninguna modificación".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-149', 'D', 'Parasíntesis, dando lugar a las palabras parasintéticas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-149', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Porque el lexema no sufre ninguna modificación".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-150
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-150',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfología y Formación de Palabras' LIMIT 1),
  '¿Por qué se le dice verbo irregular?',
  'medio',
  766,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-150', 'A', 'Para modificar el significado de una palabra y eso permite crear nuevas palabras.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-150', 'B', 'Porque el lexema sufre una modificación total o parcial', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Porque el lexema sufre una modificación total o parcial".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-150', 'C', 'Porque el lexema no sufre ninguna modificación', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-150', 'D', 'Parasíntesis, dando lugar a las palabras parasintéticas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-150', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Porque el lexema sufre una modificación total o parcial".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-151
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-151',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cuándo se dice que es un verbo transitivo?',
  'medio',
  767,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-151', 'A', 'Oraciones compuestas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-151', 'B', 'Aquellos que tiene un objeto directo', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Aquellos que tiene un objeto directo".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-151', 'C', 'Modo subjuntivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-151', 'D', 'Positivo, comparativo y superlativo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-151', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Aquellos que tiene un objeto directo".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-152
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-152',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cuándo se dice que es un verbo intransitivo?',
  'medio',
  768,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-152', 'A', 'Aquellos que tiene un objeto directo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-152', 'B', 'A las preposiciones', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-152', 'C', 'La preposición “a” y “para”, actualmente es solo la primera preposición.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-152', 'D', 'Aquellos que mantienen la acción en sí mismos.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Aquellos que mantienen la acción en sí mismos.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-152', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Aquellos que mantienen la acción en sí mismos.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-153
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-153',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Qué son los verbos impersonales?',
  'medio',
  769,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-153', 'A', 'Los que no tienen un sujeto que realiza la acción.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los que no tienen un sujeto que realiza la acción.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-153', 'B', 'Concepto, proposición y palabras de enlace y líneas de conexión.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-153', 'C', 'Dos tipos de predicado: Verbal y Nominal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-153', 'D', 'Son las que poseen dos miembros: Sujeto y Predicado', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-153', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los que no tienen un sujeto que realiza la acción.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-154
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-154',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Por qué se dice verbo defectivo?',
  'medio',
  770,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-154', 'A', 'Oraciones compuestas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-154', 'B', 'Los que carecen de alguna conjugación.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los que carecen de alguna conjugación.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-154', 'C', 'Tiempo, persona, modo, aspecto, voz y número.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-154', 'D', 'Los verbos transitivos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-154', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los que carecen de alguna conjugación.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-155
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-155',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Por qué se denomina verbo reflexivo?',
  'medio',
  771,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-155', 'A', 'Oración principal, oraciones secundarias, coherencia y cohesión.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-155', 'B', 'Son las que poseen dos miembros: Sujeto y Predicado', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-155', 'C', 'Acción recae sobre el mismo sujeto que la realiza.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Acción recae sobre el mismo sujeto que la realiza.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-155', 'D', 'Sustantivas, adjetivas y adverbiales.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-155', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Acción recae sobre el mismo sujeto que la realiza.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-156
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-156',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cuándo se dice que es un verbo recíproco?',
  'medio',
  772,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-156', 'A', 'Copulativo, predicativo, transitivo, intransitivo, reflexivo, reciproco, impersonal, defectivo, regular, irregular, perífrasis verbal y auxiliares.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-156', 'B', 'Tiempo, persona, modo, aspecto, voz y número.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-156', 'C', 'Cuando la acción la realizan varias personas y ellos mismos se benefician recíprocamente.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Cuando la acción la realizan varias personas y ellos mismos se benefician recíprocamente.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-156', 'D', 'Los que carecen de alguna conjugación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-156', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Cuando la acción la realizan varias personas y ellos mismos se benefician recíprocamente.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-157
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-157',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Qué son los verbos copulativos?',
  'medio',
  773,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-157', 'A', 'Error en la sintaxis o en la conjugación verbal que le quitan pureza y exactitud a un idioma.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-157', 'B', 'Son las que poseen dos miembros: Sujeto y Predicado', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-157', 'C', 'Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-157', 'D', 'Son verbos que sirven para conectar al sujeto con su descripción denominado como atributo.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son verbos que sirven para conectar al sujeto con su descripción denominado como atributo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-157', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son verbos que sirven para conectar al sujeto con su descripción denominado como atributo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-158
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-158',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Quiénes son los verbos predicativos?',
  'medio',
  774,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-158', 'A', 'Es la clase de verbo cuyo significado denota una acción.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la clase de verbo cuyo significado denota una acción.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-158', 'B', 'Es un determinante que precisa al sustantivo y concuerda con este en género y número.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-158', 'C', 'Indican proximidad o lejanía respecto a las personas que hablan y escuchan.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-158', 'D', 'A las preposiciones', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-158', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la clase de verbo cuyo significado denota una acción.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-159
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-159',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué son los hipónimos?',
  'medio',
  775,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-159', 'A', 'Es la ciencia que estudia cómo se producen y se perciben los sonidos de una lengua.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-159', 'B', 'Palabras de significado particular que son parte de otra palabra de significado general.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras de significado particular que son parte de otra palabra de significado general.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-159', 'C', 'Es la explicación y desarrollo de un tema seleccionado ante un público que se basa en ciertas reglas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-159', 'D', 'Es un sistema de signos ordenados en un lenguaje que producen información y significación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-159', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras de significado particular que son parte de otra palabra de significado general.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-160
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-160',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué son los hiperónimos?',
  'medio',
  776,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-160', 'A', 'El resumen es la exposición breve oral o escrita, de lo esencial de un tema o materia.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-160', 'B', 'Término general que engloba a otro término más específico.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Término general que engloba a otro término más específico.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-160', 'C', 'Gramática sincrónica.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-160', 'D', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-160', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Término general que engloba a otro término más específico.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-161
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-161',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Qué es la locución?',
  'medio',
  777,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-161', 'A', 'Es cualquier problema fisiológico, que sea en el cuerpo del receptor o emisor, que interfiera con la comunicación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-161', 'B', 'Es la combinación de dos o más palabras que funcionan como una unidad, y cuyo significado no se puede deducir de las palabras que la componen.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la combinación de dos o más palabras que funcionan como una unidad, y cuyo significado no se puede deducir de las palabras que la componen.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-161', 'C', 'Función apelativa o conativa. (Según funciones del lenguaje) Es quien escucha y decodifica el mensaje. (Dentro de un proceso comunicativo)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-161', 'D', 'Es quien realiza la acción o de lo que se habla en la oración.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-161', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la combinación de dos o más palabras que funcionan como una unidad, y cuyo significado no se puede deducir de las palabras que la componen.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-162
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-162',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿En qué consiste el loísmo?',
  'medio',
  778,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-162', 'A', 'Son: Coordinantes y subordinantes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-162', 'B', 'Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-162', 'C', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "lo"', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "lo"".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-162', 'D', 'Es un determinante que precisa al sustantivo y concuerda con este en género y número.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-162', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "lo"".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-163
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-163',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿En qué consiste el laísmo?',
  'medio',
  779,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-163', 'A', 'Tiempo, persona, modo, aspecto, voz y número.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-163', 'B', 'Es la sustitución de los pronombres personales “lo” y “la” (que representa al objeto directo) por “le”', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-163', 'C', 'Son palabras que acompañan al sustantivo para concretarlo y delimitarlo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-163', 'D', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "la"', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "la"".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-163', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "la"".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-164
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-164',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Por qué se denomina Leísmo?',
  'medio',
  780,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-164', 'A', 'Los que carecen de alguna conjugación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-164', 'B', 'Es la sustitución de los pronombres personales “lo” y “la” (que representa al objeto directo) por “le”', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la sustitución de los pronombres personales “lo” y “la” (que representa al objeto directo) por “le”".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-164', 'C', 'Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-164', 'D', 'Tiempo, persona, modo, aspecto, voz y número.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-164', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la sustitución de los pronombres personales “lo” y “la” (que representa al objeto directo) por “le”".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-165
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-165',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la coherencia?',
  'medio',
  781,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-165', 'A', 'Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-165', 'B', 'Son palabras que derivan de otra palabra conocida como primitiva.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-165', 'C', 'Son proposiciones que están conectadas principalmente por comas "," o puntos y coma ";" o dos puntos (:) y no presentan palabras como nexos de unión.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-165', 'D', 'Para diferenciar el significado y dar entonación en cada palabra.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-165', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-166
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-166',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la cohesión?',
  'medio',
  782,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-166', 'A', 'Uso habitual de dos lenguas indistintamente por parte de un individuo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-166', 'B', 'Son aquellos en los que, además de informar de un suceso o acontecimiento, el periodista expresa su opinión.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-166', 'C', 'Está asociada a las relaciones que se establecen entre los propios elementos que componen el texto(es decir, las oraciones) y los vínculos que establecen entre sí para asegurar la correcta transmisión del mensaje.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Está asociada a las relaciones que se establecen entre los propios elementos que componen el texto(es decir, las oraciones) y los vínculos que establecen entre sí para asegurar la correcta transmisión del mensaje.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-166', 'D', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-166', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Está asociada a las relaciones que se establecen entre los propios elementos que componen el texto(es decir, las oraciones) y los vínculos que establecen entre sí para asegurar la correcta transmisión del mensaje.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-167
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-167',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Por qué se llama oración coordinada?',
  'medio',
  783,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-167', 'A', 'Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-167', 'B', 'Son aquellas que por medio de un nexo coordinante (conjunción) tienen una relación entre dos o más proposiciones independientes.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son aquellas que por medio de un nexo coordinante (conjunción) tienen una relación entre dos o más proposiciones independientes.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-167', 'C', 'Son las que contienen un solo elemento sintáctico: Sujeto o Predicado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-167', 'D', 'Se refieren a un referente anterior, o antecedente, e introducen una proposición subordinada adjetiva de la que forman parte.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-167', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son aquellas que por medio de un nexo coordinante (conjunción) tienen una relación entre dos o más proposiciones independientes.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-168
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-168',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿En qué consiste las oraciones yuxtapuestas?',
  'medio',
  784,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-168', 'A', 'Son herramientas gráficas para organizar y representar el conocimiento.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-168', 'B', 'Son proposiciones que están conectadas principalmente por comas "," o puntos y coma ";" o dos puntos (:) y no presentan palabras como nexos de unión.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son proposiciones que están conectadas principalmente por comas "," o puntos y coma ";" o dos puntos (:) y no presentan palabras como nexos de unión.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-168', 'C', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-168', 'D', 'Es una expresión fija cuyo significado no puede deducirse de las palabras que la componen.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-168', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son proposiciones que están conectadas principalmente por comas "," o puntos y coma ";" o dos puntos (:) y no presentan palabras como nexos de unión.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-169
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-169',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Qué es la perífrasis Verbal?',
  'medio',
  785,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-169', 'A', 'Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-169', 'B', 'Lugar, tiempo, modo, causa, cantidad, interrogativos, afirmativos, negación, duda.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-169', 'C', 'El que nombra o designa: personas, animas, cosas, pensamientos, sentimientos, alimentos e ideales.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-169', 'D', 'Es una construcción compuesta de al menos dos formas verbales: la primera llamada auxiliar (verbo conjugado) y la otra como verbo principal (un verboide) y pueden tener un nexo entre ellos.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una construcción compuesta de al menos dos formas verbales: la primera llamada auxiliar (verbo conjugado) y la otra como verbo principal (un verboide) y pueden tener un nexo entre ellos.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-169', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una construcción compuesta de al menos dos formas verbales: la primera llamada auxiliar (verbo conjugado) y la otra como verbo principal (un verboide) y pueden tener un nexo entre ellos.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-170
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-170',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la aposición?',
  'medio',
  786,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-170', 'A', 'Expresa el destinatario o beneficiario de la acción.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-170', 'B', 'Es el relato de un acontecimiento de actualidad que suscita el interés del público.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-170', 'C', 'Es una construcción elementos que se encuentra entre comas y donde uno especifica al otro.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una construcción elementos que se encuentra entre comas y donde uno especifica al otro.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-170', 'D', 'Lengua que una persona adquiere en su entorno familiar y mediante la cual se comunica normalmente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-170', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una construcción elementos que se encuentra entre comas y donde uno especifica al otro.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-171
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-171',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuándo se da los términos homónimos?',
  'medio',
  787,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-171', 'A', 'Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-171', 'B', 'Es una construcción elementos que se encuentra entre comas y donde uno especifica al otro.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-171', 'C', 'Son palabras que tiene un significado diferente pero pueden tener una escritura o una pronunciación igual.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son palabras que tiene un significado diferente pero pueden tener una escritura o una pronunciación igual.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-171', 'D', 'Lineal Horizontal, Estructural, de Realce y Lateral.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-171', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son palabras que tiene un significado diferente pero pueden tener una escritura o una pronunciación igual.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-172
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-172',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué son los géneros literarios?',
  'medio',
  788,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-172', 'A', 'Consiste en un texto expositivo-argumentativo, normalmente no firmado, que explica, valora y juzga un hecho noticioso de especial importancia.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-172', 'B', 'Son los distintos grupos o categorías en que podemos clasificar las obras literarias atendiendo a su contenido.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son los distintos grupos o categorías en que podemos clasificar las obras literarias atendiendo a su contenido.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-172', 'C', 'Es aquel que representa algún episodio o conflicto de la vida de los seres humanos por medio del diálogo de los personajes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-172', 'D', 'A qué nos referimos cuándo hablamos de un sistema de signos ordenados en un lenguaje que producen información y significación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-172', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son los distintos grupos o categorías en que podemos clasificar las obras literarias atendiendo a su contenido.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-173
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-173',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué son los géneros periodísticos?',
  'medio',
  789,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-173', 'A', 'Es lo que se quiere transmitir, la información.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-173', 'B', 'Son formas de expresión escrita que difieren según las necesidades u objetivos de quien lo hace.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son formas de expresión escrita que difieren según las necesidades u objetivos de quien lo hace.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-173', 'C', 'Es el relato de un acontecimiento de actualidad que suscita el interés del público.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-173', 'D', 'Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo pequeño.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-173', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son formas de expresión escrita que difieren según las necesidades u objetivos de quien lo hace.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-174
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-174',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuál es el objetivo del género informativo?',
  'medio',
  790,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-174', 'A', 'Su objetivo es entregar información de actualidad.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Su objetivo es entregar información de actualidad.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-174', 'B', 'Descriptivo, narrativo, argumentativo, expositivo, dialogado e instructivo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-174', 'C', 'Uso habitual de dos lenguas indistintamente por parte de un individuo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-174', 'D', '3 tipos de puntos que son: seguido, aparte y final.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-174', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Su objetivo es entregar información de actualidad.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-175
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-175',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la lectura?',
  'medio',
  791,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-175', 'A', 'Lineal Horizontal, Estructural, de Realce y Lateral.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-175', 'B', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-175', 'C', 'La semiología es una ciencia que se encarga del estudio de los signos en la vida social.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-175', 'D', 'Actividad que consiste en construir, descifrar e interpretar el significado de cualquier tipo de signo que nos proporciona conocimiento.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Actividad que consiste en construir, descifrar e interpretar el significado de cualquier tipo de signo que nos proporciona conocimiento.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-175', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Actividad que consiste en construir, descifrar e interpretar el significado de cualquier tipo de signo que nos proporciona conocimiento.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-176
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-176',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la exposición académica?',
  'medio',
  792,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-176', 'A', 'Es una construcción elementos que se encuentra entre comas y donde uno especifica al otro.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-176', 'B', 'Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-176', 'C', 'Variedad de una lengua que se habla en un territorio determinado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-176', 'D', 'Es la explicación y desarrollo de un tema seleccionado ante un público que se basa en ciertas reglas.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la explicación y desarrollo de un tema seleccionado ante un público que se basa en ciertas reglas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-176', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la explicación y desarrollo de un tema seleccionado ante un público que se basa en ciertas reglas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-177
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-177',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la hoja de vida?',
  'medio',
  793,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-177', 'A', '3 tipos de puntos que son: seguido, aparte y final.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-177', 'B', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-177', 'C', 'Es aquella obra de arte que se presenta en forma escrita, táctil u oral.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-177', 'D', 'Son palabras con significado contrario/opuesto y escritura diferente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-177', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-178
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-178',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Qué es la conjugación?',
  'medio',
  794,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-178', 'A', 'Son palabras que acompañan al sustantivo para concretarlo y delimitarlo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-178', 'B', 'Son las formas no personales del verbo: infinitivo, gerundio y participio.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-178', 'C', 'Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-178', 'D', 'Cuando la acción la realizan varias personas y ellos mismos se benefician recíprocamente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-178', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el conjunto de las distintas formas del verbo con las que se expresan las variaciones de: voz, modo, tiempo, aspecto, número y persona.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-179
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-179',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Qué son los verbos de régimen?',
  'medio',
  795,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-179', 'A', 'Son una variante de los verbos transitivos que requieren un complemento obligatorio que va introducido por una preposición.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son una variante de los verbos transitivos que requieren un complemento obligatorio que va introducido por una preposición.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-179', 'B', 'Aquellos que mantienen la acción en sí mismos.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-179', 'C', 'Copulativo, predicativo, transitivo, intransitivo, reflexivo, reciproco, impersonal, defectivo, regular, irregular, perífrasis verbal y auxiliares.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-179', 'D', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "la"', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-179', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son una variante de los verbos transitivos que requieren un complemento obligatorio que va introducido por una preposición.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-180
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-180',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cómo se llama a la categoría gramatical invariable que sirve de enlace para las oraciones y frases?',
  'medio',
  796,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-180', 'A', 'Son: Coordinantes y subordinantes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-180', 'B', 'Adverbios', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-180', 'C', 'Conjunción', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Conjunción".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-180', 'D', 'Modo subjuntivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-180', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Conjunción".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-181
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-181',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cuáles son los dos tipos de conjunciones?',
  'medio',
  797,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-181', 'A', 'Oraciones compuestas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-181', 'B', 'Aquellos que tiene un objeto directo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-181', 'C', 'Son: Coordinantes y subordinantes.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son: Coordinantes y subordinantes.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-181', 'D', 'Es la clase de verbo cuyo significado denota una acción.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-181', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son: Coordinantes y subordinantes.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-182
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-182',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfología y Formación de Palabras' LIMIT 1),
  '¿Para qué sirven los prefijos y sufijos?',
  'medio',
  798,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-182', 'A', 'Es la ciencia que describe y clasifica a las palabras recurriendo al monema.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-182', 'B', 'Independientes y dependientes (flexiones y afijos)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-182', 'C', 'Para modificar el significado de una palabra y eso permite crear nuevas palabras.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Para modificar el significado de una palabra y eso permite crear nuevas palabras.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-182', 'D', 'Morfema flexivo-Desinencias', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-182', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Para modificar el significado de una palabra y eso permite crear nuevas palabras.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-183
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-183',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Qué es la monografía?',
  'medio',
  799,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-183', 'A', 'Es un documento escrito que tiene la función de informar de forma argumentativa sobre un tema.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un documento escrito que tiene la función de informar de forma argumentativa sobre un tema.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-183', 'B', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-183', 'C', 'Alterna las acciones. Utiliza siempre dos conjunciones: bien /bien, unas /otras, ora /ora, etc.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-183', 'D', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-183', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un documento escrito que tiene la función de informar de forma argumentativa sobre un tema.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-184
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-184',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál es la función de la monografía?',
  'medio',
  800,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-184', 'A', 'Es el medio por el cual se envía el mensaje.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-184', 'B', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Estudio detallado sobre un aspecto concreto y particular de una materia.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-184', 'C', 'Son las que afirman o niegan.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-184', 'D', 'Es quien realiza la acción o de lo que se habla en la oración.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-184', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Estudio detallado sobre un aspecto concreto y particular de una materia.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-185
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-185',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Qué es la oración compuesta?',
  'medio',
  801,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-185', 'A', 'El dequeísmo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-185', 'B', 'Sustantivas, adjetivas y adverbiales.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-185', 'C', 'Dos tipos de predicado: Verbal y Nominal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-185', 'D', 'Aquella que tiene dos o más verbos.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Aquella que tiene dos o más verbos.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-185', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Aquella que tiene dos o más verbos.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-186
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-186',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuáles son los modos como accidentes gramaticales y en cuántos se dividen?',
  'medio',
  802,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-186', 'A', 'Modo indicativo (10), subjuntivo (6) e imperativo (1).', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Modo indicativo (10), subjuntivo (6) e imperativo (1).".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-186', 'B', 'Es un conjunto de letras orales o escritas que tiene significado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-186', 'C', 'Término general que engloba a otro término más específico.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-186', 'D', 'Es una palabra o frase que se toma de otro idioma.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-186', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Modo indicativo (10), subjuntivo (6) e imperativo (1).".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-187
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-187',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Qué son las interjecciones?',
  'medio',
  803,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-187', 'A', 'Es una combinación de palabras que desempeña alguna función sintáctica dentro de la oración.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-187', 'B', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-187', 'C', 'Son oraciones excluyentes que son separadas por la conjunción disyuntiva', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-187', 'D', 'Sintácticamente funciona como oración independiente con significado completo. Morfológicamente es invariable y suele ir entre signos de exclamación y semánticamente expresa sentimientos muy vivos.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sintácticamente funciona como oración independiente con significado completo. Morfológicamente es invariable y suele ir entre signos de exclamación y semánticamente expresa sentimientos muy vivos.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-187', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Sintácticamente funciona como oración independiente con significado completo. Morfológicamente es invariable y suele ir entre signos de exclamación y semánticamente expresa sentimientos muy vivos.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-188
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-188',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Qué estudia la gramática?',
  'medio',
  804,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-188', 'A', 'Aquella que tiene un solo verbo (simple, compuesto o perífrasis verbal)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-188', 'B', 'Es el estudio de las reglas y principios de una lengua que rigen la forma de usar y organizar palabras en una oración.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el estudio de las reglas y principios de una lengua que rigen la forma de usar y organizar palabras en una oración.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-188', 'C', 'Concepto, proposición y palabras de enlace y líneas de conexión.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-188', 'D', 'Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-188', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el estudio de las reglas y principios de una lengua que rigen la forma de usar y organizar palabras en una oración.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-189
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-189',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cuál es la categoría gramatical que expresa las cualidades de los sustantivos a los que se refiere, acompaña al sustantivo?',
  'medio',
  805,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-189', 'A', 'Los adjetivos calificativos', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los adjetivos calificativos".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-189', 'B', 'Los que carecen de alguna conjugación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-189', 'C', 'Pronombres reflexivos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-189', 'D', 'Adjetivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-189', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los adjetivos calificativos".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-190
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-190',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuáles son los tipos de género periodístico?',
  'medio',
  806,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-190', 'A', 'Son: informativo, opinión, interpretativo', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son: informativo, opinión, interpretativo".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-190', 'B', 'Son aquellos que hablan de algo que conocemos y podemos identificar.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-190', 'C', 'Para diferenciar el significado y dar entonación en cada palabra.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-190', 'D', 'Gramática sincrónica.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-190', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son: informativo, opinión, interpretativo".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-191
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-191',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la redacción?',
  'medio',
  807,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-191', 'A', 'Es aquella obra de arte que se presenta en forma escrita, táctil u oral.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-191', 'B', 'Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-191', 'C', 'Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-191', 'D', 'Son palabras que tiene un significado diferente pero pueden tener una escritura o una pronunciación igual.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-191', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-192
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-192',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuál es la finalidad del género de opinión dentro de los géneros periodísticos?',
  'medio',
  808,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-192', 'A', 'Expresar el punto de vista de quién escribe, que interpreta y comenta la realidad, evalúa las circunstancias en que se han producido los hechos, y expresa juicios sobre los motivos y sobre las consecuencias que puedan derivarse de ellas.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Expresar el punto de vista de quién escribe, que interpreta y comenta la realidad, evalúa las circunstancias en que se han producido los hechos, y expresa juicios sobre los motivos y sobre las consecuencias que puedan derivarse de ellas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-192', 'B', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-192', 'C', 'Es un diagrama usado para representar palabras, ideas, tareas, dibujos, u otros conceptos ligados y dispuestos radialmente alrededor de una palabra clave o de una idea central. Utiliza colores e imágenes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-192', 'D', 'Estudia el conjunto de reglas que rigen a un idioma o lengua en un momento concreto de su evolución.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-192', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Expresar el punto de vista de quién escribe, que interpreta y comenta la realidad, evalúa las circunstancias en que se han producido los hechos, y expresa juicios sobre los motivos y sobre las consecuencias que puedan derivarse de ellas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-193
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-193',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuáles son los géneros de opinión?',
  'medio',
  809,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-193', 'A', 'Es una palabra o frase que se toma de otro idioma.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-193', 'B', 'El editorial, el artículo de opinión, y sus modalidades el comentario o la columna, la crítica y las cartas al director.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El editorial, el artículo de opinión, y sus modalidades el comentario o la columna, la crítica y las cartas al director.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-193', 'C', 'Expresa el destinatario o beneficiario de la acción.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-193', 'D', 'Abreviatura formada por las letras iniciales de una frase o de una expresión que son normalmente nombres de instituciones, empresas, etc.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-193', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "El editorial, el artículo de opinión, y sus modalidades el comentario o la columna, la crítica y las cartas al director.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-194
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-194',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿A qué se refiere el género interpretativo?',
  'medio',
  810,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-194', 'A', 'Es la ciencia que estudia cómo se producen y se perciben los sonidos de una lengua.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-194', 'B', 'Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-194', 'C', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-194', 'D', 'Son aquellos en los que, además de informar de un suceso o acontecimiento, el periodista expresa su opinión.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son aquellos en los que, además de informar de un suceso o acontecimiento, el periodista expresa su opinión.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-194', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son aquellos en los que, además de informar de un suceso o acontecimiento, el periodista expresa su opinión.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-195
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-195',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la noticia?',
  'medio',
  811,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-195', 'A', 'Son palabras que no deriva de ninguna otra palabra.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-195', 'B', 'Palabras compuestas y palabras simples.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-195', 'C', 'Lineal Horizontal, Estructural, de Realce y Lateral.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-195', 'D', 'Es el relato de un acontecimiento de actualidad que suscita el interés del público.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el relato de un acontecimiento de actualidad que suscita el interés del público.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-195', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el relato de un acontecimiento de actualidad que suscita el interés del público.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-196
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-196',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuáles son las funciones que cumple la crítica?',
  'medio',
  812,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-196', 'A', 'Es el medio por el cual se envía el mensaje.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-196', 'B', 'Separa dos párrafos distintos de contenidos diferentes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-196', 'C', 'Convencer o persuadir al receptor para que actúe de una manera determinada.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-196', 'D', 'La crítica periodística cumple tres funciones simultáneas: informa, orienta y educa a los lectores.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La crítica periodística cumple tres funciones simultáneas: informa, orienta y educa a los lectores.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-196', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La crítica periodística cumple tres funciones simultáneas: informa, orienta y educa a los lectores.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-197
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-197',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Con que otro nombre se lo conoce al acento diacrítico?',
  'medio',
  813,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-197', 'A', 'Hiato o Adiptongo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-197', 'B', 'Sílaba Tónica', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-197', 'C', 'Acento distinto', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Acento distinto".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-197', 'D', 'Virgulilla', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-197', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Acento distinto".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-198
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-198',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Cuál es el otro nombre con el que se lo conoce al acento prosódico?',
  'medio',
  814,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-198', 'A', 'Signos de interrogación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-198', 'B', 'Acento Tónico, Intensidad o Arsis.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Acento Tónico, Intensidad o Arsis.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-198', 'C', 'Esdrújulas y sobreesdrújulas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-198', 'D', 'Palabras agudas (u oxítonas).', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-198', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Acento Tónico, Intensidad o Arsis.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-199
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-199',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuáles son los tipos de signos que existen?',
  'medio',
  815,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-199', 'A', 'Las oraciones.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-199', 'B', 'Parasintéticas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-199', 'C', 'Indicio, icono y símbolo.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Indicio, icono y símbolo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-199', 'D', 'Homógrafas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-199', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Indicio, icono y símbolo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-200
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-200',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuál es el modo que expresa la acción en forma de ruego o mandato?',
  'medio',
  816,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-200', 'A', 'Palabras compuestas y palabras simples.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-200', 'B', 'Homógrafas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-200', 'C', 'Modo Imperativo', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Modo Imperativo".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-200', 'D', 'Significado claro y directo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-200', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Modo Imperativo".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-201
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-201',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cuál es el modo del verbo que expresa la acción como deseo y posibilidad?',
  'medio',
  817,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-201', 'A', 'Aquellos que tiene un objeto directo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-201', 'B', 'Adjetivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-201', 'C', 'Sustantivo colectivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-201', 'D', 'Modo subjuntivo', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Modo subjuntivo".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-201', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Modo subjuntivo".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-202
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-202',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿A qué se denomina palabras juntas y separadas?',
  'medio',
  818,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-202', 'A', 'Por dos o más proposiciones.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-202', 'B', 'Palabras compuestas y palabras simples.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras compuestas y palabras simples.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-202', 'C', 'Expresa el destinatario o beneficiario de la acción.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-202', 'D', 'Es divertir y enseñar.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-202', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras compuestas y palabras simples.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-203
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-203',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Semántica y Vicios de Dicción' LIMIT 1),
  '¿Qué es una oración subordinada?',
  'medio',
  819,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-203', 'A', 'Fonética, fonología, morfología, sintaxis y semántica.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-203', 'B', 'Aquella que depende sintácticamente y semántica de una proposición principal.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Aquella que depende sintácticamente y semántica de una proposición principal.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-203', 'C', 'Palabras con significado diferente y escritura casi parecida.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-203', 'D', 'Palabras con significado contrario, opuesto y diferente escritura.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-203', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Aquella que depende sintácticamente y semántica de una proposición principal.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-204
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-204',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuáles son los tipos de textos existentes?',
  'medio',
  820,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-204', 'A', 'Lengua que una persona adquiere en su entorno familiar y mediante la cual se comunica normalmente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-204', 'B', 'Descriptivo, narrativo, argumentativo, expositivo, dialogado e instructivo.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Descriptivo, narrativo, argumentativo, expositivo, dialogado e instructivo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-204', 'C', 'Palabra o expresión más suave o decorosa con que se sustituye otra considerada tabú, de mal gusto, grosera o demasiado franca.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-204', 'D', 'Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-204', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Descriptivo, narrativo, argumentativo, expositivo, dialogado e instructivo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-205
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-205',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  'Las palabras “de, con, en, por, para, entre” ¿a qué categoría gramatical pertenecen?',
  'medio',
  821,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-205', 'A', 'A las preposiciones', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "A las preposiciones".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-205', 'B', 'Sustantivo colectivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-205', 'C', 'Positivo, comparativo y superlativo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-205', 'D', 'Modo subjuntivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-205', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "A las preposiciones".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-206
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-206',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Qué función cumple el sujeto?',
  'medio',
  822,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-206', 'A', 'La función copulativa es la de unir dos o más proposiciones con conjunción coordinantes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-206', 'B', 'Es quien realiza la acción o de lo que se habla en la oración.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es quien realiza la acción o de lo que se habla en la oración.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-206', 'C', 'Las barreras en el proceso de comunicación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-206', 'D', 'Separa dos párrafos distintos de contenidos diferentes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-206', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es quien realiza la acción o de lo que se habla en la oración.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-207
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-207',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Qué función cumple el predicado?',
  'medio',
  823,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-207', 'A', 'Es la acción (el verbo) realizada por el sujeto y otorga información completa de una ida a través de sus complementos (directo, indirecto, agente, atributo, de régimen, predicativo y circunstancial).', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la acción (el verbo) realizada por el sujeto y otorga información completa de una ida a través de sus complementos (directo, indirecto, agente, atributo, de régimen, predicativo y circunstancial).".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-207', 'B', 'Es cualquier problema fisiológico, que sea en el cuerpo del receptor o emisor, que interfiera con la comunicación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-207', 'C', 'Es quien realiza la acción o de lo que se habla en la oración.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-207', 'D', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-207', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la acción (el verbo) realizada por el sujeto y otorga información completa de una ida a través de sus complementos (directo, indirecto, agente, atributo, de régimen, predicativo y circunstancial).".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-208
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-208',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué son las palabras tabú?',
  'medio',
  824,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-208', 'A', 'Es cuando la palabra solo tiene un significado único.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-208', 'B', 'Son palabras moralmente inaceptables por una sociedad o religión.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son palabras moralmente inaceptables por una sociedad o religión.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-208', 'C', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-208', 'D', 'Es una palabra o frase que se toma de otro idioma.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-208', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son palabras moralmente inaceptables por una sociedad o religión.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-209
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-209',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Quiénes pueden llegar a formar el complemento directo?',
  'medio',
  825,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-209', 'A', 'Los verbos transitivos', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los verbos transitivos".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-209', 'B', 'Aquellos que mantienen la acción en sí mismos.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-209', 'C', 'Pronombres reflexivos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-209', 'D', 'Adjetivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-209', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los verbos transitivos".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-210
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-210',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Qué es el enunciado?',
  'medio',
  826,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-210', 'A', 'O proposición es un conjunto organizado de palabras que expresan juntas una oración de idea completa.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "O proposición es un conjunto organizado de palabras que expresan juntas una oración de idea completa.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-210', 'B', 'Acción recae sobre el mismo sujeto que la realiza.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-210', 'C', 'Error en la sintaxis o en la conjugación verbal que le quitan pureza y exactitud a un idioma.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-210', 'D', 'Son aquellas que por medio de un nexo coordinante (conjunción) tienen una relación entre dos o más proposiciones independientes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-210', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "O proposición es un conjunto organizado de palabras que expresan juntas una oración de idea completa.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-211
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-211',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál es la función de la oración copulativa?',
  'medio',
  827,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-211', 'A', 'Es la comunicación Humana a través del lenguaje.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-211', 'B', 'Es el medio por el cual se envía el mensaje.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-211', 'C', 'La función copulativa es la de unir dos o más proposiciones con conjunción coordinantes.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La función copulativa es la de unir dos o más proposiciones con conjunción coordinantes.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-211', 'D', 'Función apelativa o conativa. (Según funciones del lenguaje) Es quien escucha y decodifica el mensaje. (Dentro de un proceso comunicativo)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-211', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La función copulativa es la de unir dos o más proposiciones con conjunción coordinantes.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-212
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-212',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál es la función de la oración disyuntiva?',
  'medio',
  828,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-212', 'A', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-212', 'B', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-212', 'C', 'Es un documento escrito que tiene la función de informar de forma argumentativa sobre un tema.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-212', 'D', 'Son oraciones excluyentes que son separadas por la conjunción disyuntiva', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son oraciones excluyentes que son separadas por la conjunción disyuntiva".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-212', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son oraciones excluyentes que son separadas por la conjunción disyuntiva".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-213
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-213',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál es la función de la oración distributiva?',
  'medio',
  829,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-213', 'A', 'Alterna las acciones. Utiliza siempre dos conjunciones: bien /bien, unas /otras, ora /ora, etc.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Alterna las acciones. Utiliza siempre dos conjunciones: bien /bien, unas /otras, ora /ora, etc.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-213', 'B', 'Es un documento escrito que tiene la función de informar de forma argumentativa sobre un tema.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-213', 'C', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-213', 'D', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-213', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Alterna las acciones. Utiliza siempre dos conjunciones: bien /bien, unas /otras, ora /ora, etc.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-214
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-214',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál es la función de la oración consecutiva?',
  'medio',
  830,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-214', 'A', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-214', 'B', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-214', 'C', 'Significante (forma física/escritura) y el significado (definición o imagen)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-214', 'D', 'Separa dos párrafos distintos de contenidos diferentes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-214', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-215
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-215',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cuántas categorías gramaticales existen?',
  'medio',
  831,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-215', 'A', 'Indicio, icono y símbolo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-215', 'B', 'La jerga', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-215', 'C', 'Nueve', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Nueve".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-215', 'D', 'I, u', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-215', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Nueve".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-216
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-216',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cómo se presenta el adjetivo en grado comparativo?',
  'medio',
  832,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-216', 'A', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "lo"', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-216', 'B', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "la"', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-216', 'C', 'En tres formas: superioridad, inferioridad, igualdad', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "En tres formas: superioridad, inferioridad, igualdad".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-216', 'D', 'Aquellos que mantienen la acción en sí mismos.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-216', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "En tres formas: superioridad, inferioridad, igualdad".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-217
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-217',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Qué signo de puntuación incorpora información complementaria como los paréntesis?',
  'medio',
  833,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-217', 'A', 'Diptongo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-217', 'B', 'Virgulilla', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-217', 'C', 'Tilde', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-217', 'D', 'La coma', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La coma".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-217', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La coma".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-218
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-218',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Qué es la oración simple?',
  'medio',
  834,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-218', 'A', 'Aquella que tiene un solo verbo (simple, compuesto o perífrasis verbal)', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Aquella que tiene un solo verbo (simple, compuesto o perífrasis verbal)".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-218', 'B', 'Es el complemento que realiza la acción desde el predicado, generalmente se encuentran en oraciones en voz pasiva.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-218', 'C', 'Concepto, proposición y palabras de enlace y líneas de conexión.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-218', 'D', 'Sustantivas, adjetivas y adverbiales.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-218', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Aquella que tiene un solo verbo (simple, compuesto o perífrasis verbal)".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-219
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-219',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es le grafema?',
  'medio',
  835,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-219', 'A', 'Conjunto de enunciados que componen un documento escrito.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-219', 'B', 'Son palabras que derivan de otra palabra conocida como primitiva.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-219', 'C', 'Unidad mínima e indivisible de la escritura de una lengua.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Unidad mínima e indivisible de la escritura de una lengua.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-219', 'D', 'Variedad de una lengua que se habla en un territorio determinado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-219', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Unidad mínima e indivisible de la escritura de una lengua.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-220
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-220',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es el diccionario?',
  'medio',
  836,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-220', 'A', 'Estudia el conjunto de reglas que rigen a un idioma o lengua en un momento concreto de su evolución.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-220', 'B', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-220', 'C', 'Obra de consulta en que se recoge y se define o traduce, generalmente en orden alfabético, un conjunto de palabras de una o más lenguas o de una materia determinada.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Obra de consulta en que se recoge y se define o traduce, generalmente en orden alfabético, un conjunto de palabras de una o más lenguas o de una materia determinada.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-220', 'D', 'Es cuando la palabra solo tiene un significado único.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-220', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Obra de consulta en que se recoge y se define o traduce, generalmente en orden alfabético, un conjunto de palabras de una o más lenguas o de una materia determinada.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-221
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-221',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué se entiende por obra literaria?',
  'medio',
  837,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-221', 'A', 'Son palabras que no deriva de ninguna otra palabra.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-221', 'B', 'Es una unidad comunicativa formada por un conjunto de oraciones secuenciales que trata un mismo tema.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-221', 'C', 'Palabras compuestas y palabras simples.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-221', 'D', 'Es aquella obra de arte que se presenta en forma escrita, táctil u oral.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es aquella obra de arte que se presenta en forma escrita, táctil u oral.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-221', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es aquella obra de arte que se presenta en forma escrita, táctil u oral.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-222
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-222',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la narración?',
  'medio',
  838,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-222', 'A', 'Es destacar, resaltar las ideas o palabras esenciales de un texto.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-222', 'B', 'Término general que engloba a otro término más específico.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-222', 'C', 'Es el significado o definición comprensiva de un término no directo pero asociado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-222', 'D', 'Relato oral o escrito en el que se cuenta algo que ha sucedido realmente, hechos o historias ficticias.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Relato oral o escrito en el que se cuenta algo que ha sucedido realmente, hechos o historias ficticias.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-222', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Relato oral o escrito en el que se cuenta algo que ha sucedido realmente, hechos o historias ficticias.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-223
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-223',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿El párrafo que contiene una idea con la que se busca convencer al receptor sobre algo que niega o afirma se llama?',
  'medio',
  839,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-223', 'A', 'Concluye un texto.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-223', 'B', 'Son las que afirman o niegan.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-223', 'C', 'Es el contexto', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-223', 'D', 'Argumentativo', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Argumentativo".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-223', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Argumentativo".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-224
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-224',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la leyenda?',
  'medio',
  840,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-224', 'A', 'Palabras con escritura diferente y mismo significado. Puerco/cerdo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-224', 'B', 'El resumen es la exposición breve oral o escrita, de lo esencial de un tema o materia.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-224', 'C', 'Es un sistema de signos ordenados en un lenguaje que producen información y significación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-224', 'D', 'Narración popular que cuenta un hecho real o fabuloso adornado con elementos fantásticos o maravillosos del folclore, que en su origen se transmitía de forma oral.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Narración popular que cuenta un hecho real o fabuloso adornado con elementos fantásticos o maravillosos del folclore, que en su origen se transmitía de forma oral.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-224', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Narración popular que cuenta un hecho real o fabuloso adornado con elementos fantásticos o maravillosos del folclore, que en su origen se transmitía de forma oral.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-225
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-225',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfología y Formación de Palabras' LIMIT 1),
  '¿Qué es la fábula?',
  'medio',
  841,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-225', 'A', 'Porque el lexema sufre una modificación total o parcial', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-225', 'B', 'Porque el lexema no sufre ninguna modificación', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-225', 'C', 'Relato o composición literaria en prosa que proporciona una enseñanza o consejo moral.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Relato o composición literaria en prosa que proporciona una enseñanza o consejo moral.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-225', 'D', 'Afijo que se añade al comienzo de una palabra para formar una palabra derivada.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-225', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Relato o composición literaria en prosa que proporciona una enseñanza o consejo moral.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-226
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-226',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Con que finalidad nace la fábula?',
  'medio',
  842,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-226', 'A', 'Es divertir y enseñar.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es divertir y enseñar.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-226', 'B', 'Del, al', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-226', 'C', 'Por dos o más proposiciones.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-226', 'D', 'Proceso cognitivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-226', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es divertir y enseñar.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-227
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-227',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es el ensayo?',
  'medio',
  843,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-227', 'A', 'Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-227', 'B', 'Es un conjunto de letras orales o escritas que tiene significado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-227', 'C', 'Es el sistema a través del cual el hombre o los animales comunican sus sentimientos e ideas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-227', 'D', 'Son aquellos que hablan de algo que conocemos y podemos identificar.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-227', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-228
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-228',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfología y Formación de Palabras' LIMIT 1),
  '¿Qué es la poesía?',
  'medio',
  844,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-228', 'A', 'Parasíntesis, dando lugar a las palabras parasintéticas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-228', 'B', 'Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo más grande.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-228', 'C', 'Son clases de morfemas que permiten crear nuevas palabras o modificar a las mismas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-228', 'D', 'Composición literaria que se concibe como expresión artística de la belleza por medio de la palabra, en especial aquella que está sujeta a la medida y rima del verso.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Composición literaria que se concibe como expresión artística de la belleza por medio de la palabra, en especial aquella que está sujeta a la medida y rima del verso.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-228', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Composición literaria que se concibe como expresión artística de la belleza por medio de la palabra, en especial aquella que está sujeta a la medida y rima del verso.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-229
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-229',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la connotación?',
  'medio',
  845,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-229', 'A', 'Son los distintos grupos o categorías en que podemos clasificar las obras literarias atendiendo a su contenido.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-229', 'B', 'Abreviatura formada por las letras iniciales de una frase o de una expresión que son normalmente nombres de instituciones, empresas, etc.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-229', 'C', 'Es el significado o definición comprensiva de un término no directo pero asociado.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el significado o definición comprensiva de un término no directo pero asociado.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-229', 'D', 'El estudio del significado de las palabras.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-229', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el significado o definición comprensiva de un término no directo pero asociado.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-230
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-230',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la denotación?',
  'medio',
  846,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-230', 'A', 'Indica la procedencia geográfica.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-230', 'B', 'Del, al', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-230', 'C', 'Gramática sincrónica.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-230', 'D', 'Significado claro y directo.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Significado claro y directo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-230', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Significado claro y directo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-231
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-231',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  'Las palabras: terco y manso ¿Son sinónimas o antónimas?',
  'medio',
  847,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-231', 'A', 'Indica la procedencia geográfica.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-231', 'B', 'Las oraciones.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-231', 'C', 'Antónimas', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Antónimas".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-231', 'D', 'a, e, o', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-231', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Antónimas".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-232
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-232',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  'Indique la clasificación de las palabras según el número de sílabas.',
  'medio',
  848,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-232', 'A', 'Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-232', 'B', 'Hiato o Adiptongo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-232', 'C', 'Monosílaba, bisílaba, trisílaba y polisílaba.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Monosílaba, bisílaba, trisílaba y polisílaba.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-232', 'D', 'La sílaba que no tiene fuerza en su pronunciación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-232', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Monosílaba, bisílaba, trisílaba y polisílaba.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-233
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-233',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Qué es el diptongo?',
  'medio',
  849,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-233', 'A', 'Es una vocal o grupo de letras que se pronuncian en un golpe de voz.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-233', 'B', 'Signos de interrogación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-233', 'C', 'Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-233', 'D', 'Son dos vocales juntas pronunciadas en una misma silaba.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son dos vocales juntas pronunciadas en una misma silaba.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-233', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son dos vocales juntas pronunciadas en una misma silaba.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-234
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-234',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Qué es un Atriptongo?',
  'medio',
  850,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-234', 'A', 'Son dos vocales juntas pronunciadas en una misma silaba.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-234', 'B', 'La sílaba que lleva la mayor entonación de voz.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-234', 'C', 'Son tres vocales juntas pronunciadas en diferentes sílabas', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son tres vocales juntas pronunciadas en diferentes sílabas".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-234', 'D', 'Signos de interrogación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-234', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son tres vocales juntas pronunciadas en diferentes sílabas".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-235
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-235',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué son las palabras homólogas?',
  'medio',
  851,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-235', 'A', 'Término general que engloba a otro término más específico.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-235', 'B', 'Para diferenciar el significado y dar entonación en cada palabra.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-235', 'C', 'El resumen es la exposición breve oral o escrita, de lo esencial de un tema o materia.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-235', 'D', 'Palabras con escritura diferente y mismo significado. Puerco/cerdo', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras con escritura diferente y mismo significado. Puerco/cerdo".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-235', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras con escritura diferente y mismo significado. Puerco/cerdo".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-236
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-236',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Qué son los pronombres posesivos?',
  'medio',
  852,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-236', 'A', 'Los adjetivos calificativos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-236', 'B', 'Es la sustitución de los pronombres personales “lo” y “la” (que representa al objeto directo) por “le”', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-236', 'C', 'Indican si el objeto pertenece a una o varias personas que se llaman poseedores.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Indican si el objeto pertenece a una o varias personas que se llaman poseedores.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-236', 'D', 'Indican proximidad o lejanía respecto a las personas que hablan y escuchan.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-236', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Indican si el objeto pertenece a una o varias personas que se llaman poseedores.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-237
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-237',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Qué son los pronombres demostrativos?',
  'medio',
  853,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-237', 'A', 'Lugar, tiempo, modo, causa, cantidad, interrogativos, afirmativos, negación, duda.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-237', 'B', 'Es la sustitución de los pronombres personales “lo” y “la” (que representa al objeto directo) por “le”', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-237', 'C', 'Cuando la acción la realizan varias personas y ellos mismos se benefician recíprocamente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-237', 'D', 'Indican proximidad o lejanía respecto a las personas que hablan y escuchan.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Indican proximidad o lejanía respecto a las personas que hablan y escuchan.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-237', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Indican proximidad o lejanía respecto a las personas que hablan y escuchan.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-238
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-238',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Qué son los pronombres relativos?',
  'medio',
  854,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-238', 'A', 'Son aquellas que por medio de un nexo coordinante (conjunción) tienen una relación entre dos o más proposiciones independientes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-238', 'B', 'Es el estudio de las reglas y principios de una lengua que rigen la forma de usar y organizar palabras en una oración.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-238', 'C', 'Se refieren a un referente anterior, o antecedente, e introducen una proposición subordinada adjetiva de la que forman parte.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Se refieren a un referente anterior, o antecedente, e introducen una proposición subordinada adjetiva de la que forman parte.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-238', 'D', 'Concepto, proposición y palabras de enlace y líneas de conexión.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-238', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Se refieren a un referente anterior, o antecedente, e introducen una proposición subordinada adjetiva de la que forman parte.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-239
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-239',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Qué son los pronombres indefinidos?',
  'medio',
  855,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-239', 'A', 'Es un determinante que precisa al sustantivo y concuerda con este en género y número.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-239', 'B', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "lo"', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-239', 'C', 'Señalan a personas o cosas de forma imprecisa o vaga, pues son difíciles de limitar o precisar con exactitud.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Señalan a personas o cosas de forma imprecisa o vaga, pues son difíciles de limitar o precisar con exactitud.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-239', 'D', 'Son: Coordinantes y subordinantes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-239', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Señalan a personas o cosas de forma imprecisa o vaga, pues son difíciles de limitar o precisar con exactitud.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-240
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-240',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿A qué se denominan los accidentes del verbo?',
  'medio',
  856,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-240', 'A', 'A las preposiciones', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-240', 'B', 'Adjetivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-240', 'C', 'Oraciones compuestas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-240', 'D', 'A las desinencias.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "A las desinencias.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-240', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "A las desinencias.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-241
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-241',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Qué es el hipérbaton?',
  'medio',
  857,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-241', 'A', 'Los que no tienen un sujeto que realiza la acción.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-241', 'B', 'Son las que poseen dos miembros: Sujeto y Predicado', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-241', 'C', 'Figura retórica de construcción que consiste en la alteración del orden sintáctico que se considera habitual y lógico de las palabras de una oración.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Figura retórica de construcción que consiste en la alteración del orden sintáctico que se considera habitual y lógico de las palabras de una oración.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-241', 'D', 'Aquella que tiene un solo verbo (simple, compuesto o perífrasis verbal)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-241', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Figura retórica de construcción que consiste en la alteración del orden sintáctico que se considera habitual y lógico de las palabras de una oración.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-242
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-242',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es el complemento indirecto?',
  'medio',
  858,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-242', 'A', 'Para diferenciar el significado y dar entonación en cada palabra.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-242', 'B', 'Expresa el destinatario o beneficiario de la acción.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Expresa el destinatario o beneficiario de la acción.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-242', 'C', 'Proceso cognitivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-242', 'D', 'El estudio del significado de las palabras.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-242', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Expresa el destinatario o beneficiario de la acción.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-243
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-243',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cuáles son las preposiciones por las que va acompañada el complemento indirecto?',
  'medio',
  859,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-243', 'A', 'Tiempo, persona, modo, aspecto, voz y número.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-243', 'B', 'Aquellos que mantienen la acción en sí mismos.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-243', 'C', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "lo"', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-243', 'D', 'La preposición “a” y “para”, actualmente es solo la primera preposición.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La preposición “a” y “para”, actualmente es solo la primera preposición.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-243', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La preposición “a” y “para”, actualmente es solo la primera preposición.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-244
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-244',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál es la función que tienen en común las oraciones enunciativas, declarativas o aseverativas?',
  'medio',
  860,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-244', 'A', 'Argumentativo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-244', 'B', 'Por Ferdinand Saussure', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-244', 'C', 'Son las que afirman o niegan.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son las que afirman o niegan.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-244', 'D', 'Es el ruido.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-244', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son las que afirman o niegan.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-245
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-245',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál es la función que tienen en común las oraciones exhortativas o imperativas?',
  'medio',
  861,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-245', 'A', 'Se utilizan para expresar: un consejo, un ruego o petición, un mandato o una orden, una prohibición o negativa.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Se utilizan para expresar: un consejo, un ruego o petición, un mandato o una orden, una prohibición o negativa.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-245', 'B', 'Significante (forma física/escritura) y el significado (definición o imagen)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-245', 'C', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-245', 'D', 'Es el medio por el cual se envía el mensaje.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-245', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Se utilizan para expresar: un consejo, un ruego o petición, un mandato o una orden, una prohibición o negativa.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-246
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-246',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué son los barbarismos?',
  'medio',
  862,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-246', 'A', 'Es un dicho popular y anónimo de carácter sentencioso (enseñanza moral).', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-246', 'B', 'Lengua que una persona adquiere en su entorno familiar y mediante la cual se comunica normalmente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-246', 'C', 'Consiste en pronunciar o escribir mal las palabras, o en emplear vocablos impropios como el abuso con vocablos extranjeros.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Consiste en pronunciar o escribir mal las palabras, o en emplear vocablos impropios como el abuso con vocablos extranjeros.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-246', 'D', 'Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-246', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Consiste en pronunciar o escribir mal las palabras, o en emplear vocablos impropios como el abuso con vocablos extranjeros.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-247
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-247',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Qué son los solecismos?',
  'medio',
  863,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-247', 'A', 'Es el complemento que realiza la acción desde el predicado, generalmente se encuentran en oraciones en voz pasiva.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-247', 'B', 'Sustantivas, adjetivas y adverbiales.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-247', 'C', 'Error en la sintaxis o en la conjugación verbal que le quitan pureza y exactitud a un idioma.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Error en la sintaxis o en la conjugación verbal que le quitan pureza y exactitud a un idioma.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-247', 'D', 'Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-247', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Error en la sintaxis o en la conjugación verbal que le quitan pureza y exactitud a un idioma.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-248
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-248',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿En qué consisten los vicios gramaticales?',
  'medio',
  864,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-248', 'A', 'Mala ubicación de los signos de puntuación', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Mala ubicación de los signos de puntuación".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-248', 'B', 'La sílaba que lleva la mayor entonación de voz.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-248', 'C', 'Son tres vocales juntas pronunciadas en diferentes sílabas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-248', 'D', 'Agudas, graves o llanas, esdrújulas y sobresdrújulas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-248', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Mala ubicación de los signos de puntuación".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-249
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-249',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué son los modismos?',
  'medio',
  865,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-249', 'A', 'Es la ciencia que estudia cómo se producen y se perciben los sonidos de una lengua.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-249', 'B', 'Consiste en un texto expositivo-argumentativo, normalmente no firmado, que explica, valora y juzga un hecho noticioso de especial importancia.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-249', 'C', 'Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-249', 'D', 'Es una expresión fija cuyo significado no puede deducirse de las palabras que la componen.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una expresión fija cuyo significado no puede deducirse de las palabras que la componen.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-249', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una expresión fija cuyo significado no puede deducirse de las palabras que la componen.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-250
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-250',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué son los artículos definidos?',
  'medio',
  866,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-250', 'A', 'Son aquellos que hablan de algo que conocemos y podemos identificar.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son aquellos que hablan de algo que conocemos y podemos identificar.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-250', 'B', 'Género literario constituido por las obras que se caracterizan por expresar sentimientos y emociones profundas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-250', 'C', 'Lingüística y antiguamente era la gramática.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-250', 'D', 'Es un sistema de signos ordenados en un lenguaje que producen información y significación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-250', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son aquellos que hablan de algo que conocemos y podemos identificar.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-251
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-251',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál es la función de los artículos indefinidos?',
  'medio',
  867,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-251', 'A', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-251', 'B', 'La crítica periodística cumple tres funciones simultáneas: informa, orienta y educa a los lectores.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-251', 'C', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son aquellos que hablan de algo que no conocemos o que no podemos identificar.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-251', 'D', 'Es la comunicación Humana a través del lenguaje.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-251', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son aquellos que hablan de algo que no conocemos o que no podemos identificar.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-252
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-252',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Qué signos de puntuación se usan para encerrar ciertas aclaraciones o incisos que se separan del resto del discurso?',
  'medio',
  868,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-252', 'A', 'Los corchetes', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-252', 'B', 'Los paréntesis', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los paréntesis".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-252', 'C', 'Signos de interrogación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-252', 'D', 'Los dos puntos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-252', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los paréntesis".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-253
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-253',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué son las palabras primitivas?',
  'medio',
  869,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-253', 'A', 'Proceso cognitivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-253', 'B', 'Son herramientas gráficas para organizar y representar el conocimiento.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-253', 'C', 'Indicio, icono y símbolo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-253', 'D', 'Son palabras que no deriva de ninguna otra palabra.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son palabras que no deriva de ninguna otra palabra.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-253', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son palabras que no deriva de ninguna otra palabra.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-254
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-254',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cómo se dividen las palabras por su origen?',
  'medio',
  870,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-254', 'A', 'Son: informativo, opinión, interpretativo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-254', 'B', 'La jerga', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-254', 'C', 'Primitivas y derivadas', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Primitivas y derivadas".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-254', 'D', 'Indicio, icono y símbolo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-254', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Primitivas y derivadas".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-255
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-255',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Qué es el complemento agente?',
  'medio',
  871,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-255', 'A', 'Es el complemento que realiza la acción desde el predicado, generalmente se encuentran en oraciones en voz pasiva.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el complemento que realiza la acción desde el predicado, generalmente se encuentran en oraciones en voz pasiva.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-255', 'B', 'Acción recae sobre el mismo sujeto que la realiza.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-255', 'C', 'Es el estudio de las reglas y principios de una lengua que rigen la forma de usar y organizar palabras en una oración.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-255', 'D', 'Dos tipos de predicado: Verbal y Nominal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-255', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el complemento que realiza la acción desde el predicado, generalmente se encuentran en oraciones en voz pasiva.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-256
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-256',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Semántica y Vicios de Dicción' LIMIT 1),
  '¿Cuál es la ciencia que se ocupa del estudio del contenido significativo de las palabras tomando en cuenta muchas veces su contexto?',
  'medio',
  872,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-256', 'A', 'La semántica.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La semántica.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-256', 'B', 'Adjetivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-256', 'C', 'Los adjetivos calificativos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-256', 'D', 'Oraciones compuestas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-256', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La semántica.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-257
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-257',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué se considera las formas vulgares del vocabulario que dentro de la comunidad lingüística desarrollan algunos grupos por razones distintivas?',
  'medio',
  873,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-257', 'A', 'Las oraciones.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-257', 'B', 'La jerga', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La jerga".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-257', 'C', 'La fonética articulatoria', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-257', 'D', 'Indicio, icono y símbolo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-257', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La jerga".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-258
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-258',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  'Las palabras “argentino” ¿A qué categoría gramatical pertenece?',
  'medio',
  874,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-258', 'A', 'Adjetivo', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Adjetivo".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-258', 'B', 'A las preposiciones', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-258', 'C', 'Los verbos transitivos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-258', 'D', 'Oraciones compuestas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-258', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Adjetivo".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-259
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-259',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál es la función de las fichas bibliográficas?',
  'medio',
  875,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-259', 'A', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-259', 'B', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-259', 'C', 'Se utilizan para expresar: un consejo, un ruego o petición, un mandato o una orden, una prohibición o negativa.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-259', 'D', 'Consiste en contar hechos, reales o ficticios, que suceden a los personajes en espacio y tiempo determinado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-259', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-260
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-260',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la sigla?',
  'medio',
  876,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-260', 'A', 'Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-260', 'B', '3 tipos de puntos que son: seguido, aparte y final.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-260', 'C', 'Es una palabra o frase que se toma de otro idioma.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-260', 'D', 'Abreviatura formada por las letras iniciales de una frase o de una expresión que son normalmente nombres de instituciones, empresas, etc.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Abreviatura formada por las letras iniciales de una frase o de una expresión que son normalmente nombres de instituciones, empresas, etc.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-260', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Abreviatura formada por las letras iniciales de una frase o de una expresión que son normalmente nombres de instituciones, empresas, etc.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-261
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-261',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿A qué se refiere la reseña?',
  'medio',
  877,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-261', 'A', 'Es una nota breve que examina y resume el contenido de un libro, una película, un disco, una obra científica o un evento.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una nota breve que examina y resume el contenido de un libro, una película, un disco, una obra científica o un evento.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-261', 'B', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-261', 'C', 'Palabras de significado particular que son parte de otra palabra de significado general.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-261', 'D', 'Al idioma no nativo de una persona o territorio, es decir, a cualquier lengua diferente que se ha aprendido y que es distinta a la lengua materna.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-261', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una nota breve que examina y resume el contenido de un libro, una película, un disco, una obra científica o un evento.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-262
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-262',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es el bilingüismo?',
  'medio',
  878,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-262', 'A', 'Lingüística y antiguamente era la gramática.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-262', 'B', 'Su objetivo es entregar información de actualidad.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-262', 'C', 'Son los distintos grupos o categorías en que podemos clasificar las obras literarias atendiendo a su contenido.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-262', 'D', 'Uso habitual de dos lenguas indistintamente por parte de un individuo.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Uso habitual de dos lenguas indistintamente por parte de un individuo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-262', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Uso habitual de dos lenguas indistintamente por parte de un individuo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-263
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-263',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿A que se denomina Léxico?',
  'medio',
  879,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-263', 'A', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-263', 'B', 'Palabras con escritura diferente y mismo significado. Puerco/cerdo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-263', 'C', 'Son proposiciones que están conectadas principalmente por comas "," o puntos y coma ";" o dos puntos (:) y no presentan palabras como nexos de unión.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-263', 'D', 'Es el conjunto de palabras que conforman una determinada lengua y, por extensión, también se denomina así a los diccionarios que los recogen.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el conjunto de palabras que conforman una determinada lengua y, por extensión, también se denomina así a los diccionarios que los recogen.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-263', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el conjunto de palabras que conforman una determinada lengua y, por extensión, también se denomina así a los diccionarios que los recogen.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-264
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-264',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cómo se denomina el sintagma?',
  'medio',
  880,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-264', 'A', 'Separa dos párrafos distintos de contenidos diferentes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-264', 'B', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-264', 'C', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-264', 'D', 'Es una combinación de palabras que desempeña alguna función sintáctica dentro de la oración.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una combinación de palabras que desempeña alguna función sintáctica dentro de la oración.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-264', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una combinación de palabras que desempeña alguna función sintáctica dentro de la oración.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-265
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-265',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿Qué es la proposición?',
  'medio',
  881,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-265', 'A', 'Concepto, proposición y palabras de enlace y líneas de conexión.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-265', 'B', 'Es el complemento que realiza la acción desde el predicado, generalmente se encuentran en oraciones en voz pasiva.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-265', 'C', 'O enunciado es un conjunto organizado de palabras que expresan juntas una oración de idea completa.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "O enunciado es un conjunto organizado de palabras que expresan juntas una oración de idea completa.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-265', 'D', 'Son las que poseen dos miembros: Sujeto y Predicado', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-265', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "O enunciado es un conjunto organizado de palabras que expresan juntas una oración de idea completa.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-266
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-266',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es el discurso?',
  'medio',
  882,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-266', 'A', 'Exposición oral sobre un asunto determinado, pronunciada ante un público a fin de convencerlo o conmoverlo, en especial en un acto solemne o político.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Exposición oral sobre un asunto determinado, pronunciada ante un público a fin de convencerlo o conmoverlo, en especial en un acto solemne o político.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-266', 'B', 'Exposición breve y personal, escrita u oral, que similar al resumen contiene un conjunto de ideas fundamentales y relacionadas con un asunto o materia y que estaban dispersas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-266', 'C', 'Es la coherencia entre palabras acorde al género y número.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-266', 'D', 'Actividad que consiste en construir, descifrar e interpretar el significado de cualquier tipo de signo que nos proporciona conocimiento.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-266', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Exposición oral sobre un asunto determinado, pronunciada ante un público a fin de convencerlo o conmoverlo, en especial en un acto solemne o político.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-267
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-267',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la lírica?',
  'medio',
  883,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-267', 'A', 'Género literario constituido por las obras que se caracterizan por expresar sentimientos y emociones profundas.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Género literario constituido por las obras que se caracterizan por expresar sentimientos y emociones profundas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-267', 'B', 'Para diferenciar el significado y dar entonación en cada palabra.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-267', 'C', 'Son: género masculino, femenino, heterónimo, epiceno y ambiguo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-267', 'D', 'Actividad que consiste en construir, descifrar e interpretar el significado de cualquier tipo de signo que nos proporciona conocimiento.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-267', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Género literario constituido por las obras que se caracterizan por expresar sentimientos y emociones profundas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-268
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-268',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la Prosa?',
  'medio',
  884,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-268', 'A', 'Forma de expresión lingüística habitual, no sujeta a la medida y cadencia del verso.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Forma de expresión lingüística habitual, no sujeta a la medida y cadencia del verso.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-268', 'B', 'Es aquel que representa algún episodio o conflicto de la vida de los seres humanos por medio del diálogo de los personajes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-268', 'C', 'Es un conjunto de letras orales o escritas que tiene significado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-268', 'D', 'Son aquellos que hablan de algo que conocemos y podemos identificar.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-268', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Forma de expresión lingüística habitual, no sujeta a la medida y cadencia del verso.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-269
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-269',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿A qué se denomina el verso?',
  'medio',
  885,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-269', 'A', 'Para una correcta expresión y comprensión de los mensajes escritos.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-269', 'B', 'Se emplea para distinguir significados en pares de palabras, frecuentemente monosílabas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-269', 'C', 'Un verso es un conjunto de palabras que están sujetas a un ritmo y que están determinadas por una cierta cantidad de sílabas.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Un verso es un conjunto de palabras que están sujetas a un ritmo y que están determinadas por una cierta cantidad de sílabas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-269', 'D', 'Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-269', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Un verso es un conjunto de palabras que están sujetas a un ritmo y que están determinadas por una cierta cantidad de sílabas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-270
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-270',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿A qué se llama sintaxis?',
  'medio',
  886,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-270', 'A', 'Es la combinación de dos o más palabras que funcionan como una unidad, y cuyo significado no se puede deducir de las palabras que la componen.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-270', 'B', 'Es quien realiza la acción o de lo que se habla en la oración.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-270', 'C', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-270', 'D', 'Disciplina lingüística que estudia el orden y la relación de las palabras o sintagmas en la oración, así como las funciones que cumplen', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Disciplina lingüística que estudia el orden y la relación de las palabras o sintagmas en la oración, así como las funciones que cumplen".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-270', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Disciplina lingüística que estudia el orden y la relación de las palabras o sintagmas en la oración, así como las funciones que cumplen".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-271
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-271',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es retórica?',
  'medio',
  887,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-271', 'A', 'El estudio de las reglas y principios que gobiernan el uso de las lenguas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-271', 'B', 'Es un conjunto de letras orales o escritas que tiene significado.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-271', 'C', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-271', 'D', 'Conjunto de reglas o principios que se refieren al arte de hablar o escribir de forma elegante y con corrección con el fin de deleitar, conmover o persuadir.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Conjunto de reglas o principios que se refieren al arte de hablar o escribir de forma elegante y con corrección con el fin de deleitar, conmover o persuadir.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-271', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Conjunto de reglas o principios que se refieren al arte de hablar o escribir de forma elegante y con corrección con el fin de deleitar, conmover o persuadir.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-272
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-272',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Estructura Oracional' LIMIT 1),
  '¿A qué se denomina las oraciones impersonales?',
  'medio',
  888,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-272', 'A', 'Dos tipos de predicado: Verbal y Nominal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-272', 'B', 'Oración principal, oraciones secundarias, coherencia y cohesión.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-272', 'C', 'Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-272', 'D', 'O enunciado es un conjunto organizado de palabras que expresan juntas una oración de idea completa.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-272', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-273
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-273',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿A qué clase de pronombres pertenecen: me, te, se, nos, os?',
  'medio',
  889,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-273', 'A', 'Los Pronombre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-273', 'B', 'Pronombres reflexivos', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Pronombres reflexivos".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-273', 'C', 'Los verbos transitivos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-273', 'D', 'Tiempo, persona, modo, aspecto, voz y número.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-273', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Pronombres reflexivos".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-274
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-274',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Categorías Gramaticales' LIMIT 1),
  '¿Cómo se llaman a las construcciones gramaticales con dos o más verbos?',
  'medio',
  890,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-274', 'A', 'Preposición', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-274', 'B', 'Aquellos que tiene un objeto directo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-274', 'C', 'Adjetivo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-274', 'D', 'Oraciones compuestas', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Oraciones compuestas".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-274', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Oraciones compuestas".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-275
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-275',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  'Si una palabra lleva el acento en la última sílaba y termina en vocal o consonante -n o -s, ¿a qué tipo de clasificación pertenece?',
  'medio',
  891,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-275', 'A', 'El asterisco', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-275', 'B', 'Palabras agudas (u oxítonas).', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras agudas (u oxítonas).".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-275', 'C', 'La ortografía', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-275', 'D', 'Graves', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-275', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras agudas (u oxítonas).".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-276
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-276',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Qué tipos de palabras se acentúan sin excepción?',
  'medio',
  892,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-276', 'A', 'Los dos puntos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-276', 'B', 'Acento distinto', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-276', 'C', 'Acento Tónico, Intensidad o Arsis.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-276', 'D', 'Esdrújulas y sobreesdrújulas', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Esdrújulas y sobreesdrújulas".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-276', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Esdrújulas y sobreesdrújulas".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-277
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-277',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Fonética, Acentuación y Ortografía' LIMIT 1),
  '¿Qué es la rima?',
  'medio',
  893,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-277', 'A', 'Es la mayor fuerza de intensidad al pronunciar una sílaba y es aquel que no lleva ninguna marca de escritura.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-277', 'B', 'Son: barra oblicua (/), barra doble (//),barra inversa (\), barra vertical (|), doble barra vertical (||).', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-277', 'C', 'Para una correcta expresión y comprensión de los mensajes escritos.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-277', 'D', 'Semejanza o igualdad de sonidos entre dos o más palabras a partir de la última sílaba acentuada; en especial, aquella que se produce entre las palabras finales de los versos de un poema.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Semejanza o igualdad de sonidos entre dos o más palabras a partir de la última sílaba acentuada; en especial, aquella que se produce entre las palabras finales de los versos de un poema.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-277', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Semejanza o igualdad de sonidos entre dos o más palabras a partir de la última sílaba acentuada; en especial, aquella que se produce entre las palabras finales de los versos de un poema.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-278
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-278',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué son los refranes?',
  'medio',
  894,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-278', 'A', 'Lengua que una persona adquiere en su entorno familiar y mediante la cual se comunica normalmente.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-278', 'B', 'Término general que engloba a otro término más específico.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-278', 'C', 'Es un dicho popular y anónimo de carácter sentencioso (enseñanza moral).', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un dicho popular y anónimo de carácter sentencioso (enseñanza moral).".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-278', 'D', 'Por dos o más proposiciones.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-278', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un dicho popular y anónimo de carácter sentencioso (enseñanza moral).".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-279
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-279',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Comunicación y Teoría del Lenguaje' LIMIT 1),
  '¿Cuál es la función principal de un texto informativo?',
  'medio',
  895,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-279', 'A', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-279', 'B', 'Convencer o persuadir al receptor para que actúe de una manera determinada.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-279', 'C', 'Es la presentación de un buen contenido informativo con ideas ordenadas, claras y lo más explicativo posible que permita al lector la comprensión del texto', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la presentación de un buen contenido informativo con ideas ordenadas, claras y lo más explicativo posible que permita al lector la comprensión del texto".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-279', 'D', 'Separa dos párrafos distintos de contenidos diferentes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-279', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la presentación de un buen contenido informativo con ideas ordenadas, claras y lo más explicativo posible que permita al lector la comprensión del texto".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-280
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-280',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la redacción?',
  'medio',
  896,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-280', 'A', 'Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo pequeño.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-280', 'B', 'Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-280', 'C', 'Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-280', 'D', 'El editorial, el artículo de opinión, y sus modalidades el comentario o la columna, la crítica y las cartas al director.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-280', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-281
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-281',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Qué es la síntesis?',
  'medio',
  897,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-281', 'A', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-281', 'B', 'Exposición breve y personal, escrita u oral, que similar al resumen contiene un conjunto de ideas fundamentales y relacionadas con un asunto o materia y que estaban dispersas.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Exposición breve y personal, escrita u oral, que similar al resumen contiene un conjunto de ideas fundamentales y relacionadas con un asunto o materia y que estaban dispersas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-281', 'C', 'Son aquellos que hablan de algo que conocemos y podemos identificar.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-281', 'D', 'Conjunto de reglas o principios que se refieren al arte de hablar o escribir de forma elegante y con corrección con el fin de deleitar, conmover o persuadir.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-281', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Exposición breve y personal, escrita u oral, que similar al resumen contiene un conjunto de ideas fundamentales y relacionadas con un asunto o materia y que estaban dispersas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-282
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-282',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿A qué se denomina un acrónimo?',
  'medio',
  898,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-282', 'A', 'Término general que engloba a otro término más específico.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-282', 'B', 'Es aquel que representa algún episodio o conflicto de la vida de los seres humanos por medio del diálogo de los personajes.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-282', 'C', 'Es un sistema de signos ordenados en un lenguaje que producen información y significación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-282', 'D', 'Un acrónimo es una sigla que se pronuncia como una palabra y que, debido al uso frecuente, acaba por convertirse en un vocablo más de la lengua.', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Un acrónimo es una sigla que se pronuncia como una palabra y que, debido al uso frecuente, acaba por convertirse en un vocablo más de la lengua.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-282', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Un acrónimo es una sigla que se pronuncia como una palabra y que, debido al uso frecuente, acaba por convertirse en un vocablo más de la lengua.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-283
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-283',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Lengua y Gramática General' LIMIT 1),
  '¿Cómo se llama a la actividad que consiste en interpretar y descifrar una serie de signos escritos?',
  'medio',
  899,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-283', 'A', 'Gramática sincrónica.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-283', 'B', 'Nueve', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-283', 'C', 'Significado claro y directo.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-283', 'D', 'Lectura', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Lectura".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-283', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Lectura".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-LEN-284
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-LEN-284',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfología y Formación de Palabras' LIMIT 1),
  '¿Cómo son considerados los derivativos “semi y pos”?',
  'medio',
  900,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-284', 'A', 'Despectivos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-284', 'B', 'Prefijos', true, 'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Prefijos".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-284', 'C', 'La Morfología.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-LEN-284', 'D', 'Morfema flexivo-Desinencias', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-LEN-284', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Prefijos".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;
