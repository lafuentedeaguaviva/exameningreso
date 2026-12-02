-- ============================================================================
-- PARTE 12 de 13: Preguntas COLMIL (150 reactivos)
-- ============================================================================

DO $$
BEGIN




-- Pregunta COLMIL-LEN-210
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-210', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Qué es el enunciado?', 'Media', 826)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-210', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "O proposición es un conjunto organizado de palabras que expresan juntas una oración de idea completa.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-210-OP-A', 'COLMIL-LEN-210', 'A', 'O proposición es un conjunto organizado de palabras que expresan juntas una oración de idea completa.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-210-OP-B', 'COLMIL-LEN-210', 'B', 'Acción recae sobre el mismo sujeto que la realiza.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-210-OP-C', 'COLMIL-LEN-210', 'C', 'Error en la sintaxis o en la conjugación verbal que le quitan pureza y exactitud a un idioma.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-210-OP-D', 'COLMIL-LEN-210', 'D', 'Son aquellas que por medio de un nexo coordinante (conjunción) tienen una relación entre dos o más proposiciones independientes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-211
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-211', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cuál es la función de la oración copulativa?', 'Media', 827)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-211', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La función copulativa es la de unir dos o más proposiciones con conjunción coordinantes.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-211-OP-A', 'COLMIL-LEN-211', 'A', 'Es la comunicación Humana a través del lenguaje.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-211-OP-B', 'COLMIL-LEN-211', 'B', 'Es el medio por el cual se envía el mensaje.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-211-OP-C', 'COLMIL-LEN-211', 'C', 'La función copulativa es la de unir dos o más proposiciones con conjunción coordinantes.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-211-OP-D', 'COLMIL-LEN-211', 'D', 'Función apelativa o conativa. (Según funciones del lenguaje) Es quien escucha y decodifica el mensaje. (Dentro de un proceso comunicativo)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-212
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-212', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cuál es la función de la oración disyuntiva?', 'Media', 828)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-212', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son oraciones excluyentes que son separadas por la conjunción disyuntiva".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-212-OP-A', 'COLMIL-LEN-212', 'A', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-212-OP-B', 'COLMIL-LEN-212', 'B', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-212-OP-C', 'COLMIL-LEN-212', 'C', 'Es un documento escrito que tiene la función de informar de forma argumentativa sobre un tema.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-212-OP-D', 'COLMIL-LEN-212', 'D', 'Son oraciones excluyentes que son separadas por la conjunción disyuntiva', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-213
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-213', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cuál es la función de la oración distributiva?', 'Media', 829)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-213', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Alterna las acciones. Utiliza siempre dos conjunciones: bien /bien, unas /otras, ora /ora, etc.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-213-OP-A', 'COLMIL-LEN-213', 'A', 'Alterna las acciones. Utiliza siempre dos conjunciones: bien /bien, unas /otras, ora /ora, etc.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-213-OP-B', 'COLMIL-LEN-213', 'B', 'Es un documento escrito que tiene la función de informar de forma argumentativa sobre un tema.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-213-OP-C', 'COLMIL-LEN-213', 'C', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-213-OP-D', 'COLMIL-LEN-213', 'D', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-214
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-214', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cuál es la función de la oración consecutiva?', 'Media', 830)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-214', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-214-OP-A', 'COLMIL-LEN-214', 'A', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-214-OP-B', 'COLMIL-LEN-214', 'B', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-214-OP-C', 'COLMIL-LEN-214', 'C', 'Significante (forma física/escritura) y el significado (definición o imagen)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-214-OP-D', 'COLMIL-LEN-214', 'D', 'Separa dos párrafos distintos de contenidos diferentes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-215
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-215', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cuántas categorías gramaticales existen?', 'Media', 831)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-215', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Nueve".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-215-OP-A', 'COLMIL-LEN-215', 'A', 'Indicio, icono y símbolo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-215-OP-B', 'COLMIL-LEN-215', 'B', 'La jerga', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-215-OP-C', 'COLMIL-LEN-215', 'C', 'Nueve', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-215-OP-D', 'COLMIL-LEN-215', 'D', 'I, u', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-216
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-216', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Cómo se presenta el adjetivo en grado comparativo?', 'Media', 832)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-216', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "En tres formas: superioridad, inferioridad, igualdad".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-216-OP-A', 'COLMIL-LEN-216', 'A', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "lo"', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-216-OP-B', 'COLMIL-LEN-216', 'B', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "la"', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-216-OP-C', 'COLMIL-LEN-216', 'C', 'En tres formas: superioridad, inferioridad, igualdad', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-216-OP-D', 'COLMIL-LEN-216', 'D', 'Aquellos que mantienen la acción en sí mismos.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-217
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-217', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Qué signo de puntuación incorpora información complementaria como los paréntesis?', 'Media', 833)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-217', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La coma".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-217-OP-A', 'COLMIL-LEN-217', 'A', 'Diptongo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-217-OP-B', 'COLMIL-LEN-217', 'B', 'Virgulilla', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-217-OP-C', 'COLMIL-LEN-217', 'C', 'Tilde', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-217-OP-D', 'COLMIL-LEN-217', 'D', 'La coma', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-218
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-218', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Qué es la oración simple?', 'Media', 834)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-218', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Aquella que tiene un solo verbo (simple, compuesto o perífrasis verbal)".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-218-OP-A', 'COLMIL-LEN-218', 'A', 'Aquella que tiene un solo verbo (simple, compuesto o perífrasis verbal)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-218-OP-B', 'COLMIL-LEN-218', 'B', 'Es el complemento que realiza la acción desde el predicado, generalmente se encuentran en oraciones en voz pasiva.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-218-OP-C', 'COLMIL-LEN-218', 'C', 'Concepto, proposición y palabras de enlace y líneas de conexión.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-218-OP-D', 'COLMIL-LEN-218', 'D', 'Sustantivas, adjetivas y adverbiales.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-219
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-219', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es le grafema?', 'Media', 835)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-219', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Unidad mínima e indivisible de la escritura de una lengua.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-219-OP-A', 'COLMIL-LEN-219', 'A', 'Conjunto de enunciados que componen un documento escrito.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-219-OP-B', 'COLMIL-LEN-219', 'B', 'Son palabras que derivan de otra palabra conocida como primitiva.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-219-OP-C', 'COLMIL-LEN-219', 'C', 'Unidad mínima e indivisible de la escritura de una lengua.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-219-OP-D', 'COLMIL-LEN-219', 'D', 'Variedad de una lengua que se habla en un territorio determinado.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-220
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-220', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es el diccionario?', 'Media', 836)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-220', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Obra de consulta en que se recoge y se define o traduce, generalmente en orden alfabético, un conjunto de palabras de una o más lenguas o de una materia determinada.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-220-OP-A', 'COLMIL-LEN-220', 'A', 'Estudia el conjunto de reglas que rigen a un idioma o lengua en un momento concreto de su evolución.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-220-OP-B', 'COLMIL-LEN-220', 'B', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-220-OP-C', 'COLMIL-LEN-220', 'C', 'Obra de consulta en que se recoge y se define o traduce, generalmente en orden alfabético, un conjunto de palabras de una o más lenguas o de una materia determinada.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-220-OP-D', 'COLMIL-LEN-220', 'D', 'Es cuando la palabra solo tiene un significado único.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-221
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-221', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué se entiende por obra literaria?', 'Media', 837)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-221', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es aquella obra de arte que se presenta en forma escrita, táctil u oral.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-221-OP-A', 'COLMIL-LEN-221', 'A', 'Son palabras que no deriva de ninguna otra palabra.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-221-OP-B', 'COLMIL-LEN-221', 'B', 'Es una unidad comunicativa formada por un conjunto de oraciones secuenciales que trata un mismo tema.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-221-OP-C', 'COLMIL-LEN-221', 'C', 'Palabras compuestas y palabras simples.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-221-OP-D', 'COLMIL-LEN-221', 'D', 'Es aquella obra de arte que se presenta en forma escrita, táctil u oral.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-222
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-222', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la narración?', 'Media', 838)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-222', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Relato oral o escrito en el que se cuenta algo que ha sucedido realmente, hechos o historias ficticias.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-222-OP-A', 'COLMIL-LEN-222', 'A', 'Es destacar, resaltar las ideas o palabras esenciales de un texto.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-222-OP-B', 'COLMIL-LEN-222', 'B', 'Término general que engloba a otro término más específico.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-222-OP-C', 'COLMIL-LEN-222', 'C', 'Es el significado o definición comprensiva de un término no directo pero asociado.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-222-OP-D', 'COLMIL-LEN-222', 'D', 'Relato oral o escrito en el que se cuenta algo que ha sucedido realmente, hechos o historias ficticias.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-223
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-223', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿El párrafo que contiene una idea con la que se busca convencer al receptor sobre algo que niega o afirma se llama?', 'Media', 839)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-223', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Argumentativo".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-223-OP-A', 'COLMIL-LEN-223', 'A', 'Concluye un texto.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-223-OP-B', 'COLMIL-LEN-223', 'B', 'Son las que afirman o niegan.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-223-OP-C', 'COLMIL-LEN-223', 'C', 'Es el contexto', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-223-OP-D', 'COLMIL-LEN-223', 'D', 'Argumentativo', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-224
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-224', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la leyenda?', 'Media', 840)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-224', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Narración popular que cuenta un hecho real o fabuloso adornado con elementos fantásticos o maravillosos del folclore, que en su origen se transmitía de forma oral.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-224-OP-A', 'COLMIL-LEN-224', 'A', 'Palabras con escritura diferente y mismo significado. Puerco/cerdo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-224-OP-B', 'COLMIL-LEN-224', 'B', 'El resumen es la exposición breve oral o escrita, de lo esencial de un tema o materia.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-224-OP-C', 'COLMIL-LEN-224', 'C', 'Es un sistema de signos ordenados en un lenguaje que producen información y significación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-224-OP-D', 'COLMIL-LEN-224', 'D', 'Narración popular que cuenta un hecho real o fabuloso adornado con elementos fantásticos o maravillosos del folclore, que en su origen se transmitía de forma oral.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-225
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-225', 'colmil', 'tema_colmil_morfolog_a_y_formaci_n_de_palabras', '¿Qué es la fábula?', 'Media', 841)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-225', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Relato o composición literaria en prosa que proporciona una enseñanza o consejo moral.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-225-OP-A', 'COLMIL-LEN-225', 'A', 'Porque el lexema sufre una modificación total o parcial', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-225-OP-B', 'COLMIL-LEN-225', 'B', 'Porque el lexema no sufre ninguna modificación', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-225-OP-C', 'COLMIL-LEN-225', 'C', 'Relato o composición literaria en prosa que proporciona una enseñanza o consejo moral.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-225-OP-D', 'COLMIL-LEN-225', 'D', 'Afijo que se añade al comienzo de una palabra para formar una palabra derivada.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-226
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-226', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Con que finalidad nace la fábula?', 'Media', 842)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-226', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es divertir y enseñar.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-226-OP-A', 'COLMIL-LEN-226', 'A', 'Es divertir y enseñar.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-226-OP-B', 'COLMIL-LEN-226', 'B', 'Del, al', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-226-OP-C', 'COLMIL-LEN-226', 'C', 'Por dos o más proposiciones.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-226-OP-D', 'COLMIL-LEN-226', 'D', 'Proceso cognitivo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-227
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-227', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es el ensayo?', 'Media', 843)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-227', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-227-OP-A', 'COLMIL-LEN-227', 'A', 'Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-227-OP-B', 'COLMIL-LEN-227', 'B', 'Es un conjunto de letras orales o escritas que tiene significado.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-227-OP-C', 'COLMIL-LEN-227', 'C', 'Es el sistema a través del cual el hombre o los animales comunican sus sentimientos e ideas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-227-OP-D', 'COLMIL-LEN-227', 'D', 'Son aquellos que hablan de algo que conocemos y podemos identificar.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-228
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-228', 'colmil', 'tema_colmil_morfolog_a_y_formaci_n_de_palabras', '¿Qué es la poesía?', 'Media', 844)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-228', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Composición literaria que se concibe como expresión artística de la belleza por medio de la palabra, en especial aquella que está sujeta a la medida y rima del verso.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-228-OP-A', 'COLMIL-LEN-228', 'A', 'Parasíntesis, dando lugar a las palabras parasintéticas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-228-OP-B', 'COLMIL-LEN-228', 'B', 'Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo más grande.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-228-OP-C', 'COLMIL-LEN-228', 'C', 'Son clases de morfemas que permiten crear nuevas palabras o modificar a las mismas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-228-OP-D', 'COLMIL-LEN-228', 'D', 'Composición literaria que se concibe como expresión artística de la belleza por medio de la palabra, en especial aquella que está sujeta a la medida y rima del verso.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-229
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-229', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la connotación?', 'Media', 845)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-229', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el significado o definición comprensiva de un término no directo pero asociado.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-229-OP-A', 'COLMIL-LEN-229', 'A', 'Son los distintos grupos o categorías en que podemos clasificar las obras literarias atendiendo a su contenido.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-229-OP-B', 'COLMIL-LEN-229', 'B', 'Abreviatura formada por las letras iniciales de una frase o de una expresión que son normalmente nombres de instituciones, empresas, etc.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-229-OP-C', 'COLMIL-LEN-229', 'C', 'Es el significado o definición comprensiva de un término no directo pero asociado.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-229-OP-D', 'COLMIL-LEN-229', 'D', 'El estudio del significado de las palabras.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-230
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-230', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la denotación?', 'Media', 846)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-230', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Significado claro y directo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-230-OP-A', 'COLMIL-LEN-230', 'A', 'Indica la procedencia geográfica.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-230-OP-B', 'COLMIL-LEN-230', 'B', 'Del, al', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-230-OP-C', 'COLMIL-LEN-230', 'C', 'Gramática sincrónica.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-230-OP-D', 'COLMIL-LEN-230', 'D', 'Significado claro y directo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-231
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-231', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', 'Las palabras: terco y manso ¿Son sinónimas o antónimas?', 'Media', 847)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-231', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Antónimas".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-231-OP-A', 'COLMIL-LEN-231', 'A', 'Indica la procedencia geográfica.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-231-OP-B', 'COLMIL-LEN-231', 'B', 'Las oraciones.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-231-OP-C', 'COLMIL-LEN-231', 'C', 'Antónimas', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-231-OP-D', 'COLMIL-LEN-231', 'D', 'a, e, o', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-232
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-232', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', 'Indique la clasificación de las palabras según el número de sílabas.', 'Media', 848)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-232', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Monosílaba, bisílaba, trisílaba y polisílaba.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-232-OP-A', 'COLMIL-LEN-232', 'A', 'Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-232-OP-B', 'COLMIL-LEN-232', 'B', 'Hiato o Adiptongo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-232-OP-C', 'COLMIL-LEN-232', 'C', 'Monosílaba, bisílaba, trisílaba y polisílaba.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-232-OP-D', 'COLMIL-LEN-232', 'D', 'La sílaba que no tiene fuerza en su pronunciación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-233
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-233', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Qué es el diptongo?', 'Media', 849)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-233', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son dos vocales juntas pronunciadas en una misma silaba.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-233-OP-A', 'COLMIL-LEN-233', 'A', 'Es una vocal o grupo de letras que se pronuncian en un golpe de voz.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-233-OP-B', 'COLMIL-LEN-233', 'B', 'Signos de interrogación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-233-OP-C', 'COLMIL-LEN-233', 'C', 'Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-233-OP-D', 'COLMIL-LEN-233', 'D', 'Son dos vocales juntas pronunciadas en una misma silaba.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-234
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-234', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Qué es un Atriptongo?', 'Media', 850)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-234', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son tres vocales juntas pronunciadas en diferentes sílabas".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-234-OP-A', 'COLMIL-LEN-234', 'A', 'Son dos vocales juntas pronunciadas en una misma silaba.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-234-OP-B', 'COLMIL-LEN-234', 'B', 'La sílaba que lleva la mayor entonación de voz.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-234-OP-C', 'COLMIL-LEN-234', 'C', 'Son tres vocales juntas pronunciadas en diferentes sílabas', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-234-OP-D', 'COLMIL-LEN-234', 'D', 'Signos de interrogación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-235
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-235', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué son las palabras homólogas?', 'Media', 851)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-235', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras con escritura diferente y mismo significado. Puerco/cerdo".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-235-OP-A', 'COLMIL-LEN-235', 'A', 'Término general que engloba a otro término más específico.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-235-OP-B', 'COLMIL-LEN-235', 'B', 'Para diferenciar el significado y dar entonación en cada palabra.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-235-OP-C', 'COLMIL-LEN-235', 'C', 'El resumen es la exposición breve oral o escrita, de lo esencial de un tema o materia.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-235-OP-D', 'COLMIL-LEN-235', 'D', 'Palabras con escritura diferente y mismo significado. Puerco/cerdo', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-236
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-236', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Qué son los pronombres posesivos?', 'Media', 852)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-236', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Indican si el objeto pertenece a una o varias personas que se llaman poseedores.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-236-OP-A', 'COLMIL-LEN-236', 'A', 'Los adjetivos calificativos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-236-OP-B', 'COLMIL-LEN-236', 'B', 'Es la sustitución de los pronombres personales “lo” y “la” (que representa al objeto directo) por “le”', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-236-OP-C', 'COLMIL-LEN-236', 'C', 'Indican si el objeto pertenece a una o varias personas que se llaman poseedores.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-236-OP-D', 'COLMIL-LEN-236', 'D', 'Indican proximidad o lejanía respecto a las personas que hablan y escuchan.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-237
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-237', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Qué son los pronombres demostrativos?', 'Media', 853)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-237', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Indican proximidad o lejanía respecto a las personas que hablan y escuchan.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-237-OP-A', 'COLMIL-LEN-237', 'A', 'Lugar, tiempo, modo, causa, cantidad, interrogativos, afirmativos, negación, duda.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-237-OP-B', 'COLMIL-LEN-237', 'B', 'Es la sustitución de los pronombres personales “lo” y “la” (que representa al objeto directo) por “le”', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-237-OP-C', 'COLMIL-LEN-237', 'C', 'Cuando la acción la realizan varias personas y ellos mismos se benefician recíprocamente.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-237-OP-D', 'COLMIL-LEN-237', 'D', 'Indican proximidad o lejanía respecto a las personas que hablan y escuchan.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-238
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-238', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Qué son los pronombres relativos?', 'Media', 854)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-238', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Se refieren a un referente anterior, o antecedente, e introducen una proposición subordinada adjetiva de la que forman parte.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-238-OP-A', 'COLMIL-LEN-238', 'A', 'Son aquellas que por medio de un nexo coordinante (conjunción) tienen una relación entre dos o más proposiciones independientes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-238-OP-B', 'COLMIL-LEN-238', 'B', 'Es el estudio de las reglas y principios de una lengua que rigen la forma de usar y organizar palabras en una oración.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-238-OP-C', 'COLMIL-LEN-238', 'C', 'Se refieren a un referente anterior, o antecedente, e introducen una proposición subordinada adjetiva de la que forman parte.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-238-OP-D', 'COLMIL-LEN-238', 'D', 'Concepto, proposición y palabras de enlace y líneas de conexión.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-239
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-239', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Qué son los pronombres indefinidos?', 'Media', 855)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-239', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Señalan a personas o cosas de forma imprecisa o vaga, pues son difíciles de limitar o precisar con exactitud.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-239-OP-A', 'COLMIL-LEN-239', 'A', 'Es un determinante que precisa al sustantivo y concuerda con este en género y número.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-239-OP-B', 'COLMIL-LEN-239', 'B', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "lo"', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-239-OP-C', 'COLMIL-LEN-239', 'C', 'Señalan a personas o cosas de forma imprecisa o vaga, pues son difíciles de limitar o precisar con exactitud.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-239-OP-D', 'COLMIL-LEN-239', 'D', 'Son: Coordinantes y subordinantes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-240
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-240', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿A qué se denominan los accidentes del verbo?', 'Media', 856)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-240', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "A las desinencias.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-240-OP-A', 'COLMIL-LEN-240', 'A', 'A las preposiciones', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-240-OP-B', 'COLMIL-LEN-240', 'B', 'Adjetivo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-240-OP-C', 'COLMIL-LEN-240', 'C', 'Oraciones compuestas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-240-OP-D', 'COLMIL-LEN-240', 'D', 'A las desinencias.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-241
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-241', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Qué es el hipérbaton?', 'Media', 857)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-241', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Figura retórica de construcción que consiste en la alteración del orden sintáctico que se considera habitual y lógico de las palabras de una oración.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-241-OP-A', 'COLMIL-LEN-241', 'A', 'Los que no tienen un sujeto que realiza la acción.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-241-OP-B', 'COLMIL-LEN-241', 'B', 'Son las que poseen dos miembros: Sujeto y Predicado', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-241-OP-C', 'COLMIL-LEN-241', 'C', 'Figura retórica de construcción que consiste en la alteración del orden sintáctico que se considera habitual y lógico de las palabras de una oración.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-241-OP-D', 'COLMIL-LEN-241', 'D', 'Aquella que tiene un solo verbo (simple, compuesto o perífrasis verbal)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-242
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-242', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es el complemento indirecto?', 'Media', 858)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-242', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Expresa el destinatario o beneficiario de la acción.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-242-OP-A', 'COLMIL-LEN-242', 'A', 'Para diferenciar el significado y dar entonación en cada palabra.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-242-OP-B', 'COLMIL-LEN-242', 'B', 'Expresa el destinatario o beneficiario de la acción.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-242-OP-C', 'COLMIL-LEN-242', 'C', 'Proceso cognitivo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-242-OP-D', 'COLMIL-LEN-242', 'D', 'El estudio del significado de las palabras.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-243
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-243', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Cuáles son las preposiciones por las que va acompañada el complemento indirecto?', 'Media', 859)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-243', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La preposición “a” y “para”, actualmente es solo la primera preposición.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-243-OP-A', 'COLMIL-LEN-243', 'A', 'Tiempo, persona, modo, aspecto, voz y número.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-243-OP-B', 'COLMIL-LEN-243', 'B', 'Aquellos que mantienen la acción en sí mismos.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-243-OP-C', 'COLMIL-LEN-243', 'C', 'Sustitución del pronombre personal "le" (que representa al objeto indirecto) por "lo"', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-243-OP-D', 'COLMIL-LEN-243', 'D', 'La preposición “a” y “para”, actualmente es solo la primera preposición.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-244
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-244', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cuál es la función que tienen en común las oraciones enunciativas, declarativas o aseverativas?', 'Media', 860)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-244', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son las que afirman o niegan.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-244-OP-A', 'COLMIL-LEN-244', 'A', 'Argumentativo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-244-OP-B', 'COLMIL-LEN-244', 'B', 'Por Ferdinand Saussure', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-244-OP-C', 'COLMIL-LEN-244', 'C', 'Son las que afirman o niegan.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-244-OP-D', 'COLMIL-LEN-244', 'D', 'Es el ruido.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-245
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-245', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cuál es la función que tienen en común las oraciones exhortativas o imperativas?', 'Media', 861)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-245', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Se utilizan para expresar: un consejo, un ruego o petición, un mandato o una orden, una prohibición o negativa.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-245-OP-A', 'COLMIL-LEN-245', 'A', 'Se utilizan para expresar: un consejo, un ruego o petición, un mandato o una orden, una prohibición o negativa.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-245-OP-B', 'COLMIL-LEN-245', 'B', 'Significante (forma física/escritura) y el significado (definición o imagen)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-245-OP-C', 'COLMIL-LEN-245', 'C', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-245-OP-D', 'COLMIL-LEN-245', 'D', 'Es el medio por el cual se envía el mensaje.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-246
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-246', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué son los barbarismos?', 'Media', 862)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-246', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Consiste en pronunciar o escribir mal las palabras, o en emplear vocablos impropios como el abuso con vocablos extranjeros.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-246-OP-A', 'COLMIL-LEN-246', 'A', 'Es un dicho popular y anónimo de carácter sentencioso (enseñanza moral).', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-246-OP-B', 'COLMIL-LEN-246', 'B', 'Lengua que una persona adquiere en su entorno familiar y mediante la cual se comunica normalmente.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-246-OP-C', 'COLMIL-LEN-246', 'C', 'Consiste en pronunciar o escribir mal las palabras, o en emplear vocablos impropios como el abuso con vocablos extranjeros.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-246-OP-D', 'COLMIL-LEN-246', 'D', 'Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-247
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-247', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Qué son los solecismos?', 'Media', 863)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-247', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Error en la sintaxis o en la conjugación verbal que le quitan pureza y exactitud a un idioma.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-247-OP-A', 'COLMIL-LEN-247', 'A', 'Es el complemento que realiza la acción desde el predicado, generalmente se encuentran en oraciones en voz pasiva.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-247-OP-B', 'COLMIL-LEN-247', 'B', 'Sustantivas, adjetivas y adverbiales.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-247-OP-C', 'COLMIL-LEN-247', 'C', 'Error en la sintaxis o en la conjugación verbal que le quitan pureza y exactitud a un idioma.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-247-OP-D', 'COLMIL-LEN-247', 'D', 'Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-248
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-248', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿En qué consisten los vicios gramaticales?', 'Media', 864)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-248', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Mala ubicación de los signos de puntuación".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-248-OP-A', 'COLMIL-LEN-248', 'A', 'Mala ubicación de los signos de puntuación', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-248-OP-B', 'COLMIL-LEN-248', 'B', 'La sílaba que lleva la mayor entonación de voz.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-248-OP-C', 'COLMIL-LEN-248', 'C', 'Son tres vocales juntas pronunciadas en diferentes sílabas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-248-OP-D', 'COLMIL-LEN-248', 'D', 'Agudas, graves o llanas, esdrújulas y sobresdrújulas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-249
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-249', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué son los modismos?', 'Media', 865)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-249', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una expresión fija cuyo significado no puede deducirse de las palabras que la componen.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-249-OP-A', 'COLMIL-LEN-249', 'A', 'Es la ciencia que estudia cómo se producen y se perciben los sonidos de una lengua.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-249-OP-B', 'COLMIL-LEN-249', 'B', 'Consiste en un texto expositivo-argumentativo, normalmente no firmado, que explica, valora y juzga un hecho noticioso de especial importancia.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-249-OP-C', 'COLMIL-LEN-249', 'C', 'Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-249-OP-D', 'COLMIL-LEN-249', 'D', 'Es una expresión fija cuyo significado no puede deducirse de las palabras que la componen.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-250
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-250', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué son los artículos definidos?', 'Media', 866)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-250', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son aquellos que hablan de algo que conocemos y podemos identificar.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-250-OP-A', 'COLMIL-LEN-250', 'A', 'Son aquellos que hablan de algo que conocemos y podemos identificar.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-250-OP-B', 'COLMIL-LEN-250', 'B', 'Género literario constituido por las obras que se caracterizan por expresar sentimientos y emociones profundas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-250-OP-C', 'COLMIL-LEN-250', 'C', 'Lingüística y antiguamente era la gramática.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-250-OP-D', 'COLMIL-LEN-250', 'D', 'Es un sistema de signos ordenados en un lenguaje que producen información y significación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-251
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-251', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cuál es la función de los artículos indefinidos?', 'Media', 867)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-251', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son aquellos que hablan de algo que no conocemos o que no podemos identificar.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-251-OP-A', 'COLMIL-LEN-251', 'A', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-251-OP-B', 'COLMIL-LEN-251', 'B', 'La crítica periodística cumple tres funciones simultáneas: informa, orienta y educa a los lectores.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-251-OP-C', 'COLMIL-LEN-251', 'C', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-251-OP-D', 'COLMIL-LEN-251', 'D', 'Es la comunicación Humana a través del lenguaje.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-252
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-252', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Qué signos de puntuación se usan para encerrar ciertas aclaraciones o incisos que se separan del resto del discurso?', 'Media', 868)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-252', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Los paréntesis".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-252-OP-A', 'COLMIL-LEN-252', 'A', 'Los corchetes', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-252-OP-B', 'COLMIL-LEN-252', 'B', 'Los paréntesis', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-252-OP-C', 'COLMIL-LEN-252', 'C', 'Signos de interrogación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-252-OP-D', 'COLMIL-LEN-252', 'D', 'Los dos puntos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-253
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-253', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué son las palabras primitivas?', 'Media', 869)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-253', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Son palabras que no deriva de ninguna otra palabra.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-253-OP-A', 'COLMIL-LEN-253', 'A', 'Proceso cognitivo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-253-OP-B', 'COLMIL-LEN-253', 'B', 'Son herramientas gráficas para organizar y representar el conocimiento.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-253-OP-C', 'COLMIL-LEN-253', 'C', 'Indicio, icono y símbolo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-253-OP-D', 'COLMIL-LEN-253', 'D', 'Son palabras que no deriva de ninguna otra palabra.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-254
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-254', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cómo se dividen las palabras por su origen?', 'Media', 870)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-254', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Primitivas y derivadas".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-254-OP-A', 'COLMIL-LEN-254', 'A', 'Son: informativo, opinión, interpretativo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-254-OP-B', 'COLMIL-LEN-254', 'B', 'La jerga', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-254-OP-C', 'COLMIL-LEN-254', 'C', 'Primitivas y derivadas', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-254-OP-D', 'COLMIL-LEN-254', 'D', 'Indicio, icono y símbolo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-255
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-255', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Qué es el complemento agente?', 'Media', 871)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-255', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el complemento que realiza la acción desde el predicado, generalmente se encuentran en oraciones en voz pasiva.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-255-OP-A', 'COLMIL-LEN-255', 'A', 'Es el complemento que realiza la acción desde el predicado, generalmente se encuentran en oraciones en voz pasiva.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-255-OP-B', 'COLMIL-LEN-255', 'B', 'Acción recae sobre el mismo sujeto que la realiza.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-255-OP-C', 'COLMIL-LEN-255', 'C', 'Es el estudio de las reglas y principios de una lengua que rigen la forma de usar y organizar palabras en una oración.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-255-OP-D', 'COLMIL-LEN-255', 'D', 'Dos tipos de predicado: Verbal y Nominal.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-256
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-256', 'colmil', 'tema_colmil_sem_ntica_y_vicios_de_dicci_n', '¿Cuál es la ciencia que se ocupa del estudio del contenido significativo de las palabras tomando en cuenta muchas veces su contexto?', 'Media', 872)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-256', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La semántica.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-256-OP-A', 'COLMIL-LEN-256', 'A', 'La semántica.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-256-OP-B', 'COLMIL-LEN-256', 'B', 'Adjetivo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-256-OP-C', 'COLMIL-LEN-256', 'C', 'Los adjetivos calificativos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-256-OP-D', 'COLMIL-LEN-256', 'D', 'Oraciones compuestas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-257
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-257', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué se considera las formas vulgares del vocabulario que dentro de la comunidad lingüística desarrollan algunos grupos por razones distintivas?', 'Media', 873)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-257', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "La jerga".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-257-OP-A', 'COLMIL-LEN-257', 'A', 'Las oraciones.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-257-OP-B', 'COLMIL-LEN-257', 'B', 'La jerga', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-257-OP-C', 'COLMIL-LEN-257', 'C', 'La fonética articulatoria', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-257-OP-D', 'COLMIL-LEN-257', 'D', 'Indicio, icono y símbolo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-258
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-258', 'colmil', 'tema_colmil_categor_as_gramaticales', 'Las palabras “argentino” ¿A qué categoría gramatical pertenece?', 'Media', 874)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-258', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Adjetivo".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-258-OP-A', 'COLMIL-LEN-258', 'A', 'Adjetivo', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-258-OP-B', 'COLMIL-LEN-258', 'B', 'A las preposiciones', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-258-OP-C', 'COLMIL-LEN-258', 'C', 'Los verbos transitivos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-258-OP-D', 'COLMIL-LEN-258', 'D', 'Oraciones compuestas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-259
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-259', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cuál es la función de las fichas bibliográficas?', 'Media', 875)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-259', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-259-OP-A', 'COLMIL-LEN-259', 'A', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-259-OP-B', 'COLMIL-LEN-259', 'B', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-259-OP-C', 'COLMIL-LEN-259', 'C', 'Se utilizan para expresar: un consejo, un ruego o petición, un mandato o una orden, una prohibición o negativa.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-259-OP-D', 'COLMIL-LEN-259', 'D', 'Consiste en contar hechos, reales o ficticios, que suceden a los personajes en espacio y tiempo determinado.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-260
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-260', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la sigla?', 'Media', 876)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-260', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Abreviatura formada por las letras iniciales de una frase o de una expresión que son normalmente nombres de instituciones, empresas, etc.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-260-OP-A', 'COLMIL-LEN-260', 'A', 'Es una propiedad del texto que consiste en que haya conexión entre los elementos que lo componen.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-260-OP-B', 'COLMIL-LEN-260', 'B', '3 tipos de puntos que son: seguido, aparte y final.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-260-OP-C', 'COLMIL-LEN-260', 'C', 'Es una palabra o frase que se toma de otro idioma.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-260-OP-D', 'COLMIL-LEN-260', 'D', 'Abreviatura formada por las letras iniciales de una frase o de una expresión que son normalmente nombres de instituciones, empresas, etc.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-261
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-261', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿A qué se refiere la reseña?', 'Media', 877)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-261', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una nota breve que examina y resume el contenido de un libro, una película, un disco, una obra científica o un evento.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-261-OP-A', 'COLMIL-LEN-261', 'A', 'Es una nota breve que examina y resume el contenido de un libro, una película, un disco, una obra científica o un evento.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-261-OP-B', 'COLMIL-LEN-261', 'B', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-261-OP-C', 'COLMIL-LEN-261', 'C', 'Palabras de significado particular que son parte de otra palabra de significado general.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-261-OP-D', 'COLMIL-LEN-261', 'D', 'Al idioma no nativo de una persona o territorio, es decir, a cualquier lengua diferente que se ha aprendido y que es distinta a la lengua materna.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-262
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-262', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es el bilingüismo?', 'Media', 878)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-262', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Uso habitual de dos lenguas indistintamente por parte de un individuo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-262-OP-A', 'COLMIL-LEN-262', 'A', 'Lingüística y antiguamente era la gramática.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-262-OP-B', 'COLMIL-LEN-262', 'B', 'Su objetivo es entregar información de actualidad.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-262-OP-C', 'COLMIL-LEN-262', 'C', 'Son los distintos grupos o categorías en que podemos clasificar las obras literarias atendiendo a su contenido.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-262-OP-D', 'COLMIL-LEN-262', 'D', 'Uso habitual de dos lenguas indistintamente por parte de un individuo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-263
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-263', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿A que se denomina Léxico?', 'Media', 879)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-263', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el conjunto de palabras que conforman una determinada lengua y, por extensión, también se denomina así a los diccionarios que los recogen.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-263-OP-A', 'COLMIL-LEN-263', 'A', 'Es un resumen escrito y ordenado de la capacitación profesional y de la experiencia laboral.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-263-OP-B', 'COLMIL-LEN-263', 'B', 'Palabras con escritura diferente y mismo significado. Puerco/cerdo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-263-OP-C', 'COLMIL-LEN-263', 'C', 'Son proposiciones que están conectadas principalmente por comas "," o puntos y coma ";" o dos puntos (:) y no presentan palabras como nexos de unión.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-263-OP-D', 'COLMIL-LEN-263', 'D', 'Es el conjunto de palabras que conforman una determinada lengua y, por extensión, también se denomina así a los diccionarios que los recogen.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-264
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-264', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cómo se denomina el sintagma?', 'Media', 880)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-264', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es una combinación de palabras que desempeña alguna función sintáctica dentro de la oración.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-264-OP-A', 'COLMIL-LEN-264', 'A', 'Separa dos párrafos distintos de contenidos diferentes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-264-OP-B', 'COLMIL-LEN-264', 'B', 'Organiza los datos de identificación de un libro o de algún documento escrito que es objeto de estudio e investigación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-264-OP-C', 'COLMIL-LEN-264', 'C', 'Estudio detallado sobre un aspecto concreto y particular de una materia.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-264-OP-D', 'COLMIL-LEN-264', 'D', 'Es una combinación de palabras que desempeña alguna función sintáctica dentro de la oración.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-265
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-265', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿Qué es la proposición?', 'Media', 881)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-265', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "O enunciado es un conjunto organizado de palabras que expresan juntas una oración de idea completa.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-265-OP-A', 'COLMIL-LEN-265', 'A', 'Concepto, proposición y palabras de enlace y líneas de conexión.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-265-OP-B', 'COLMIL-LEN-265', 'B', 'Es el complemento que realiza la acción desde el predicado, generalmente se encuentran en oraciones en voz pasiva.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-265-OP-C', 'COLMIL-LEN-265', 'C', 'O enunciado es un conjunto organizado de palabras que expresan juntas una oración de idea completa.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-265-OP-D', 'COLMIL-LEN-265', 'D', 'Son las que poseen dos miembros: Sujeto y Predicado', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-266
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-266', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es el discurso?', 'Media', 882)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-266', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Exposición oral sobre un asunto determinado, pronunciada ante un público a fin de convencerlo o conmoverlo, en especial en un acto solemne o político.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-266-OP-A', 'COLMIL-LEN-266', 'A', 'Exposición oral sobre un asunto determinado, pronunciada ante un público a fin de convencerlo o conmoverlo, en especial en un acto solemne o político.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-266-OP-B', 'COLMIL-LEN-266', 'B', 'Exposición breve y personal, escrita u oral, que similar al resumen contiene un conjunto de ideas fundamentales y relacionadas con un asunto o materia y que estaban dispersas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-266-OP-C', 'COLMIL-LEN-266', 'C', 'Es la coherencia entre palabras acorde al género y número.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-266-OP-D', 'COLMIL-LEN-266', 'D', 'Actividad que consiste en construir, descifrar e interpretar el significado de cualquier tipo de signo que nos proporciona conocimiento.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-267
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-267', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la lírica?', 'Media', 883)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-267', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Género literario constituido por las obras que se caracterizan por expresar sentimientos y emociones profundas.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-267-OP-A', 'COLMIL-LEN-267', 'A', 'Género literario constituido por las obras que se caracterizan por expresar sentimientos y emociones profundas.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-267-OP-B', 'COLMIL-LEN-267', 'B', 'Para diferenciar el significado y dar entonación en cada palabra.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-267-OP-C', 'COLMIL-LEN-267', 'C', 'Son: género masculino, femenino, heterónimo, epiceno y ambiguo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-267-OP-D', 'COLMIL-LEN-267', 'D', 'Actividad que consiste en construir, descifrar e interpretar el significado de cualquier tipo de signo que nos proporciona conocimiento.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-268
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-268', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la Prosa?', 'Media', 884)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-268', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Forma de expresión lingüística habitual, no sujeta a la medida y cadencia del verso.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-268-OP-A', 'COLMIL-LEN-268', 'A', 'Forma de expresión lingüística habitual, no sujeta a la medida y cadencia del verso.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-268-OP-B', 'COLMIL-LEN-268', 'B', 'Es aquel que representa algún episodio o conflicto de la vida de los seres humanos por medio del diálogo de los personajes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-268-OP-C', 'COLMIL-LEN-268', 'C', 'Es un conjunto de letras orales o escritas que tiene significado.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-268-OP-D', 'COLMIL-LEN-268', 'D', 'Son aquellos que hablan de algo que conocemos y podemos identificar.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-269
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-269', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿A qué se denomina el verso?', 'Media', 885)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-269', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Un verso es un conjunto de palabras que están sujetas a un ritmo y que están determinadas por una cierta cantidad de sílabas.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-269-OP-A', 'COLMIL-LEN-269', 'A', 'Para una correcta expresión y comprensión de los mensajes escritos.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-269-OP-B', 'COLMIL-LEN-269', 'B', 'Se emplea para distinguir significados en pares de palabras, frecuentemente monosílabas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-269-OP-C', 'COLMIL-LEN-269', 'C', 'Un verso es un conjunto de palabras que están sujetas a un ritmo y que están determinadas por una cierta cantidad de sílabas.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-269-OP-D', 'COLMIL-LEN-269', 'D', 'Se clasifican en: agudas, graves o llanas, esdrújulas y sobreesdrújulas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-270
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-270', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿A qué se llama sintaxis?', 'Media', 886)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-270', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Disciplina lingüística que estudia el orden y la relación de las palabras o sintagmas en la oración, así como las funciones que cumplen".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-270-OP-A', 'COLMIL-LEN-270', 'A', 'Es la combinación de dos o más palabras que funcionan como una unidad, y cuyo significado no se puede deducir de las palabras que la componen.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-270-OP-B', 'COLMIL-LEN-270', 'B', 'Es quien realiza la acción o de lo que se habla en la oración.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-270-OP-C', 'COLMIL-LEN-270', 'C', 'Son aquellos que hablan de algo que no conocemos o que no podemos identificar.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-270-OP-D', 'COLMIL-LEN-270', 'D', 'Disciplina lingüística que estudia el orden y la relación de las palabras o sintagmas en la oración, así como las funciones que cumplen', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-271
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-271', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es retórica?', 'Media', 887)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-271', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Conjunto de reglas o principios que se refieren al arte de hablar o escribir de forma elegante y con corrección con el fin de deleitar, conmover o persuadir.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-271-OP-A', 'COLMIL-LEN-271', 'A', 'El estudio de las reglas y principios que gobiernan el uso de las lenguas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-271-OP-B', 'COLMIL-LEN-271', 'B', 'Es un conjunto de letras orales o escritas que tiene significado.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-271-OP-C', 'COLMIL-LEN-271', 'C', 'Sistema de señales o signos lingüísticos (la palabra) y no lingüísticos (indicio, icono, símbolos) que se usan para transmitir un mensaje. Lo que se puede percibir por los sentidos y nos produce una idea en la mente.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-271-OP-D', 'COLMIL-LEN-271', 'D', 'Conjunto de reglas o principios que se refieren al arte de hablar o escribir de forma elegante y con corrección con el fin de deleitar, conmover o persuadir.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-272
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-272', 'colmil', 'tema_colmil_sintaxis_y_estructura_oracional', '¿A qué se denomina las oraciones impersonales?', 'Media', 888)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-272', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-272-OP-A', 'COLMIL-LEN-272', 'A', 'Dos tipos de predicado: Verbal y Nominal.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-272-OP-B', 'COLMIL-LEN-272', 'B', 'Oración principal, oraciones secundarias, coherencia y cohesión.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-272-OP-C', 'COLMIL-LEN-272', 'C', 'Es aquella que no tiene sujeto explícito ni puede estar sobrentendido, es decir, ningún elemento presente en la oración', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-272-OP-D', 'COLMIL-LEN-272', 'D', 'O enunciado es un conjunto organizado de palabras que expresan juntas una oración de idea completa.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-273
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-273', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿A qué clase de pronombres pertenecen: me, te, se, nos, os?', 'Media', 889)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-273', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Pronombres reflexivos".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-273-OP-A', 'COLMIL-LEN-273', 'A', 'Los Pronombre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-273-OP-B', 'COLMIL-LEN-273', 'B', 'Pronombres reflexivos', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-273-OP-C', 'COLMIL-LEN-273', 'C', 'Los verbos transitivos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-273-OP-D', 'COLMIL-LEN-273', 'D', 'Tiempo, persona, modo, aspecto, voz y número.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-274
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-274', 'colmil', 'tema_colmil_categor_as_gramaticales', '¿Cómo se llaman a las construcciones gramaticales con dos o más verbos?', 'Media', 890)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-274', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Oraciones compuestas".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-274-OP-A', 'COLMIL-LEN-274', 'A', 'Preposición', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-274-OP-B', 'COLMIL-LEN-274', 'B', 'Aquellos que tiene un objeto directo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-274-OP-C', 'COLMIL-LEN-274', 'C', 'Adjetivo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-274-OP-D', 'COLMIL-LEN-274', 'D', 'Oraciones compuestas', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-275
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-275', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', 'Si una palabra lleva el acento en la última sílaba y termina en vocal o consonante -n o -s, ¿a qué tipo de clasificación pertenece?', 'Media', 891)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-275', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Palabras agudas (u oxítonas).".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-275-OP-A', 'COLMIL-LEN-275', 'A', 'El asterisco', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-275-OP-B', 'COLMIL-LEN-275', 'B', 'Palabras agudas (u oxítonas).', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-275-OP-C', 'COLMIL-LEN-275', 'C', 'La ortografía', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-275-OP-D', 'COLMIL-LEN-275', 'D', 'Graves', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-276
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-276', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Qué tipos de palabras se acentúan sin excepción?', 'Media', 892)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-276', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Esdrújulas y sobreesdrújulas".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-276-OP-A', 'COLMIL-LEN-276', 'A', 'Los dos puntos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-276-OP-B', 'COLMIL-LEN-276', 'B', 'Acento distinto', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-276-OP-C', 'COLMIL-LEN-276', 'C', 'Acento Tónico, Intensidad o Arsis.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-276-OP-D', 'COLMIL-LEN-276', 'D', 'Esdrújulas y sobreesdrújulas', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-277
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-277', 'colmil', 'tema_colmil_fon_tica__acentuaci_n_y_ortograf_a', '¿Qué es la rima?', 'Media', 893)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-277', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Semejanza o igualdad de sonidos entre dos o más palabras a partir de la última sílaba acentuada; en especial, aquella que se produce entre las palabras finales de los versos de un poema.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-277-OP-A', 'COLMIL-LEN-277', 'A', 'Es la mayor fuerza de intensidad al pronunciar una sílaba y es aquel que no lleva ninguna marca de escritura.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-277-OP-B', 'COLMIL-LEN-277', 'B', 'Son: barra oblicua (/), barra doble (//),barra inversa (\), barra vertical (|), doble barra vertical (||).', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-277-OP-C', 'COLMIL-LEN-277', 'C', 'Para una correcta expresión y comprensión de los mensajes escritos.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-277-OP-D', 'COLMIL-LEN-277', 'D', 'Semejanza o igualdad de sonidos entre dos o más palabras a partir de la última sílaba acentuada; en especial, aquella que se produce entre las palabras finales de los versos de un poema.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-278
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-278', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué son los refranes?', 'Media', 894)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-278', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es un dicho popular y anónimo de carácter sentencioso (enseñanza moral).".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-278-OP-A', 'COLMIL-LEN-278', 'A', 'Lengua que una persona adquiere en su entorno familiar y mediante la cual se comunica normalmente.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-278-OP-B', 'COLMIL-LEN-278', 'B', 'Término general que engloba a otro término más específico.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-278-OP-C', 'COLMIL-LEN-278', 'C', 'Es un dicho popular y anónimo de carácter sentencioso (enseñanza moral).', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-278-OP-D', 'COLMIL-LEN-278', 'D', 'Por dos o más proposiciones.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-279
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-279', 'colmil', 'tema_colmil_comunicaci_n_y_teor_a_del_lenguaje', '¿Cuál es la función principal de un texto informativo?', 'Media', 895)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-279', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es la presentación de un buen contenido informativo con ideas ordenadas, claras y lo más explicativo posible que permita al lector la comprensión del texto".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-279-OP-A', 'COLMIL-LEN-279', 'A', 'Son oraciones subordinadas que oponen una dificultad pero sin impedir el cumplimiento de la proposición principal.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-279-OP-B', 'COLMIL-LEN-279', 'B', 'Convencer o persuadir al receptor para que actúe de una manera determinada.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-279-OP-C', 'COLMIL-LEN-279', 'C', 'Es la presentación de un buen contenido informativo con ideas ordenadas, claras y lo más explicativo posible que permita al lector la comprensión del texto', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-279-OP-D', 'COLMIL-LEN-279', 'D', 'Separa dos párrafos distintos de contenidos diferentes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-280
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-280', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la redacción?', 'Media', 896)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-280', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-280-OP-A', 'COLMIL-LEN-280', 'A', 'Son afijos derivativos que modifican el significado de una palabra, dando la idea de algo pequeño.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-280-OP-B', 'COLMIL-LEN-280', 'B', 'Es el resultado que se obtiene después del proceso de redactar el cual consiste en escribir, armar y/o construir un texto con intención de comunicar a un público en específico.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-280-OP-C', 'COLMIL-LEN-280', 'C', 'Es un género literario que se caracteriza por permitir desarrollar un tema determinado de una manera libre y personal.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-280-OP-D', 'COLMIL-LEN-280', 'D', 'El editorial, el artículo de opinión, y sus modalidades el comentario o la columna, la crítica y las cartas al director.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-281
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-281', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Qué es la síntesis?', 'Media', 897)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-281', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Exposición breve y personal, escrita u oral, que similar al resumen contiene un conjunto de ideas fundamentales y relacionadas con un asunto o materia y que estaban dispersas.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-281-OP-A', 'COLMIL-LEN-281', 'A', 'Consiste en poner una raya debajo de las palabras que consideramos más importantes de un tema.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-281-OP-B', 'COLMIL-LEN-281', 'B', 'Exposición breve y personal, escrita u oral, que similar al resumen contiene un conjunto de ideas fundamentales y relacionadas con un asunto o materia y que estaban dispersas.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-281-OP-C', 'COLMIL-LEN-281', 'C', 'Son aquellos que hablan de algo que conocemos y podemos identificar.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-281-OP-D', 'COLMIL-LEN-281', 'D', 'Conjunto de reglas o principios que se refieren al arte de hablar o escribir de forma elegante y con corrección con el fin de deleitar, conmover o persuadir.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-282
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-282', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿A qué se denomina un acrónimo?', 'Media', 898)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-282', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Un acrónimo es una sigla que se pronuncia como una palabra y que, debido al uso frecuente, acaba por convertirse en un vocablo más de la lengua.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-282-OP-A', 'COLMIL-LEN-282', 'A', 'Término general que engloba a otro término más específico.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-282-OP-B', 'COLMIL-LEN-282', 'B', 'Es aquel que representa algún episodio o conflicto de la vida de los seres humanos por medio del diálogo de los personajes.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-282-OP-C', 'COLMIL-LEN-282', 'C', 'Es un sistema de signos ordenados en un lenguaje que producen información y significación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-282-OP-D', 'COLMIL-LEN-282', 'D', 'Un acrónimo es una sigla que se pronuncia como una palabra y que, debido al uso frecuente, acaba por convertirse en un vocablo más de la lengua.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-283
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-283', 'colmil', 'tema_colmil_lengua_y_gram_tica_general', '¿Cómo se llama a la actividad que consiste en interpretar y descifrar una serie de signos escritos?', 'Media', 899)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-283', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Lectura".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-283-OP-A', 'COLMIL-LEN-283', 'A', 'Gramática sincrónica.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-283-OP-B', 'COLMIL-LEN-283', 'B', 'Nueve', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-283-OP-C', 'COLMIL-LEN-283', 'C', 'Significado claro y directo.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-283-OP-D', 'COLMIL-LEN-283', 'D', 'Lectura', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;





-- Pregunta COLMIL-LEN-284
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-LEN-284', 'colmil', 'tema_colmil_morfolog_a_y_formaci_n_de_palabras', '¿Cómo son considerados los derivativos “semi y pos”?', 'Media', 900)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-LEN-284', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "Prefijos".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-284-OP-A', 'COLMIL-LEN-284', 'A', 'Despectivos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-284-OP-B', 'COLMIL-LEN-284', 'B', 'Prefijos', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-284-OP-C', 'COLMIL-LEN-284', 'C', 'La Morfología.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-LEN-284-OP-D', 'COLMIL-LEN-284', 'D', 'Morfema flexivo-Desinencias', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;



END $$;