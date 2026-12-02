-- ============================================================================
-- PARTE 2 de 7: Preguntas COLMIL (150 reactivos: 151 al 300)
-- ============================================================================

-- Pregunta: COLMIL-HIS-088
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-088',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Victimas de traición, ¿Qué año fueron ejecutados los hermanos Dámaso y Nicolás Katari?',
  'medio',
  151,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-088', 'A', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-088', 'B', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-088', 'C', 'Fueron ejecutadas en Chayanta el año 1781.', true, 'Respuesta oficial del Solucionario COLMIL: "Fueron ejecutadas en Chayanta el año 1781.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-088', 'D', 'Cochabamba, 14 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-088', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fueron ejecutadas en Chayanta el año 1781.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-089
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-089',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'En todo el continente se producían levantamientos. Los de Túpac Amaru, Tomas Katari y Túpac Katari tuvieron cierto nivel de coordinación por lo que no fueron levantamientos aislados. ¿Dónde se desarrolló el levantamiento de Túpac Amaru?',
  'medio',
  152,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-089', 'A', 'En la localidad de Tinta Cuzco-Perú.', true, 'Respuesta oficial del Solucionario COLMIL: "En la localidad de Tinta Cuzco-Perú.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-089', 'B', 'República de Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-089', 'C', 'Daniel Salamanca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-089', 'D', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-089', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la localidad de Tinta Cuzco-Perú.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-090
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-090',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuáles fueron los objetivos del levantamiento de Túpac Amaru?',
  'medio',
  153,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-090', 'A', 'Proclamarse rey y acabar con los españoles.', true, 'Respuesta oficial del Solucionario COLMIL: "Proclamarse rey y acabar con los españoles.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-090', 'B', 'República de Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-090', 'C', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-090', 'D', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-090', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Proclamarse rey y acabar con los españoles.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-091
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-091',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Dónde y cuándo fue ejecutado Túpac Amaru?',
  'medio',
  154,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-091', 'A', 'Fue ejecutado en tinta Cusco-Perú.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue ejecutado en tinta Cusco-Perú.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-091', 'B', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-091', 'C', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-091', 'D', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-091', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue ejecutado en tinta Cusco-Perú.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-092
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-092',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Julián Apaza Nina, líder aymara, dirigió un levantamiento contra la opresión española y sitio dos veces a la ciudad de La Paz. ¿Qué nombre asume Apaza al inicio de su levantamiento?',
  'medio',
  155,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-092', 'A', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-092', 'B', 'Túpac Katari.', true, 'Respuesta oficial del Solucionario COLMIL: "Túpac Katari.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-092', 'C', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-092', 'D', 'Batalla de Ingavi', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-092', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Túpac Katari.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-093
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-093',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Por qué Julián Apaza Nina asume el nombre de Túpac Katari?',
  'medio',
  156,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-093', 'A', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-093', 'B', 'Constitución Política del Estado de 2009', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-093', 'C', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-093', 'D', 'Tomaban nombres de sus antepasados.', true, 'Respuesta oficial del Solucionario COLMIL: "Tomaban nombres de sus antepasados.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-093', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tomaban nombres de sus antepasados.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-094
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-094',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿En qué año Túpac Katari sitio por primera vez la ciudad de La Paz?',
  'medio',
  157,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-094', 'A', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-094', 'B', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-094', 'C', 'Constitución Vitalicia de 1826', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-094', 'D', 'El 15 de marzo de 1781.', true, 'Respuesta oficial del Solucionario COLMIL: "El 15 de marzo de 1781.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-094', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 15 de marzo de 1781.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-095
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-095',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuándo realizo Katari el segundo sitio a La Paz?',
  'medio',
  158,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-095', 'A', 'El 22 de abril de 1781.', true, 'Respuesta oficial del Solucionario COLMIL: "El 22 de abril de 1781.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-095', 'B', 'Potosí, 10 de noviembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-095', 'C', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-095', 'D', 'Batalla del Alto de la Alianza', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-095', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 22 de abril de 1781.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-096
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-096',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué sucedió en el Santuario de Peñas, tras los enfrentamientos de Katari con las fortalecidas fuerzas españolas?',
  'medio',
  159,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-096', 'A', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-096', 'B', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-096', 'C', 'Batalla de Ingavi', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-096', 'D', 'Túpac Katari fue apresado y e jecutado.', true, 'Respuesta oficial del Solucionario COLMIL: "Túpac Katari fue apresado y e jecutado.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-096', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Túpac Katari fue apresado y e jecutado.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-097
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-097',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién fue Barto li na Sisa?',
  'medio',
  160,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-097', 'A', 'Fue la esposa de Túpac Katari llamado también Julián Apasa Nina.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue la esposa de Túpac Katari llamado también Julián Apasa Nina.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-097', 'B', 'Batalla de Junín', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-097', 'C', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-097', 'D', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-097', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue la esposa de Túpac Katari llamado también Julián Apasa Nina.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-098
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-098',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Los Trumpa guardianes desarrollaron continuos levantamientos. ¿En qué lugares del Oriente Boliviano se ejecutaron las sublevaciones de 1780 - 1781?',
  'medio',
  161,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-098', 'A', 'En Los Sauce s - Monteagudo.', true, 'Respuesta oficial del Solucionario COLMIL: "En Los Sauce s - Monteagudo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-098', 'B', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-098', 'C', 'Tratado de 1866', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-098', 'D', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-098', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En Los Sauce s - Monteagudo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-099
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-099',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quiénes dirigieron el levantamiento indígena en el Oriente boliviano de 1787 que continuaría en 1795?',
  'medio',
  162,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-099', 'A', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-099', 'B', 'El levantamiento indígena dirigió Apia Guaki Tumpa.', true, 'Respuesta oficial del Solucionario COLMIL: "El levantamiento indígena dirigió Apia Guaki Tumpa.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-099', 'C', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-099', 'D', 'Constitución Política del Estado de 2009', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-099', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El levantamiento indígena dirigió Apia Guaki Tumpa.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-100
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-100',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quiénes dirigieron el levantamiento indígena guaraní de 1799?',
  'medio',
  163,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-100', 'A', 'La Paz, 16 de julio de 1809', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-100', 'B', 'El le vantamiento indígena guaraní dirigió Apia Guaki Tumpa.', true, 'Respuesta oficial del Solucionario COLMIL: "El le vantamiento indígena guaraní dirigió Apia Guaki Tumpa.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-100', 'C', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-100', 'D', 'Cochabamba, 14 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-100', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El le vantamiento indígena guaraní dirigió Apia Guaki Tumpa.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-101
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-101',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Mientras en Bolivia se gestaban movimientos libertarios, ¿cuál fue el primer país en América en abolir la esclavitud?',
  'medio',
  164,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-101', 'A', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-101', 'B', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-101', 'C', 'El primer país en abolir la esclavitud fue México en el año 1810 fue Miguel Hid algo.', true, 'Respuesta oficial del Solucionario COLMIL: "El primer país en abolir la esclavitud fue México en el año 1810 fue Miguel Hid algo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-101', 'D', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-101', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El primer país en abolir la esclavitud fue México en el año 1810 fue Miguel Hid algo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-102
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-102',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuáles fueron los movimientos libertarios que dieron inicio a la Guerra de la Independencia?',
  'medio',
  165,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-102', 'A', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-102', 'B', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-102', 'C', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-102', 'D', 'En mayo de 1809 en Chuquisaca', true, 'Respuesta oficial del Solucionario COLMIL: "En mayo de 1809 en Chuquisaca".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-102', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En mayo de 1809 en Chuquisaca".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-103
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-103',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué hecho dio inicio al levantami ento del 25 de mayo de 1809?',
  'medio',
  166,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-103', 'A', 'Hernando Siles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-103', 'B', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-103', 'C', 'José Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-103', 'D', 'El cansancio contra los abusos españoles.', true, 'Respuesta oficial del Solucionario COLMIL: "El cansancio contra los abusos españoles.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-103', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El cansancio contra los abusos españoles.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-104
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-104',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quiénes dirigieron el grito libertario del 25 de mayo de 1809?',
  'medio',
  167,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-104', 'A', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-104', 'B', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-104', 'C', 'Dirigió Jaime Zudañez', true, 'Respuesta oficial del Solucionario COLMIL: "Dirigió Jaime Zudañez".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-104', 'D', 'La Paz, 16 de julio de 1809', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-104', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Dirigió Jaime Zudañez".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-105
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-105',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'En la rebelión del 25 de mayo, en Sucre, además de los criollos, también hubo participación indígena. ¿Quién fue el principal indígena que participó en este grito libertario?',
  'medio',
  168,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-105', 'A', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-105', 'B', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-105', 'C', 'El principal indígena que participó fue el Cacique Colque.', true, 'Respuesta oficial del Solucionario COLMIL: "El principal indígena que participó fue el Cacique Colque.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-105', 'D', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-105', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El principal indígena que participó fue el Cacique Colque.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-106
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-106',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  'Durante el levantamiento del 16 de julio de 1809, los revolucionarios de La Paz conformaron una junta, de la cual sería presidente Pedro Domingo Murillo. ¿Cómo se denominó esta junta?',
  'medio',
  169,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-106', 'A', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-106', 'B', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-106', 'C', 'Fue denominada Junta Tuitiva.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue denominada Junta Tuitiva.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-106', 'D', 'Cochabamba, 14 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-106', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue denominada Junta Tuitiva.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-107
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-107',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Durante el grito libertario del 25 de mayo de 1809 los conspiradores tocan la campana de una de las catedrales para sublevar a la población, que hoy se denomina la Campana de la Libertad, ¿Dónde se encuentra esta campaña?',
  'medio',
  170,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-107', 'A', 'En la casa de la Libertad.', true, 'Respuesta oficial del Solucionario COLMIL: "En la casa de la Libertad.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-107', 'B', 'Tratado de 1866', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-107', 'C', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-107', 'D', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-107', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la casa de la Libertad.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-108
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-108',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién sofoca el levantamiento del 16 de julio y que pasa con la Junta Tuitiva?',
  'medio',
  171,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-108', 'A', 'Constitución Política del Estado de 2009', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-108', 'B', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-108', 'C', 'José Manuel de Goyeneche en fecha 30 de septiembre de 1889 se disuelve la Junta Tuitiva.', true, 'Respuesta oficial del Solucionario COLMIL: "José Manuel de Goyeneche en fecha 30 de septiembre de 1889 se disuelve la Junta Tuitiva.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-108', 'D', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-108', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "José Manuel de Goyeneche en fecha 30 de septiembre de 1889 se disuelve la Junta Tuitiva.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-109
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-109',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Con el movimiento libertario derrotado, José Manuel de Goyeneche entra en La Paz, el 25 de octubre de 1809, y condena a los sublevados. ¿Cuál es la sentencia que se dicta contra Pedro Domingo Murillo?',
  'medio',
  172,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-109', 'A', 'Murió en la Horca.', true, 'Respuesta oficial del Solucionario COLMIL: "Murió en la Horca.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-109', 'B', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-109', 'C', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-109', 'D', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-109', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Murió en la Horca.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-110
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-110',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Uno de los miembros de la Junta Tuitiva, sería el responsable del encarcelamiento y muerte de Murillo. ¿Cómo se llamaba este personaje?',
  'medio',
  173,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-110', 'A', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-110', 'B', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-110', 'C', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-110', 'D', 'Saturnino Castro.', true, 'Respuesta oficial del Solucionario COLMIL: "Saturnino Castro.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-110', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Saturnino Castro.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-111
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-111',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'En 1810, luego de un periodo de calma después de los acontecimientos de mayo y julio de 1809, se produce otro levantamiento, esta vez en Trinidad, que sería disuelto con una gran matanza. ¿Quiénes dirigieron este levantamiento?',
  'medio',
  174,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-111', 'A', 'Constitución Vitalicia de 1826', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-111', 'B', 'Dirigió Pedro Ignacio Muiba.', true, 'Respuesta oficial del Solucionario COLMIL: "Dirigió Pedro Ignacio Muiba.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-111', 'C', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-111', 'D', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-111', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Dirigió Pedro Ignacio Muiba.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-112
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-112',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'El levantamiento de 1810 en Trinidad fue reprimido por el Gobernador Pedro Pablo de Urquizo, quien antes haría una alianza con un importante cacique de la tribu Canichana. ¿Cuál era el nombre del cacique?',
  'medio',
  175,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-112', 'A', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-112', 'B', 'La Paz, 16 de julio de 1809', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-112', 'C', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-112', 'D', 'El nombre del cacique fue Juan Maraza.', true, 'Respuesta oficial del Solucionario COLMIL: "El nombre del cacique fue Juan Maraza.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-112', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El nombre del cacique fue Juan Maraza.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-113
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-113',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'En Santa Cruz también se da un levantamiento contra la corona española, dirigido por los cruceños Suarez y Seoane, junto a los chuquisaqueños Lemoine y Moldes. ¿Qué fecha se da este levantamiento en la ciudad de Santa Cruz?',
  'medio',
  176,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-113', 'A', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-113', 'B', 'El 24 de septiembre de 1812.', true, 'Respuesta oficial del Solucionario COLMIL: "El 24 de septiembre de 1812.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-113', 'C', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-113', 'D', 'José Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-113', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 24 de septiembre de 1812.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-114
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-114',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Siguiendo la ola de levantamientos luego de 1809, la ciudad de Oruro se subleva el 6 de octubre de 1810. ¿Quiénes dirigieron este levantamiento?',
  'medio',
  177,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-114', 'A', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-114', 'B', 'Tomas Barron, Francisco del Ribro y Esteban Arze.', true, 'Respuesta oficial del Solucionario COLMIL: "Tomas Barron, Francisco del Ribro y Esteban Arze.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-114', 'C', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-114', 'D', 'José Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-114', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tomas Barron, Francisco del Ribro y Esteban Arze.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-115
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-115',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién es Esteban Arze?',
  'medio',
  178,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-115', 'A', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-115', 'B', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-115', 'C', 'Hernando Siles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-115', 'D', 'Esteban Arze era un patriota que encabezo el grito libertario en Cochabamba el 14 de Septiembre de 1810.', true, 'Respuesta oficial del Solucionario COLMIL: "Esteban Arze era un patriota que encabezo el grito libertario en Cochabamba el 14 de Septiembre de 1810.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-115', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Esteban Arze era un patriota que encabezo el grito libertario en Cochabamba el 14 de Septiembre de 1810.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-116
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-116',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'El levantamiento de Oruro recibe la ayuda de Esteban Arze, quien hacía tiempo venia luchando desde Cochabamba contra la corona española. A su llegada a la ciudad altiplánica enfrenta a los realistas derrotándolos el 14 de noviembre de 1810. ¿Dónde se desarrolla esta batalla?',
  'medio',
  179,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-116', 'A', 'República de Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-116', 'B', 'José Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-116', 'C', 'Se desarrolló en Aroma el 14 de noviembre de 1810.', true, 'Respuesta oficial del Solucionario COLMIL: "Se desarrolló en Aroma el 14 de noviembre de 1810.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-116', 'D', 'Cochabamba, 14 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-116', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se desarrolló en Aroma el 14 de noviembre de 1810.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-117
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-117',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Potosí se levanta contra el dominio español. A la cabeza de este movimiento están patriotas como Salvador Mattos, Alejo y Mariano Nogales, los hermanos Militares, Manuel Molina, Mariano Zubieta, Melchor Daza, Diego Barrenechea y Pedro Costas. ¿En qué fecha se da esta revolución?',
  'medio',
  180,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-117', 'A', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-117', 'B', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-117', 'C', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-117', 'D', 'El 10 de noviembre de 1810. ¿Quién era este personaje? R. Fue Francisco de Paula Sanz.', true, 'Respuesta oficial del Solucionario COLMIL: "El 10 de noviembre de 1810. ¿Quién era este personaje? R. Fue Francisco de Paula Sanz.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-117', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 10 de noviembre de 1810. ¿Quién era este personaje? R. Fue Francisco de Paula Sanz.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-118
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-118',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué año y donde sucede el ultimo levantamiento contra el dominio español dirigido por Esteban Arze?',
  'medio',
  181,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-118', 'A', 'Hernando Siles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-118', 'B', 'Ocurrió en Oruro.', true, 'Respuesta oficial del Solucionario COLMIL: "Ocurrió en Oruro.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-118', 'C', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-118', 'D', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-118', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Ocurrió en Oruro.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-119
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-119',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuándo y en qué circunstancias ocurrió la Batalla de la Coronilla en Cochabamba?',
  'medio',
  182,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-119', 'A', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-119', 'B', 'Batalla del Alto de la Alianza', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-119', 'C', 'Tratado de 1866', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-119', 'D', 'Las mujeres Cochabambinas se levantaron contra el ejército español el 27 de mayo de 1812.', true, 'Respuesta oficial del Solucionario COLMIL: "Las mujeres Cochabambinas se levantaron contra el ejército español el 27 de mayo de 1812.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-119', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Las mujeres Cochabambinas se levantaron contra el ejército español el 27 de mayo de 1812.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-120
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-120',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cómo se denominaron las zonas en las que los revolucionarios tenían cierto control y cuántas había en el Alto Perú?',
  'medio',
  183,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-120', 'A', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-120', 'B', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-120', 'C', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-120', 'D', 'Se denominaron Zona s Guerrilleras o republiquetas.', true, 'Respuesta oficial del Solucionario COLMIL: "Se denominaron Zona s Guerrilleras o republiquetas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-120', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se denominaron Zona s Guerrilleras o republiquetas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-121
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-121',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuáles eran los nombres de esas Republ iquetas?',
  'medio',
  184,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-121', 'A', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-121', 'B', 'Batalla de Junín', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-121', 'C', 'Tratado de 1866', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-121', 'D', 'Republiqueta de Chuquisaca – Larecaja Santa Cruz - Valle Grande. Tarija - Ay opaya cinti, porco y Chayanta.', true, 'Respuesta oficial del Solucionario COLMIL: "Republiqueta de Chuquisaca – Larecaja Santa Cruz - Valle Grande. Tarija - Ay opaya cinti, porco y Chayanta.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-121', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Republiqueta de Chuquisaca – Larecaja Santa Cruz - Valle Grande. Tarija - Ay opaya cinti, porco y Chayanta.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-122
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-122',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién fue Juana Azurduy de Padilla?',
  'medio',
  185,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-122', 'A', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-122', 'B', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-122', 'C', 'Fue una guerrillera que en los campos de batalla se conoció con Manuel Ascencio Padilla, tuvieron 4 hijos.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue una guerrillera que en los campos de batalla se conoció con Manuel Ascencio Padilla, tuvieron 4 hijos.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-122', 'D', 'Batalla del Alto de la Alianza', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-122', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue una guerrillera que en los campos de batalla se conoció con Manuel Ascencio Padilla, tuvieron 4 hijos.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-123
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-123',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'La Republiqueta de Larecaja, se encontraba comandada por el sacerdote católico Ildefonso Escolástico de las Muñecas. ¿Quién comando la Republiqueta de Santa Cruz?',
  'medio',
  186,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-123', 'A', 'Comando Ignacio Warnes.', true, 'Respuesta oficial del Solucionario COLMIL: "Comando Ignacio Warnes.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-123', 'B', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-123', 'C', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-123', 'D', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-123', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Comando Ignacio Warnes.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-124
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-124',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién comando la Republiqueta de Vallegrande?',
  'medio',
  187,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-124', 'A', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-124', 'B', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-124', 'C', 'Coma ndo Ju an Antonio Álvarez de Arenales.', true, 'Respuesta oficial del Solucionario COLMIL: "Coma ndo Ju an Antonio Álvarez de Arenales.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-124', 'D', 'Cochabamba, 14 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-124', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Coma ndo Ju an Antonio Álvarez de Arenales.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-125
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-125',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'La Republiqueta de Cinti se encontraba comandada por José Vicente Camargo. ¿Quién comando la Republiqueta de Chayanata - Porco?',
  'medio',
  188,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-125', 'A', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-125', 'B', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-125', 'C', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-125', 'D', 'Comandaron Miguel Betanzas, José Ignacio de Zarate.', true, 'Respuesta oficial del Solucionario COLMIL: "Comandaron Miguel Betanzas, José Ignacio de Zarate.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-125', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Comandaron Miguel Betanzas, José Ignacio de Zarate.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-126
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-126',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué Republiqueta comandaron Eust aquio Méndez, Francisco Pérez de Uriondo y Jose Maria Aviles?',
  'medio',
  189,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-126', 'A', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-126', 'B', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-126', 'C', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-126', 'D', 'La Republiqueta de Tarija.', true, 'Respuesta oficial del Solucionario COLMIL: "La Republiqueta de Tarija.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-126', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La Republiqueta de Tarija.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-127
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-127',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Derrotado en la batalla de El Villar en 1816, el comandante de la Republiqueta de La Laguna es capturado, y luego ejecutado. ¿Cómo fue ejecutado Manuel Ascencio Padilla, comandante de la Republiqueta de La Laguna?',
  'medio',
  190,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-127', 'A', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-127', 'B', 'Fue decapitado, su cabeza fue puesta en la Plaza de la Laguna para escarmiento.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue decapitado, su cabeza fue puesta en la Plaza de la Laguna para escarmiento.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-127', 'C', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-127', 'D', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-127', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue decapitado, su cabeza fue puesta en la Plaza de la Laguna para escarmiento.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-128
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-128',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué papel desempaño el indígena Juan Huallparimachi en la Republiqueta de La Laguna?',
  'medio',
  191,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-128', 'A', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-128', 'B', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-128', 'C', 'José Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-128', 'D', 'Fue un poeta quechua que se puso al servicio de su comandante para luchar en la republiqueta de la laguna.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue un poeta quechua que se puso al servicio de su comandante para luchar en la republiqueta de la laguna.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-128', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue un poeta quechua que se puso al servicio de su comandante para luchar en la republiqueta de la laguna.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-129
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-129',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'De lleno en la lucha por la independencia, los aguerridos y valientes indígenas de la región de Charcas se enfrentaron a los españoles en la Batalla de Jumbate. ¿Dónde y cuándo se desarrolló esta batalla?',
  'medio',
  192,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-129', 'A', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-129', 'B', 'El 12 de Marzo de 1816', true, 'Respuesta oficial del Solucionario COLMIL: "El 12 de Marzo de 1816".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-129', 'C', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-129', 'D', 'Tratado de 1866', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-129', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 12 de Marzo de 1816".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-130
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-130',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Con sencillas y rusticas armas como hondas, palos y piedras, los indígenas de Charcas derrotaron totalmente al ejercito realista, en la batalla de Jumbate. ¿Cómo denominaban a los realistas, los indígenas de Charcas?',
  'medio',
  193,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-130', 'A', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-130', 'B', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-130', 'C', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-130', 'D', 'Los denominaban los Verdes.', true, 'Respuesta oficial del Solucionario COLMIL: "Los denominaban los Verdes.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-130', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los denominaban los Verdes.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-131
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-131',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuál fue la última batalla librada en el Alto Perú contra la corona española?',
  'medio',
  194,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-131', 'A', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-131', 'B', 'La Batalla de Junín el 9 de diciembre de 1824.', true, 'Respuesta oficial del Solucionario COLMIL: "La Batalla de Junín el 9 de diciembre de 1824.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-131', 'C', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-131', 'D', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-131', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La Batalla de Junín el 9 de diciembre de 1824.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-132
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-132',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cómo se llamaba el último general español que combatió en el Alto Perú?',
  'medio',
  195,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-132', 'A', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-132', 'B', 'Constitución Vitalicia de 1826', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-132', 'C', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-132', 'D', 'General Goyeneche.', true, 'Respuesta oficial del Solucionario COLMIL: "General Goyeneche.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-132', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "General Goyeneche.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-133
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-133',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuál fue la base geográfica y administrativa sobre la cual se creó la República de Bolivia?',
  'medio',
  196,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-133', 'A', 'Una república con 5 provincias que seguía con la administración española se llamara Alto Perú.', true, 'Respuesta oficial del Solucionario COLMIL: "Una república con 5 provincias que seguía con la administración española se llamara Alto Perú.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-133', 'B', 'Potosí, 10 de noviembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-133', 'C', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-133', 'D', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-133', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Una república con 5 provincias que seguía con la administración española se llamara Alto Perú.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-134
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-134',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Ante la inminente caída de las autoridades españolas, hubo un grupo de personajes que cambiaron de bando para conservar su posición, pasando de realistas a independentistas ¿Cómo eran conocidos esos personajes?',
  'medio',
  197,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-134', 'A', 'Tratado de 1866', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-134', 'B', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-134', 'C', 'Eran conocidos como los 2 Caras.', true, 'Respuesta oficial del Solucionario COLMIL: "Eran conocidos como los 2 Caras.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-134', 'D', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-134', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Eran conocidos como los 2 Caras.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-135
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-135',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Con gran parte de los caudillos como Padilla, Warnes, Camargo y otros fuera de acción, la Asamblea Constituyente de 1825 una vez instalada, quedo bajo la dirección de antiguos realistas, pasados al bando independentista (los dos caras). ¿Cuál de ellos fue el principal conspirador para la creación de la nueva Republica a su conveniencia?',
  'medio',
  198,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-135', 'A', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-135', 'B', 'El principal conspirador fue Olañeta.', true, 'Respuesta oficial del Solucionario COLMIL: "El principal conspirador fue Olañeta.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-135', 'C', 'Daniel Salamanca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-135', 'D', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-135', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El principal conspirador fue Olañeta.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-136
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-136',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cómo se llamaba el único guerrillero de la independencia que firmó el acta de Declaración de Independencia en la Asamblea Constituyente de 1825?',
  'medio',
  199,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-136', 'A', 'Daniel Salamanca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-136', 'B', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-136', 'C', 'Potosí, 10 de noviembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-136', 'D', 'José Mariano Zerrano.', true, 'Respuesta oficial del Solucionario COLMIL: "José Mariano Zerrano.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-136', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "José Mariano Zerrano.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-137
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-137',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'La Asamblea Constituyente aprobó el 11 de agosto de 1825 una serie de premios y honores al Libertador Simón Bolívar. ¿Cuál fue el más importante de los reconocimientos que recibió el general venezolano?',
  'medio',
  200,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-137', 'A', 'Potosí, 10 de noviembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-137', 'B', 'La Paz, 16 de julio de 1809', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-137', 'C', 'Llevar su nombre “Republica de Bolívar”', true, 'Respuesta oficial del Solucionario COLMIL: "Llevar su nombre “Republica de Bolívar”".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-137', 'D', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-137', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Llevar su nombre “Republica de Bolívar”".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-138
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-138',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cómo se desarrolló el gobierno de Simón Bolívar?',
  'medio',
  201,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-138', 'A', 'Muy Sui Generis (visito La Paz, Potosí, La Plata y Cochabamba)', true, 'Respuesta oficial del Solucionario COLMIL: "Muy Sui Generis (visito La Paz, Potosí, La Plata y Cochabamba)".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-138', 'B', 'Daniel Salamanca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-138', 'C', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-138', 'D', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-138', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Muy Sui Generis (visito La Paz, Potosí, La Plata y Cochabamba)".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-139
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-139',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Cuáles fueron las principales medidas que aprobó Simón Bolívar como Presidente de la nueva República?',
  'medio',
  202,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-139', 'A', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-139', 'B', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-139', 'C', 'Ley del 13 de agosto de 1825 la 1ra. Constitución Política del Estado, Los Símbolos Patrios.', true, 'Respuesta oficial del Solucionario COLMIL: "Ley del 13 de agosto de 1825 la 1ra. Constitución Política del Estado, Los Símbolos Patrios.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-139', 'D', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-139', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Ley del 13 de agosto de 1825 la 1ra. Constitución Política del Estado, Los Símbolos Patrios.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-140
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-140',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién fue Antonio José de Sucre?',
  'medio',
  203,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-140', 'A', 'Batalla del Alto de la Alianza', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-140', 'B', 'Un venezolano, nació el año 1795, murió el año 1830, fue presidente de Bolivia de 1826 a', true, 'Respuesta oficial del Solucionario COLMIL: "Un venezolano, nació el año 1795, murió el año 1830, fue presidente de Bolivia de 1826 a".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-140', 'C', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-140', 'D', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-140', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Un venezolano, nació el año 1795, murió el año 1830, fue presidente de Bolivia de 1826 a".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-141
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-141',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '145.- El principal organizador de la nueva Republica fue el Gran Mariscal de Ayacucho. ¿Qué medida aporto durante su gobierno?',
  'medio',
  204,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-141', 'A', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-141', 'B', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-141', 'C', 'Creo el Ministerio, Departamentos y Puso en vigencia la Constitución Política del Estado Vitalicia.', true, 'Respuesta oficial del Solucionario COLMIL: "Creo el Ministerio, Departamentos y Puso en vigencia la Constitución Política del Estado Vitalicia.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-141', 'D', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-141', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Creo el Ministerio, Departamentos y Puso en vigencia la Constitución Política del Estado Vitalicia.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-142
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-142',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'El 18 de abril de 1828 se produjo un motín en el cuartel de San Francisco en la ciudad de Sucre, en la que el Mariscal de Ayacucho fue herido y después del cual presento su renuncia. ¿Qué personaje importante y ex guerrillero de las Republiquetas falleció al intentar sofocar el motín?',
  'medio',
  205,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-142', 'A', 'Vicente Camargo.', true, 'Respuesta oficial del Solucionario COLMIL: "Vicente Camargo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-142', 'B', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-142', 'C', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-142', 'D', 'República de Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-142', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Vicente Camargo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-143
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-143',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién fue el principal instigador del motín del 18 de abril de 1828 que se dio en el cuartel de San Francisco?',
  'medio',
  206,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-143', 'A', 'Agustín Gamarra.', true, 'Respuesta oficial del Solucionario COLMIL: "Agustín Gamarra.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-143', 'B', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-143', 'C', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-143', 'D', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-143', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Agustín Gamarra.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-144
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-144',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Simón Rodríguez, filósofo y educador venezolano, uno de los más grandes de su tiempo, tutor y mentor de Simón Bolívar, fue designado por el Libertador para elaborar un proyecto educativo para la nueva República. ¿Cómo se llamó el plan educativo propuesto por Simón Rodríguez para Bolivia?',
  'medio',
  207,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-144', 'A', 'Daniel Salamanca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-144', 'B', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-144', 'C', 'Modelo Liberal y Libertario.', true, 'Respuesta oficial del Solucionario COLMIL: "Modelo Liberal y Libertario.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-144', 'D', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-144', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Modelo Liberal y Libertario.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-145
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-145',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Una vez formada la Confederación Perú-Boliviana por el Mariscal Andrés de Santa Cruz, el principal país que se declaró enemigo de la misma fue chile, que desconoció el tratado de paucarpata y que mediante un conflicto armado logro su disolución. ¿En qué fecha tuvo lugar la Batalla de Yungay que significo el fin de la Confederación?',
  'medio',
  208,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-145', 'A', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-145', 'B', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-145', 'C', 'El 20 de enero de 1839.', true, 'Respuesta oficial del Solucionario COLMIL: "El 20 de enero de 1839.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-145', 'D', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-145', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 20 de enero de 1839.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-146
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-146',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién fue el Mariscal Andrés de Santa Cruz?',
  'medio',
  209,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-146', 'A', 'Nació en la ciudad de La Paz de padre Español y madre indígena primero lucho en el ejército realista luego se pasó al patriotismo.', true, 'Respuesta oficial del Solucionario COLMIL: "Nació en la ciudad de La Paz de padre Español y madre indígena primero lucho en el ejército realista luego se pasó al patriotismo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-146', 'B', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-146', 'C', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-146', 'D', 'República de Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-146', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Nació en la ciudad de La Paz de padre Español y madre indígena primero lucho en el ejército realista luego se pasó al patriotismo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-147
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-147',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿En qué lugar fue derrotada la fuerza invasora?',
  'medio',
  210,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-147', 'A', 'Campos de Ingavi.', true, 'Respuesta oficial del Solucionario COLMIL: "Campos de Ingavi.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-147', 'B', 'Constitución Vitalicia de 1826', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-147', 'C', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-147', 'D', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-147', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Campos de Ingavi.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-148
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-148',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Qué políticas adopto Manuel Isidoro Belzu como presidente de la Republica?',
  'medio',
  211,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-148', 'A', 'Apoyar a los pobres repartiendo dinero, era apodado el “Tata”.', true, 'Respuesta oficial del Solucionario COLMIL: "Apoyar a los pobres repartiendo dinero, era apodado el “Tata”.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-148', 'B', 'José Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-148', 'C', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-148', 'D', 'Hernando Siles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-148', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Apoyar a los pobres repartiendo dinero, era apodado el “Tata”.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-149
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-149',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  'La caída de Mariano Melgarejo, cochabambino de nacimiento, y uno de los presidentes más nefastos que tuvo la Republica, se debió a una insurrección general en la cual también hubo participación importante de contingentes indígenas. ¿Cómo se llamaba el aymara que dirigió aquellos contingentes?',
  'medio',
  212,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-149', 'A', 'Constitución Política del Estado de 2009', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-149', 'B', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-149', 'C', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-149', 'D', 'Zarate Vilca ayudo a la caída de Melgarejo.', true, 'Respuesta oficial del Solucionario COLMIL: "Zarate Vilca ayudo a la caída de Melgarejo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-149', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Zarate Vilca ayudo a la caída de Melgarejo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-150
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-150',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Melgarejo inicio el primer gran intento por desarticular a la comunidad indígena desde que Sucre había suspendido durante su gobierno los decretos de Bolívar. ¿Cómo son conocidas estas acciones en contra de la comunidad indígena?',
  'medio',
  213,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-150', 'A', 'Constitución Vitalicia de 1826', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-150', 'B', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-150', 'C', 'Confisco sus tierras para remataras.', true, 'Respuesta oficial del Solucionario COLMIL: "Confisco sus tierras para remataras.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-150', 'D', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-150', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Confisco sus tierras para remataras.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-151
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-151',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'En 1875 se gestó el movimiento “igualitario” en la ciudad de Santa Cruz que propugnaba el federalismo con un tinte socialista. ¿Cómo se llamaba el principal dirigente de este movimiento?',
  'medio',
  214,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-151', 'A', 'Cochabamba, 14 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-151', 'B', 'La Paz, 16 de julio de 1809', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-151', 'C', 'Andrés Ibañez.', true, 'Respuesta oficial del Solucionario COLMIL: "Andrés Ibañez.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-151', 'D', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-151', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Andrés Ibañez.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-152
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-152',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Ante la guerra no declarada de Chile con la invasión de Antofagasta el 14 de febrero de 1879, la población civil en Calama se organiza para defender territorio patrio. ¿Quiénes organizaron la defensa?',
  'medio',
  215,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-152', 'A', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-152', 'B', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-152', 'C', 'Eduardo Abaroa y Nataniel Aguirre.', true, 'Respuesta oficial del Solucionario COLMIL: "Eduardo Abaroa y Nataniel Aguirre.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-152', 'D', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-152', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Eduardo Abaroa y Nataniel Aguirre.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-153
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-153',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuál fue el número de fuerzas por el lado boliviano en la heroica defensa de Calama?',
  'medio',
  216,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-153', 'A', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-153', 'B', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-153', 'C', 'No pasaron de 50 fusileros.', true, 'Respuesta oficial del Solucionario COLMIL: "No pasaron de 50 fusileros.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-153', 'D', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-153', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "No pasaron de 50 fusileros.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-154
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-154',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién fue Genoveva Ríos?',
  'medio',
  217,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-154', 'A', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-154', 'B', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-154', 'C', 'Fue una niña que corrió a la prefectura bajo la bandera boliviana y se escapó con ella para que no caiga en manos chilenas.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue una niña que corrió a la prefectura bajo la bandera boliviana y se escapó con ella para que no caiga en manos chilenas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-154', 'D', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-154', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue una niña que corrió a la prefectura bajo la bandera boliviana y se escapó con ella para que no caiga en manos chilenas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-155
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-155',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Un Estafeta, conocido con el apodo de “Goyo”, recorrió 380 kilómetros en seis días desde las costas del Océano Pacífico a La Paz para informar al gobierno de Hilarión Daza de la invasión chilena. ¿Quién fue ese extraordinario personaje?',
  'medio',
  218,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-155', 'A', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-155', 'B', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-155', 'C', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-155', 'D', 'Gregorio Colque.', true, 'Respuesta oficial del Solucionario COLMIL: "Gregorio Colque.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-155', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Gregorio Colque.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-156
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-156',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Hilarión Daza recibió la noticia de la invasión chilena traída por el estafeta Gregorio Collque y a primeras horas de la madrugada del 26 de febrero de dirigió a palacio de Gobierno y con sus ministros redacto dos decretos. La versión chilena asegura que el Mandatario “ocultó” la noticia para festejar el Carnaval. El periódico El Comercio público el 28 de febrero los dos decretos de Daza se desmienten la versión chilena. ¿De qué Decretos de trata?',
  'medio',
  219,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-156', 'A', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-156', 'B', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-156', 'C', 'Mediante el decreto del 1 de marzo que hablaba de cortar todo comercio y comunicación con chile y desalojar a los habitantes.', true, 'Respuesta oficial del Solucionario COLMIL: "Mediante el decreto del 1 de marzo que hablaba de cortar todo comercio y comunicación con chile y desalojar a los habitantes.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-156', 'D', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-156', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Mediante el decreto del 1 de marzo que hablaba de cortar todo comercio y comunicación con chile y desalojar a los habitantes.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-157
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-157',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuáles fueron las principales causas para la invasión Chilena y la usurpación del litoral boliviano?',
  'medio',
  220,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-157', 'A', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-157', 'B', 'Que el gobierno boliviano subió el impuesto de 10 centavos a cada quintal de guano y salitre.', true, 'Respuesta oficial del Solucionario COLMIL: "Que el gobierno boliviano subió el impuesto de 10 centavos a cada quintal de guano y salitre.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-157', 'C', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-157', 'D', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-157', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Que el gobierno boliviano subió el impuesto de 10 centavos a cada quintal de guano y salitre.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-158
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-158',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cómo comenzó la Guerra Federal?',
  'medio',
  221,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-158', 'A', 'Potosí, 10 de noviembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-158', 'B', 'Tratado de 1866', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-158', 'C', 'Empieza por un choque entre campesinos y la elite urbana.', true, 'Respuesta oficial del Solucionario COLMIL: "Empieza por un choque entre campesinos y la elite urbana.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-158', 'D', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-158', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Empieza por un choque entre campesinos y la elite urbana.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-159
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-159',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién fue Zarate Willka?',
  'medio',
  222,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-159', 'A', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-159', 'B', 'José Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-159', 'C', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-159', 'D', 'Indígena Aymara, líder de sus campesinos.', true, 'Respuesta oficial del Solucionario COLMIL: "Indígena Aymara, líder de sus campesinos.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-159', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Indígena Aymara, líder de sus campesinos.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-160
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-160',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quiénes fueron los barones del Estaño?',
  'medio',
  223,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-160', 'A', 'Simón Patiño y Aramayo.', true, 'Respuesta oficial del Solucionario COLMIL: "Simón Patiño y Aramayo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-160', 'B', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-160', 'C', 'Daniel Salamanca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-160', 'D', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-160', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Simón Patiño y Aramayo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-161
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-161',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué papel cumplieron los barones del Estaño en la política y el gobierno de la Republica?',
  'medio',
  224,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-161', 'A', 'Batalla de Ingavi', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-161', 'B', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-161', 'C', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-161', 'D', 'Desangrar Bolivia explotando toda la riqueza minera con grandes riquezas personales y nombrar presidentes por su poder económico.', true, 'Respuesta oficial del Solucionario COLMIL: "Desangrar Bolivia explotando toda la riqueza minera con grandes riquezas personales y nombrar presidentes por su poder económico.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-161', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Desangrar Bolivia explotando toda la riqueza minera con grandes riquezas personales y nombrar presidentes por su poder económico.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-162
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-162',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuál fue la principal mina de estaño de Bolivia?',
  'medio',
  225,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-162', 'A', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-162', 'B', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-162', 'C', 'La Salvadora.', true, 'Respuesta oficial del Solucionario COLMIL: "La Salvadora.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-162', 'D', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-162', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La Salvadora.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-163
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-163',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Afianzada la economía del estaño en la Republica y habiendo pasado varios años de la traición de José Manuel Pando, quien actuaria de forma similar a Olañeta, la población indígena ya en el XX protagoniza nuevos levantamientos contra el gobierno que sigue tratando a los indios como los conquistadores españoles. ¿Cuáles fueron los levantamientos indígenas más importantes de este periodo?',
  'medio',
  226,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-163', 'A', 'Cochabamba, 14 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-163', 'B', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-163', 'C', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-163', 'D', 'En año', true, 'Respuesta oficial del Solucionario COLMIL: "En año".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-163', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En año".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-164
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-164',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  'El presidente Saavedra en la represión al levantamiento de Jesús de Machaca dejo más de un centenar de casas incendiadas y un número similar de aymaras muertos entre mujeres, hombres y niños, ¿Qué dispuso el Presidente Hernando Siles respecto a los detenidos por el levantamiento de Chayanta?',
  'medio',
  227,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-164', 'A', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-164', 'B', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-164', 'C', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-164', 'D', 'Amnistía a los responsables del levantamiento.', true, 'Respuesta oficial del Solucionario COLMIL: "Amnistía a los responsables del levantamiento.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-164', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Amnistía a los responsables del levantamiento.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-165
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-165',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Inspirada en los planteamientos de Franz Tamayo respecto a la “Creación de una pedagogía Nacional”, ¿Qué características tenía la organización y orientación escolar en Warisata?',
  'medio',
  228,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-165', 'A', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-165', 'B', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-165', 'C', 'Era la primera normal indígena donde la enseñanza fue el idioma aymara.', true, 'Respuesta oficial del Solucionario COLMIL: "Era la primera normal indígena donde la enseñanza fue el idioma aymara.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-165', 'D', 'República de Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-165', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Era la primera normal indígena donde la enseñanza fue el idioma aymara.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-166
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-166',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'El 4 de junio de 1923 a la par que los movimientos obreros comienzan la lucha por sus reivindicaciones, es también el fin de una de las primeras organizaciones sindicales de Bolivia. ¿Qué organización era esta?',
  'medio',
  229,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-166', 'A', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-166', 'B', 'La federación de llallagua y la salvadora crearon la federación obrera central.', true, 'Respuesta oficial del Solucionario COLMIL: "La federación de llallagua y la salvadora crearon la federación obrera central.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-166', 'C', 'José Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-166', 'D', 'República de Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-166', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La federación de llallagua y la salvadora crearon la federación obrera central.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-167
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-167',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'El ejército paraguayo ataco Boquerón con el objetivo de retomarlo, para ello contaba con superioridad numérica. ¿Cuántos combatientes por bando se enfrentaron en la defensa de Boquerón?',
  'medio',
  230,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-167', 'A', 'José Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-167', 'B', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-167', 'C', '600 soldados', true, 'Respuesta oficial del Solucionario COLMIL: "600 soldados".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-167', 'D', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-167', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "600 soldados".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-168
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-168',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'En el Fortín Boquerón no hubo rendición, el Coronel Marzana decidió pedir una tregua para una capitulación honrosa. ¿Qué fecha sucedió la caída de Boquerón?',
  'medio',
  231,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-168', 'A', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-168', 'B', 'Hernando Siles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-168', 'C', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-168', 'D', 'En diciembre de 1932.', true, 'Respuesta oficial del Solucionario COLMIL: "En diciembre de 1932.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-168', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En diciembre de 1932.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-169
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-169',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Marzana fue hecho prisionero y no volvería al país sino tres años más tarde. ¿Cuáles fueron sus palabras al ser consultado sobre la heroica defensa de Boqueron?',
  'medio',
  232,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-169', 'A', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-169', 'B', 'No hicimos nada más que cumplir con nuestro deber.', true, 'Respuesta oficial del Solucionario COLMIL: "No hicimos nada más que cumplir con nuestro deber.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-169', 'C', 'Constitución Política del Estado de 2009', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-169', 'D', 'Daniel Salamanca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-169', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "No hicimos nada más que cumplir con nuestro deber.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-170
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-170',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuáles fueron los Comandantes en Jefe del ejército boliviano durante la Guerra del Chaco?',
  'medio',
  233,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-170', 'A', 'General Filiberto Osorio de 1932 General José Leonardo Lanza 1932 General Hans Kund 1932-1933 General Enrique Peñaranda.', true, 'Respuesta oficial del Solucionario COLMIL: "General Filiberto Osorio de 1932 General José Leonardo Lanza 1932 General Hans Kund 1932-1933 General Enrique Peñaranda.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-170', 'B', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-170', 'C', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-170', 'D', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-170', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "General Filiberto Osorio de 1932 General José Leonardo Lanza 1932 General Hans Kund 1932-1933 General Enrique Peñaranda.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-171
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-171',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué efectos internos ocasiono la Guerra del Chaco?',
  'medio',
  234,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-171', 'A', 'Tratado de 1866', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-171', 'B', 'Constitución Política del Estado de 2009', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-171', 'C', 'Quedamos con una gran depresión económica y nos dimos cuenta que la clase indígena aportaba mucho al país.', true, 'Respuesta oficial del Solucionario COLMIL: "Quedamos con una gran depresión económica y nos dimos cuenta que la clase indígena aportaba mucho al país.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-171', 'D', 'Daniel Salamanca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-171', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Quedamos con una gran depresión económica y nos dimos cuenta que la clase indígena aportaba mucho al país.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-172
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-172',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'El soldado boliviano probo una vez más en la Guerra del Chaco su valor y heroísmo como lo hiciera antes, en la Guerra del Pacífico. Sin pretender ignorar a los soldados anónimos indigenas y obreros. ¿Cuáles fueron algunos referentes de aquellos bolivianos que defendieron Bolivia en la Guerra del Chaco?',
  'medio',
  235,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-172', 'A', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-172', 'B', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-172', 'C', 'Su gran patriotismo, su gran lealtad, sacrificio y soberanía para resistir hambre sed y dolor.', true, 'Respuesta oficial del Solucionario COLMIL: "Su gran patriotismo, su gran lealtad, sacrificio y soberanía para resistir hambre sed y dolor.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-172', 'D', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-172', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Su gran patriotismo, su gran lealtad, sacrificio y soberanía para resistir hambre sed y dolor.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-173
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-173',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cómo termino la Guerra del Chaco?',
  'medio',
  236,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-173', 'A', 'Daniel Salamanca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-173', 'B', 'Perdimos grandes territorios en el Chaco Boreal', true, 'Respuesta oficial del Solucionario COLMIL: "Perdimos grandes territorios en el Chaco Boreal".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-173', 'C', 'Constitución Vitalicia de 1826', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-173', 'D', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-173', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Perdimos grandes territorios en el Chaco Boreal".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-174
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-174',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Concluida la Guerra del Chaco y perdido gran parte del territorio en disputa al Paraguay, en Bolivia comienzan a germinar vientos de cambio contra los grupos tradicionales de poder y se fundan nuevos partidos con variadas tendencias. ¿Cuáles fueron los partidos más importantes que nacieron en este periodo?',
  'medio',
  237,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-174', 'A', 'Constitución Política del Estado de 2009', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-174', 'B', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-174', 'C', 'Hernando Siles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-174', 'D', 'El partido Liberal y el MNR.', true, 'Respuesta oficial del Solucionario COLMIL: "El partido Liberal y el MNR.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-174', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El partido Liberal y el MNR.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-175
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-175',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué sucedió en el denominado corralito en noviembre de 1934?',
  'medio',
  238,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-175', 'A', 'Batalla de Ingavi', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-175', 'B', 'Cochabamba, 14 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-175', 'C', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-175', 'D', 'Que el presidente Daniel Salamanca fue obligado a renunciar a la presidencia.', true, 'Respuesta oficial del Solucionario COLMIL: "Que el presidente Daniel Salamanca fue obligado a renunciar a la presidencia.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-175', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Que el presidente Daniel Salamanca fue obligado a renunciar a la presidencia.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-176
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-176',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'El gobierno de Toro, a pesar del discurso nacionalista y revolucionario al asumir el mando, fue más bien tibio con los grupos de poder, sin embargo dispuso algunas políticas importantes que tuvieron gran repercusión en la historia ¿Cuáles fueron las políticas más importantes asumidas?',
  'medio',
  239,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-176', 'A', 'Constitución Política del Estado de 2009', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-176', 'B', 'Realizo la primera nacionalización de los hidrocarburos a la única empresa americana Estándar Oíl.', true, 'Respuesta oficial del Solucionario COLMIL: "Realizo la primera nacionalización de los hidrocarburos a la única empresa americana Estándar Oíl.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-176', 'C', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-176', 'D', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-176', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Realizo la primera nacionalización de los hidrocarburos a la única empresa americana Estándar Oíl.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-177
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-177',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  'Fuera de la Constitución de 1938 que introdujo a Bolivia en la nueva corrientes del Constitucionalismo Social, reconociendo nuevos derechos individuales y colectivos, de orden civil, político y social, Busch tomo medidas importantes durante su gobierno que sobre todo fueron a favorecer a la clase obrera. ¿Qué tipo de medidas adopto?',
  'medio',
  240,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-177', 'A', 'Daniel Salamanca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-177', 'B', 'Dicta un nuevo código de trabajo a favor de todo trabajador.', true, 'Respuesta oficial del Solucionario COLMIL: "Dicta un nuevo código de trabajo a favor de todo trabajador.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-177', 'C', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-177', 'D', 'Batalla del Alto de la Alianza', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-177', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Dicta un nuevo código de trabajo a favor de todo trabajador.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-178
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-178',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué medida importante respecto a la educación e hidrocarburos adopto German Busch durante su gobierno?',
  'medio',
  241,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-178', 'A', 'Cochabamba, 14 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-178', 'B', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-178', 'C', 'Batalla de Junín', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-178', 'D', 'Que se entregue el 100% de divisas al estado, una nueva ley de reforma educativa.', true, 'Respuesta oficial del Solucionario COLMIL: "Que se entregue el 100% de divisas al estado, una nueva ley de reforma educativa.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-178', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Que se entregue el 100% de divisas al estado, una nueva ley de reforma educativa.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-179
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-179',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Busch se vio constantemente acosado por los partidos de derecha, en particular tuvo un encuentro con el entonces jefe de partido liberal a quien en su despacho le dio una aleccionadora bofetada. ¿Cómo se llamaba este personaje que además público varias críticas a su gobierno?',
  'medio',
  242,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-179', 'A', 'Cochabamba, 14 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-179', 'B', 'Fue German Busch.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue German Busch.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-179', 'C', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-179', 'D', 'José Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-179', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue German Busch.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-180
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-180',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién fue Alcides Arguedas?',
  'medio',
  243,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-180', 'A', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-180', 'B', 'José Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-180', 'C', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-180', 'D', 'Fue un gran escritor poeta historiador que nos dejó mucha literatura importante.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue un gran escritor poeta historiador que nos dejó mucha literatura importante.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-180', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue un gran escritor poeta historiador que nos dejó mucha literatura importante.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-181
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-181',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  'Por las circunstancias en las que sucedió la muerte de German Busch, siendo aún presidente de la Republica, siempre levanto sospechas que no se trató de un suicidio, sino de un asesinato. ¿Qué fecha aconteció la muerte de German Busch?',
  'medio',
  244,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-181', 'A', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-181', 'B', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-181', 'C', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-181', 'D', 'El 23 de agosto de 1939', true, 'Respuesta oficial del Solucionario COLMIL: "El 23 de agosto de 1939".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-181', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 23 de agosto de 1939".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-182
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-182',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Por qué es importante la masacre de Catavi de 1942 en la historia de la lucha obrera?',
  'medio',
  245,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-182', 'A', 'Creo la Federación Sindical de Trabajadores Mineros de Bolivia (FSTMB)', true, 'Respuesta oficial del Solucionario COLMIL: "Creo la Federación Sindical de Trabajadores Mineros de Bolivia (FSTMB)".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-182', 'B', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-182', 'C', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-182', 'D', 'República de Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-182', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Creo la Federación Sindical de Trabajadores Mineros de Bolivia (FSTMB)".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-183
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-183',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuáles fueron las características del Gobierno de Gualberto Villarroel?',
  'medio',
  246,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-183', 'A', 'Apoyar al campesino, a la clase obrera y a la clase minera.', true, 'Respuesta oficial del Solucionario COLMIL: "Apoyar al campesino, a la clase obrera y a la clase minera.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-183', 'B', 'Daniel Salamanca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-183', 'C', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-183', 'D', 'Batalla de Junín', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-183', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Apoyar al campesino, a la clase obrera y a la clase minera.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-184
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-184',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Fruto del Congreso Indígenal, Villarroel adopta dos medidas importantes para la historia de Bolivia y la reivindicación de la mayoría indígena del país. ¿Cuáles son estas medidas?',
  'medio',
  247,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-184', 'A', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-184', 'B', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-184', 'C', 'Crea la federación Sindical de Trabajadores Mineros de Bolivia (FSTMB)', true, 'Respuesta oficial del Solucionario COLMIL: "Crea la federación Sindical de Trabajadores Mineros de Bolivia (FSTMB)".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-184', 'D', 'Hernando Siles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-184', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Crea la federación Sindical de Trabajadores Mineros de Bolivia (FSTMB)".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-185
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-185',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  'Ante las medidas a favor del pueblo que iba tomando el gobierno de Villarroel, la rosca minero-feudal plasmado en el Partido de la Unión Republicana Socialista (PURS), logra que el partido de Izquierda Revolucionario (PIR) en una mala interpretación de la coyuntura nacional se alié a esta, traicionando así su vinculación con los sectores populares e instigando a la población junto con la prensa, a derrocar al Presidente que no solo se conformara con su renuncia, sino que lo colgaran en la plaza murillo junto a algunos de sus colaboradores ¿Qué fecha se dio este horrendo crimen?',
  'medio',
  248,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-185', 'A', 'El 21 de julio de 1945.', true, 'Respuesta oficial del Solucionario COLMIL: "El 21 de julio de 1945.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-185', 'B', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-185', 'C', 'Cochabamba, 14 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-185', 'D', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-185', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 21 de julio de 1945.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-186
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-186',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cómo se denominaron los levantamientos indígenas acaecidos luego de 1946?',
  'medio',
  249,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-186', 'A', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-186', 'B', 'Potosí, 10 de noviembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-186', 'C', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-186', 'D', 'El Congreso Indígena.', true, 'Respuesta oficial del Solucionario COLMIL: "El Congreso Indígena.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-186', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Congreso Indígena.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-187
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-187',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Durante qué presidente se desarrolló la Revolución de 1952?',
  'medio',
  250,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-187', 'A', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-187', 'B', 'República de Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-187', 'C', 'Constitución Política del Estado de 2009', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-187', 'D', 'Durante la presidencia de Víctor Paz Estensoro.', true, 'Respuesta oficial del Solucionario COLMIL: "Durante la presidencia de Víctor Paz Estensoro.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-187', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Durante la presidencia de Víctor Paz Estensoro.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-188
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-188',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'No se puede negar que la revolución de 1952 es un hito importante en la historia boliviana por los cambios que provoco. ¿Qué cambios trajo la Revolución de 1952?',
  'medio',
  251,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-188', 'A', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-188', 'B', 'La Reforma Agraria, el Voto Universal, la Nacionalización de las Minas.', true, 'Respuesta oficial del Solucionario COLMIL: "La Reforma Agraria, el Voto Universal, la Nacionalización de las Minas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-188', 'C', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-188', 'D', 'Hernando Siles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-188', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La Reforma Agraria, el Voto Universal, la Nacionalización de las Minas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-189
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-189',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'El pacto militar campesino tuvo sobre todo su bastión en Cochabamba, de donde era originario Barrientos. Sin embargo, en el altiplano el pacto no se recreó con el mismo éxito y es así que en diciembre de 1968 durante una concentración campesina Rene Barrientos es echado a pedradas. ¿En qué localidad se dio este hecho?',
  'medio',
  252,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-189', 'A', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-189', 'B', 'En los centros mineros.', true, 'Respuesta oficial del Solucionario COLMIL: "En los centros mineros.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-189', 'C', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-189', 'D', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-189', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En los centros mineros.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-190
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-190',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  'El gobierno de Barrientos tomo medidas antipopulares para complacer a Estados Unidos, es así que se dispuso el desmantelamiento del Banco Minero y la libre comercialización de minerales, pero sus acciones no se limitaron al sector minero. ¿Cuál fue la medida que afecto a Yacimientos Petrolíferos Fiscales Bolivianos (YPFB)?',
  'medio',
  253,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-190', 'A', 'Renovó el contrato con la Gulf Oil Company.', true, 'Respuesta oficial del Solucionario COLMIL: "Renovó el contrato con la Gulf Oil Company.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-190', 'B', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-190', 'C', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-190', 'D', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-190', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Renovó el contrato con la Gulf Oil Company.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-191
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-191',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  'Con la muerte de Barrientos asumiría la presidencia su vicepresidente Luis Adolfo Siles Salinas, a quien el general Alfredo Ovando Candia daría un Golpe de Estado, y que en un principio tomaría ciertas medidas populares. ¿Qué tipo de medidas tomo el general Ovando?',
  'medio',
  254,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-191', 'A', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-191', 'B', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-191', 'C', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-191', 'D', 'Realizo la segunda nacionalización de la Gulf Oíl Company.', true, 'Respuesta oficial del Solucionario COLMIL: "Realizo la segunda nacionalización de la Gulf Oíl Company.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-191', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Realizo la segunda nacionalización de la Gulf Oíl Company.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-192
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-192',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué papel desempeño Marcelo Quiroga Santa Cruz en la Nacionalización de la Gulf Oil Company?',
  'medio',
  255,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-192', 'A', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-192', 'B', 'Era ministro de Minas e Hidrocarburos.', true, 'Respuesta oficial del Solucionario COLMIL: "Era ministro de Minas e Hidrocarburos.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-192', 'C', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-192', 'D', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-192', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Era ministro de Minas e Hidrocarburos.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-193
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-193',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'El gobierno de Torres se diferencia de Ovando y da pasos concretos hacia una política nacionalista. ¿Qué tipo de medidas asumió Torres durante su gobierno?',
  'medio',
  256,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-193', 'A', 'Era izquierdista y creo la asamblea popular en reemplazo de diputados y senadores.', true, 'Respuesta oficial del Solucionario COLMIL: "Era izquierdista y creo la asamblea popular en reemplazo de diputados y senadores.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-193', 'B', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-193', 'C', 'Batalla del Alto de la Alianza', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-193', 'D', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-193', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Era izquierdista y creo la asamblea popular en reemplazo de diputados y senadores.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-194
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-194',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  'La dictadura de Banzer se enmarco en el Plan Cóndor, gestionado por la Agencia Central de Inteligencia (CIA) de los Estados Unidos. ¿Qué fue el Plan Cóndor?',
  'medio',
  257,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-194', 'A', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-194', 'B', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-194', 'C', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-194', 'D', 'Consistía en perseguir en cualquier país del plan Cóndor a los izquierdistas, socialistas y y si es posible hacerlos desaparecer.', true, 'Respuesta oficial del Solucionario COLMIL: "Consistía en perseguir en cualquier país del plan Cóndor a los izquierdistas, socialistas y y si es posible hacerlos desaparecer.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-194', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Consistía en perseguir en cualquier país del plan Cóndor a los izquierdistas, socialistas y y si es posible hacerlos desaparecer.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-195
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-195',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Cómo se denomina la propiedad que el estado sobre tierras, bosques y aguas?',
  'medio',
  258,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-195', 'A', 'Daniel Salamanca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-195', 'B', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-195', 'C', 'Es denominado SOBERANIA.', true, 'Respuesta oficial del Solucionario COLMIL: "Es denominado SOBERANIA.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-195', 'D', 'Batalla de Junín', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-195', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es denominado SOBERANIA.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-196
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-196',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Cómo se denomina el régimen que aspira una sociedad sin estado?',
  'medio',
  259,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-196', 'A', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-196', 'B', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-196', 'C', 'Es denominado TIRANIA.', true, 'Respuesta oficial del Solucionario COLMIL: "Es denominado TIRANIA.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-196', 'D', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-196', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es denominado TIRANIA.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-197
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-197',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cómo es entendido cualquier bien o conjunto de bienes que puede ser empleado como medio de producción?',
  'medio',
  260,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-197', 'A', 'Se entiende como Capital.', true, 'Respuesta oficial del Solucionario COLMIL: "Se entiende como Capital.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-197', 'B', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-197', 'C', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-197', 'D', 'José Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-197', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se entiende como Capital.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-198
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-198',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿A que dieron lugar las contradicciones internas del esclavismo y las invasiones de los pueblos barbaros?',
  'medio',
  261,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-198', 'A', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-198', 'B', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-198', 'C', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-198', 'D', 'Dieron lugar a la Edad Media.', true, 'Respuesta oficial del Solucionario COLMIL: "Dieron lugar a la Edad Media.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-198', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Dieron lugar a la Edad Media.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-199
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-199',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿A qué nos referimos con el sentimiento colectivo que deriva de la pertenecía a la patria, servicio honrado y honesto, provechoso a la comunidad en la que vive?',
  'medio',
  262,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-199', 'A', 'Nos referimos al Patriotismo.', true, 'Respuesta oficial del Solucionario COLMIL: "Nos referimos al Patriotismo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-199', 'B', 'Potosí, 10 de noviembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-199', 'C', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-199', 'D', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-199', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Nos referimos al Patriotismo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-200
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-200',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué se llama la Nación a la que uno pertenece con todas sus características materiales, espirituales, tradicionales y costumbres comunes?',
  'medio',
  263,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-200', 'A', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-200', 'B', 'Se llama País.', true, 'Respuesta oficial del Solucionario COLMIL: "Se llama País.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-200', 'C', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-200', 'D', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-200', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se llama País.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-201
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-201',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿A que se denomina la facultad que tienen de obrar con una autoridad suprema e independiente para el cumplimiento de sus fines?',
  'medio',
  264,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-201', 'A', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-201', 'B', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-201', 'C', 'Se lo denomina Dictador.', true, 'Respuesta oficial del Solucionario COLMIL: "Se lo denomina Dictador.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-201', 'D', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-201', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se lo denomina Dictador.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-202
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-202',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué se denomina la forma de gobierno en el que el único soberano es el pueblo, la colectividad?',
  'medio',
  265,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-202', 'A', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-202', 'B', 'Se lo denomina Democracia Soberana.', true, 'Respuesta oficial del Solucionario COLMIL: "Se lo denomina Democracia Soberana.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-202', 'C', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-202', 'D', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-202', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se lo denomina Democracia Soberana.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-203
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-203',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Cuál es la ley dictada el18 de julio de 1988 cuya finalidad es combatir el narcotráfico en nuestro país?',
  'medio',
  266,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-203', 'A', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-203', 'B', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-203', 'C', 'Ley', true, 'Respuesta oficial del Solucionario COLMIL: "Ley".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-203', 'D', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-203', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Ley".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-204
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-204',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Qué se denomina la escuela del pensamiento económico que antepone la función social a la propiedad privada y el bienestar colectivo a los derechos individuales?',
  'medio',
  267,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-204', 'A', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-204', 'B', 'Es denominado Socialismo.', true, 'Respuesta oficial del Solucionario COLMIL: "Es denominado Socialismo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-204', 'C', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-204', 'D', 'La Paz, 16 de julio de 1809', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-204', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es denominado Socialismo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-205
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-205',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué se denominan los medios de producción más los hombres que poseen determinada experiencia de producción?',
  'medio',
  268,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-205', 'A', 'Se denominan Fabriles.', true, 'Respuesta oficial del Solucionario COLMIL: "Se denominan Fabriles.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-205', 'B', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-205', 'C', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-205', 'D', 'Batalla de Junín', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-205', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se denominan Fabriles.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-206
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-206',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cómo se denomina la medida impuesta por el poder central, que conserva la unidad de su soberanía y que distribuye la actuación administrativa en uso de su potestad para el mejor servicio de la nación y del pueblo?',
  'medio',
  269,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-206', 'A', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-206', 'B', 'Constitución Vitalicia de 1826', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-206', 'C', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-206', 'D', 'Se denomina Centralismo.', true, 'Respuesta oficial del Solucionario COLMIL: "Se denomina Centralismo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-206', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se denomina Centralismo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-207
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-207',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué denominativo se da cuando el pueblo elige directa o indirectamente un grupo reducido de ciudadanos para que gobiernen en su nombre?',
  'medio',
  270,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-207', 'A', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-207', 'B', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-207', 'C', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-207', 'D', 'Es denominado Democracia. R.Ovalo, pabellónes tricolores, rama de laurel, rama de olivo, cañones, gorro, hacha, cóndor, cerro rico, llama, haz de trigo, 10 estrellas, capilla, cerro rico, fusil, sol, cerro menor.', true, 'Respuesta oficial del Solucionario COLMIL: "Es denominado Democracia. R.Ovalo, pabellónes tricolores, rama de laurel, rama de olivo, cañones, gorro, hacha, cóndor, cerro rico, llama, haz de trigo, 10 estrellas, capilla, cerro rico, fusil, sol, cerro menor.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-207', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es denominado Democracia. R.Ovalo, pabellónes tricolores, rama de laurel, rama de olivo, cañones, gorro, hacha, cóndor, cerro rico, llama, haz de trigo, 10 estrellas, capilla, cerro rico, fusil, sol, cerro menor.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-208
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-208',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Cuál es el segundo aspecto aparte de la autonomía en el régimen administrativo de un estado derivado de la descentralización?',
  'medio',
  271,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-208', 'A', 'La Paz, 16 de julio de 1809', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-208', 'B', 'Conducirse económica y socialmente por cuenta propia.', true, 'Respuesta oficial del Solucionario COLMIL: "Conducirse económica y socialmente por cuenta propia.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-208', 'C', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-208', 'D', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-208', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Conducirse económica y socialmente por cuenta propia.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-209
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-209',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Cuál es el decreto promulgado en el gobierno de Víctor Paz en 1985, por el cual el Estado boliviano pasa de ser productor a ser regulador y facilitador de la actividad económica del país?',
  'medio',
  272,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-209', 'A', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-209', 'B', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-209', 'C', 'Decreto 21060.', true, 'Respuesta oficial del Solucionario COLMIL: "Decreto 21060.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-209', 'D', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-209', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Decreto 21060.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-210
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-210',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué se llama el conjunto de personas y familias que forman una comunidad humana de carácter estable con larga formación histórica con territorio común, con la misma lengua costumbres y tradiciones?',
  'medio',
  273,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-210', 'A', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-210', 'B', 'Batalla de Ingavi', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-210', 'C', 'El conjunto de personas y familias que forman una comunidad se llama NACION.', true, 'Respuesta oficial del Solucionario COLMIL: "El conjunto de personas y familias que forman una comunidad se llama NACION.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-210', 'D', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-210', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El conjunto de personas y familias que forman una comunidad se llama NACION.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-211
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-211',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué se denomina la forma de organización del régimen político, a través de la cual los ciudadanos ejercen su poder discutiendo y acordando sin intermediarios sobre los asuntos públicos de interés general?',
  'medio',
  274,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-211', 'A', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-211', 'B', 'Es denominado un Régimen Político Caótico.', true, 'Respuesta oficial del Solucionario COLMIL: "Es denominado un Régimen Político Caótico.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-211', 'C', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-211', 'D', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-211', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es denominado un Régimen Político Caótico.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-212
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-212',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Qué se llama en la constitución bolivariana el poder que rige las elecciones y esta ejercido por los ciudadanos que constituyen el cuerpo electoral?',
  'medio',
  275,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-212', 'A', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-212', 'B', 'Se llama Voto.', true, 'Respuesta oficial del Solucionario COLMIL: "Se llama Voto.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-212', 'C', 'Cochabamba, 14 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-212', 'D', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-212', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se llama Voto.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-213
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-213',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuál es el concepto de célula social básica de la sociedad que tiene como origen un impulso genuinamente natural, que es la atracción sexual para la reproducción?',
  'medio',
  276,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-213', 'A', 'El concepto a la descripción es Familia.', true, 'Respuesta oficial del Solucionario COLMIL: "El concepto a la descripción es Familia.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-213', 'B', 'Tratado de 1866', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-213', 'C', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-213', 'D', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-213', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El concepto a la descripción es Familia.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-214
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-214',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Las relaciones sociales de cooperación y ayuda mutua es decir no existía la explotación del hombre por el hombre, son característicos de:.',
  'medio',
  277,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-214', 'A', 'José Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-214', 'B', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-214', 'C', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-214', 'D', 'Socialismo.', true, 'Respuesta oficial del Solucionario COLMIL: "Socialismo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-214', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Socialismo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-215
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-215',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuándo se inicia el intercambio de productos primero entre familiares y luego entre comunidades surge así?',
  'medio',
  278,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-215', 'A', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-215', 'B', 'Surge así el Trueque.', true, 'Respuesta oficial del Solucionario COLMIL: "Surge así el Trueque.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-215', 'C', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-215', 'D', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-215', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Surge así el Trueque.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-216
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-216',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuál es la tercera forma principal de explotar a los siervos aparte de la prestación personal y la renta en especie y?',
  'medio',
  279,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-216', 'A', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-216', 'B', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-216', 'C', 'La tercera forma fue la Esclavitud.', true, 'Respuesta oficial del Solucionario COLMIL: "La tercera forma fue la Esclavitud.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-216', 'D', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-216', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La tercera forma fue la Esclavitud.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-217
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-217',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuál es la segunda forma que se distinguen las clases de parentesco aparte de la consanguinidad?',
  'medio',
  280,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-217', 'A', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-217', 'B', 'Tratado de 1866', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-217', 'C', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-217', 'D', 'Es la afinidad.', true, 'Respuesta oficial del Solucionario COLMIL: "Es la afinidad.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-217', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es la afinidad.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-218
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-218',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuál es la instancia que se da a través de tres mecanismos democráticos: la asamblea constituyente, la iniciativa ciudadana y el referéndum?',
  'medio',
  281,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-218', 'A', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-218', 'B', 'Potosí, 10 de noviembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-218', 'C', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-218', 'D', 'Es la Constitución Política del Estado.', true, 'Respuesta oficial del Solucionario COLMIL: "Es la Constitución Política del Estado.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-218', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es la Constitución Política del Estado.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-219
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-219',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuál es uno de los principales organismos financieros encargado de llevar adelante políticas de crédito y fiscalización?',
  'medio',
  282,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-219', 'A', 'Es el B.I.D.', true, 'Respuesta oficial del Solucionario COLMIL: "Es el B.I.D.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-219', 'B', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-219', 'C', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-219', 'D', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-219', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Es el B.I.D.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-220
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-220',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿El poder nacional se determina, por la combinación de una serie de factores que determinan la calidad de ese poder cuales son los mismos?',
  'medio',
  283,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-220', 'A', 'Son los 4 poderes del estado.', true, 'Respuesta oficial del Solucionario COLMIL: "Son los 4 poderes del estado.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-220', 'B', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-220', 'C', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-220', 'D', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-220', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Son los 4 poderes del estado.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-221
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-221',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué quiere decir ALCA?',
  'medio',
  284,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-221', 'A', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-221', 'B', 'Batalla de Junín', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-221', 'C', 'Alca significa.- Área de libre comercio de las américas', true, 'Respuesta oficial del Solucionario COLMIL: "Alca significa.- Área de libre comercio de las américas".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-221', 'D', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-221', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Alca significa.- Área de libre comercio de las américas".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-222
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-222',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué quiere decir ALBA?',
  'medio',
  285,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-222', 'A', 'Alba significa.- Alianza Bolivariana para los pueblos de las américas.', true, 'Respuesta oficial del Solucionario COLMIL: "Alba significa.- Alianza Bolivariana para los pueblos de las américas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-222', 'B', 'Batalla del Alto de la Alianza', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-222', 'C', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-222', 'D', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-222', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Alba significa.- Alianza Bolivariana para los pueblos de las américas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-223
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-223',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Qué constituye un derecho y es la base del orden social y económico?',
  'medio',
  286,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-223', 'A', 'Daniel Salamanca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-223', 'B', 'Constitución Vitalicia de 1826', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-223', 'C', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-223', 'D', 'Constituyen las Leyes.', true, 'Respuesta oficial del Solucionario COLMIL: "Constituyen las Leyes.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-223', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Constituyen las Leyes.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-224
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-224',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué se llama el emblema incaico representado por un hacha de armas y con asta de más de una braza de largo?',
  'medio',
  287,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-224', 'A', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-224', 'B', 'Batalla de Junín', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-224', 'C', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-224', 'D', 'Chaska Chuki.', true, 'Respuesta oficial del Solucionario COLMIL: "Chaska Chuki.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-224', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Chaska Chuki.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-225
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-225',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué departamento careció de escudo propio durante el coloniaje?',
  'medio',
  288,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-225', 'A', 'La Paz, 16 de julio de 1809', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-225', 'B', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-225', 'C', 'El departamento de Oruro.', true, 'Respuesta oficial del Solucionario COLMIL: "El departamento de Oruro.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-225', 'D', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-225', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El departamento de Oruro.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-226
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-226',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuántos cuarteles posee la Whipala, con colores del arco iris que representaba a los diferentes ayllus?',
  'medio',
  289,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-226', 'A', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-226', 'B', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-226', 'C', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-226', 'D', 'Tiene 49 cuarteles.', true, 'Respuesta oficial del Solucionario COLMIL: "Tiene 49 cuarteles.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-226', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tiene 49 cuarteles.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-227
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-227',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Quién creo la Bandera Boliviana fue creada el 17 de agosto de 1825?',
  'medio',
  290,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-227', 'A', 'La', true, 'Respuesta oficial del Solucionario COLMIL: "La".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-227', 'B', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-227', 'C', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-227', 'D', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-227', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-228
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-228',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Cuál es la insignia más aproximada a una bandera, por su uso y por su forma?',
  'medio',
  291,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-228', 'A', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-228', 'B', 'Batalla de Ingavi', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-228', 'C', 'La escarapela.', true, 'Respuesta oficial del Solucionario COLMIL: "La escarapela.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-228', 'D', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-228', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La escarapela.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-229
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-229',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Qué se llama el proceso político económico como social y ecológico por el cual cada vez existe mayor relación económica entre diferentes países regidos por leyes propias?',
  'medio',
  292,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-229', 'A', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-229', 'B', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-229', 'C', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-229', 'D', 'Se llama Integración.', true, 'Respuesta oficial del Solucionario COLMIL: "Se llama Integración.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-229', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se llama Integración.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-230
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-230',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿De qué hablamos cuando decimos que el ahorro de tiempo, esfuerzo, y materia prima eleva la productividad y baja costos, el trabajador adquiere mayor destreza y habilidad?',
  'medio',
  293,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-230', 'A', 'Constitución Política del Estado de 2009', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-230', 'B', 'Estamos hablando de la Tecnología.', true, 'Respuesta oficial del Solucionario COLMIL: "Estamos hablando de la Tecnología.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-230', 'C', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-230', 'D', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-230', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Estamos hablando de la Tecnología.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-231
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-231',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cómo entendido cualquier bien o conjunto de bienes que puede ser empleado como medio de producción?',
  'medio',
  294,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-231', 'A', 'Capital.', true, 'Respuesta oficial del Solucionario COLMIL: "Capital.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-231', 'B', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-231', 'C', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-231', 'D', 'Hernando Siles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-231', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Capital.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-232
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-232',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué países conformaban la Confederación Perú-Boliviana?',
  'medio',
  295,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-232', 'A', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-232', 'B', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-232', 'C', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-232', 'D', 'Perú', true, 'Respuesta oficial del Solucionario COLMIL: "Perú".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-232', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Perú".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-233
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-233',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué se llama la situación en que se encuentra una persona física o jurídica, que le impide hacer frente a sus obligaciones de pago, similar a la quiebra?',
  'medio',
  296,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-233', 'A', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-233', 'B', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-233', 'C', 'Esta Insolvente.', true, 'Respuesta oficial del Solucionario COLMIL: "Esta Insolvente.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-233', 'D', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-233', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Esta Insolvente.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-234
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-234',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué se llama la actividad realizada entre dos o más naciones, las cuales compran los artículos que necesitan y venden lo que producen?',
  'medio',
  297,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-234', 'A', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-234', 'B', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-234', 'C', 'Se llama Integración.', true, 'Respuesta oficial del Solucionario COLMIL: "Se llama Integración.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-234', 'D', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-234', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se llama Integración.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-235
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-235',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuál es la ciencia que estudia todas la actividades económicas que el hombre realiza, con el fin de producir todos los bienes materiales y satisfacer sus necesidades?',
  'medio',
  298,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-235', 'A', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-235', 'B', 'La Economía.', true, 'Respuesta oficial del Solucionario COLMIL: "La Economía.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-235', 'C', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-235', 'D', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-235', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La Economía.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-236
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-236',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿De qué hablamos cuando decimos que es una actividad consciente del hombre por medio de la cual, trata de superar la escasez y tiende a acrecentar la cantidad de bienes, destinados a la satisfacción de sus necesidades?',
  'medio',
  299,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-236', 'A', 'Hablamos de la Producción.', true, 'Respuesta oficial del Solucionario COLMIL: "Hablamos de la Producción.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-236', 'B', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-236', 'C', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-236', 'D', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-236', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Hablamos de la Producción.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-237
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-237',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién dijo “Hay dos tipos de personas: los que hacen el trabajo y los que toman el crédito. Procura estar en el primer grupo, hay menos competencia”?',
  'medio',
  300,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-237', 'A', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-237', 'B', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-237', 'C', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-237', 'D', 'Adam Smith.', true, 'Respuesta oficial del Solucionario COLMIL: "Adam Smith.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-237', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Adam Smith.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;
