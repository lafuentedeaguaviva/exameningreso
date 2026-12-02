-- ============================================================================
-- PARTE 1 de 7: Preguntas COLMIL (150 reactivos: 1 al 150)
-- ============================================================================

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Fundación de la República (1825)', 'Fundación de la República (1825)'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'HIS-CIV'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Fundación de la República (1825)' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-HIS-001
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-HIS-001',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Fundación de la República (1825)' LIMIT 1),
  '¿En qué lugar y fecha se firmó solemnemente el Acta de la Independencia de las Provincias del Alto Perú que dio nacimiento a Bolivia? (Ejemplo Oficial Guía Pág. 67)',
  'medio',
  1,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-001', 'A', 'Chuquisaca, 6 de agosto de 1825', true, 'La Asamblea Deliberante convocada por el Gran Mariscal de Ayacucho Antonio José de Sucre proclamó la independencia de las provincias altoperuanas en la ciudad de Chuquisaca el 6 de agosto de 1825.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-001', 'B', 'Chuquisaca, 6 de agosto de 1809', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-001', 'C', 'La Paz, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-001', 'D', 'Chuquisaca, 17 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-HIS-001', '🍎 Piensa con manzanas: En Fundación de la República (1825), identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La Asamblea Deliberante convocada por el Gran Mariscal de Ayacucho Antonio José de Sucre proclamó la independencia de las provincias altoperuanas en la ciudad de Chuquisaca el 6 de agosto de 1825.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Periodo Prehispánico: Tiwanaku', 'Periodo Prehispánico: Tiwanaku'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'HIS-CIV'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Periodo Prehispánico: Tiwanaku' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-HIS-002
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-HIS-002',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Periodo Prehispánico: Tiwanaku' LIMIT 1),
  'En la historia prehispánica de Bolivia, la civilización de Tiwanaku tuvo su mayor apogeo y expansión imperial en el Altiplano durante el periodo:',
  'medio',
  2,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-002', 'A', 'Periodo Clásico y Expansivo (Horizonte Medio, aprox. 400 - 1100 d.C.)', true, 'Tiwanaku floreció como un estado teocrático e imperial con monumental arquitectura megalítica (Akapana, Kalasasaya, Puerta del Sol) y avanzado control vertical de pisos ecológicos en su fase clásica y expansiva.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-002', 'B', 'Periodo Formativo Temprano (1500 a.C.)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-002', 'C', 'Invasión Incaica del siglo XV', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-002', 'D', 'Periodo Colonial del siglo XVI', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-HIS-002', '🍎 Piensa con manzanas: En Periodo Prehispánico: Tiwanaku, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Tiwanaku floreció como un estado teocrático e imperial con monumental arquitectura megalítica (Akapana, Kalasasaya, Puerta del Sol) y avanzado control vertical de pisos ecológicos en su fase clásica y expansiva.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Pueblos del Oriente y Señoríos Aymaras', 'Pueblos del Oriente y Señoríos Aymaras'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'HIS-CIV'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Pueblos del Oriente y Señoríos Aymaras' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-HIS-003
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-HIS-003',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Pueblos del Oriente y Señoríos Aymaras' LIMIT 1),
  'Antes de la conquista española, la región del Altiplano y valles circundantes al lago Titicaca quedó articulada políticamente como parte del Imperio Inca bajo la provincia o suyo denominado:',
  'medio',
  3,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-003', 'A', 'Collasuyo', true, 'El Collasuyo era el cuadrante meridional del Tawantinsuyo, habitado originariamente por los reinos o señoríos aymaras (Collas, Lupacas, Pacajes, Charcas, Chichas, etc.).')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-003', 'B', 'Chinchaysuyo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-003', 'C', 'Antisuyo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-003', 'D', 'Contisuyo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-HIS-003', '🍎 Piensa con manzanas: En Pueblos del Oriente y Señoríos Aymaras, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El Collasuyo era el cuadrante meridional del Tawantinsuyo, habitado originariamente por los reinos o señoríos aymaras (Collas, Lupacas, Pacajes, Charcas, Chichas, etc.).')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Independencia: El Silogismo Altoperuano', 'Independencia: El Silogismo Altoperuano'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'HIS-CIV'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Independencia: El Silogismo Altoperuano' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-HIS-004
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-HIS-004',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Independencia: El Silogismo Altoperuano' LIMIT 1),
  'En el proceso de la Independencia (1808-1809), ¿en qué consistió el célebre "Silogismo de Charcas" formulado por los doctores de la Universidad San Francisco Xavier?',
  'medio',
  4,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-004', 'A', '"La corona de España recae en el Rey; estando Fernando VII cautivo de Napoleón, la soberanía revierte legalmente a los pueblos americanos."', true, 'El silogismo de Charcas sostenía la tesis de que el pacto colonial era con el monarca y no con la nación española; prisionero el rey legítimo, el pueblo reasumía legítimamente el poder soberano.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-004', 'B', '"El Alto Perú debe unirse incondicionalmente al Virreinato del Río de la Plata."', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-004', 'C', '"La única autoridad legítima en América es la Junta Suprema Central de Sevilla."', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-004', 'D', '"Las provincias deben someterse a la regencia de la infanta Carlota Joaquina de Borbón."', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-HIS-004', '🍎 Piensa con manzanas: En Independencia: El Silogismo Altoperuano, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El silogismo de Charcas sostenía la tesis de que el pacto colonial era con el monarca y no con la nación española; prisionero el rey legítimo, el pueblo reasumía legítimamente el poder soberano.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'La Guerra de Guerrillas y Republiquetas', 'La Guerra de Guerrillas y Republiquetas'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'HIS-CIV'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'La Guerra de Guerrillas y Republiquetas' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-HIS-005
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-HIS-005',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'La Guerra de Guerrillas y Republiquetas' LIMIT 1),
  'Durante los quince años de guerra emancipadora (1809-1825), ¿quiénes comandaron la combativa Republiqueta de La Laguna en los valles de Tomina y Chuquisaca?',
  'medio',
  5,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-005', 'A', 'Manuel Ascencio Padilla y Juana Azurduy de Padilla', true, 'Los esposos Manuel Ascencio Padilla y la heroína Juana Azurduy lideraron la Republiqueta de La Laguna, sosteniendo la resistencia patriota frente a las ofensivas realistas del virreinato peruano.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-005', 'B', 'Ignacio Warnes y José Manuel Mercado', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-005', 'C', 'José Miguel Lanza', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-005', 'D', 'Vicente Camargo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-HIS-005', '🍎 Piensa con manzanas: En La Guerra de Guerrillas y Republiquetas, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Los esposos Manuel Ascencio Padilla y la heroína Juana Azurduy lideraron la Republiqueta de La Laguna, sosteniendo la resistencia patriota frente a las ofensivas realistas del virreinato peruano.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Consolidación de la República (1829-1839)', 'Consolidación de la República (1829-1839)'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'HIS-CIV'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Consolidación de la República (1829-1839)' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-HIS-006
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-HIS-006',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Consolidación de la República (1829-1839)' LIMIT 1),
  'Bajo la presidencia del Mcal. Andrés de Santa Cruz (1829-1839), Bolivia alcanzó una etapa de orden institucional, hacienda pública estable y proyección geopolítica con la creación de:',
  'medio',
  6,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-006', 'A', 'La Confederación Perú-Boliviana', true, 'Andrés de Santa Cruz promulgó los Códigos Cruceños, ordenó el ejército y fundó la Confederación Perú-Boliviana (1836-1839), integrando los Estados Nor-Peruano, Sud-Peruano y Bolivia.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-006', 'B', 'La Gran Colombia', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-006', 'C', 'El Virreinato de Buenos Aires', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-006', 'D', 'La Federación de los Andes', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-HIS-006', '🍎 Piensa con manzanas: En Consolidación de la República (1829-1839), identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Andrés de Santa Cruz promulgó los Códigos Cruceños, ordenó el ejército y fundó la Confederación Perú-Boliviana (1836-1839), integrando los Estados Nor-Peruano, Sud-Peruano y Bolivia.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Defensa de la Soberanía: Batalla de Ingavi (1841)', 'Defensa de la Soberanía: Batalla de Ingavi (1841)'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'HIS-CIV'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Defensa de la Soberanía: Batalla de Ingavi (1841)' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-HIS-007
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-HIS-007',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Defensa de la Soberanía: Batalla de Ingavi (1841)' LIMIT 1),
  '¿En qué batalla el general José Ballivián derrotó al ejército invasor peruano del general Agustín Gamarra, consolidando definitivamente la independencia y soberanía de Bolivia?',
  'medio',
  7,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-007', 'A', 'Batalla de Ingavi (18 de noviembre de 1841)', true, 'El 18 de noviembre de 1841 en los campos de Ingavi (Viacha), las tropas bolivianas bajo el mando de José Ballivián derrotaron al invasor Gamarra, sellando para siempre la soberanía patria.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-007', 'B', 'Batalla de Yanacocha', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-007', 'C', 'Batalla de Socabaya', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-007', 'D', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-HIS-007', '🍎 Piensa con manzanas: En Defensa de la Soberanía: Batalla de Ingavi (1841), identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El 18 de noviembre de 1841 en los campos de Ingavi (Viacha), las tropas bolivianas bajo el mando de José Ballivián derrotaron al invasor Gamarra, sellando para siempre la soberanía patria.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Guerra del Pacífico (1879)', 'Guerra del Pacífico (1879)'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'HIS-CIV'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Guerra del Pacífico (1879)' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-HIS-008
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-HIS-008',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Guerra del Pacífico (1879)' LIMIT 1),
  'Durante la invasión chilena al Litoral boliviano el 23 de marzo de 1879, ¿en qué puente del río Loa se inmoló el héroe Eduardo Abaroa Hidalgo?',
  'medio',
  8,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-008', 'A', 'Puente del Topáter (Calama)', true, 'Eduardo Abaroa, al mando de un grupo de civiles y rifleros, defendió con su vida el paso del Vado del Topáter en Calama con su célebre respuesta: "¡¿Rendirme yo?! ¡Que se rinda su abuela, carajo!".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-008', 'B', 'Paso de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-008', 'C', 'Puente de Tocoa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-008', 'D', 'Paso de Canchas Blancas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-HIS-008', '🍎 Piensa con manzanas: En Guerra del Pacífico (1879), identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Eduardo Abaroa, al mando de un grupo de civiles y rifleros, defendió con su vida el paso del Vado del Topáter en Calama con su célebre respuesta: "¡¿Rendirme yo?! ¡Que se rinda su abuela, carajo!".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Guerra del Acre y Batalla de Bahía (1902)', 'Guerra del Acre y Batalla de Bahía (1902)'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'HIS-CIV'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Guerra del Acre y Batalla de Bahía (1902)' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-HIS-009
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-HIS-009',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Guerra del Acre y Batalla de Bahía (1902)' LIMIT 1),
  'En la Guerra del Acre contra los filibusteros brasileños, ¿qué indígena tacana del Batallón Porvenir es recordado como héroe nacional por incendiar las trincheras enemigas con una flecha incendiaria en la Batalla de Bahía?',
  'medio',
  9,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-009', 'A', 'Bruno Racua', true, 'El 11 de octubre de 1902, en la Batalla de Bahía (actual Cobija), el siringuero e indígena tacana Bruno Racua disparó una flecha con pólvora que prendió fuego a los barracones y pertrechos de los invasores.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-009', 'B', 'Santos Pariamo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-009', 'C', 'Plácido de Castro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-009', 'D', 'José Manuel Pando', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-HIS-009', '🍎 Piensa con manzanas: En Guerra del Acre y Batalla de Bahía (1902), identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El 11 de octubre de 1902, en la Batalla de Bahía (actual Cobija), el siringuero e indígena tacana Bruno Racua disparó una flecha con pólvora que prendió fuego a los barracones y pertrechos de los invasores.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Guerra del Chaco: Boquerón (1932)', 'Guerra del Chaco: Boquerón (1932)'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'HIS-CIV'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Guerra del Chaco: Boquerón (1932)' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-HIS-010
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-HIS-010',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Guerra del Chaco: Boquerón (1932)' LIMIT 1),
  'En la epopeya de Boquerón (septiembre de 1932), ¿qué teniente coronel boliviano comandó la defensa heroica de los 619 soldados sitiados frente a más de 12.000 enemigos?',
  'medio',
  10,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-010', 'A', 'Tcnl. Manuel Marzana', true, 'El Tcnl. Manuel Marzana resistió durante 20 días sin agua, munición ni relevo el asedio en Boquerón, ganando el respeto y la admiración internacional por el valor del soldado boliviano.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-010', 'B', 'Cnl. Enrique Peñaranda', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-010', 'C', 'Gral. Hans Kundt', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-010', 'D', 'My. Bernardino Bilbao Rioja', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-HIS-010', '🍎 Piensa con manzanas: En Guerra del Chaco: Boquerón (1932), identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El Tcnl. Manuel Marzana resistió durante 20 días sin agua, munición ni relevo el asedio en Boquerón, ganando el respeto y la admiración internacional por el valor del soldado boliviano.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Historia Universal: Primera y Segunda Guerra Mundial', 'Historia Universal: Primera y Segunda Guerra Mundial'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'HIS-CIV'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Historia Universal: Primera y Segunda Guerra Mundial' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-HIS-011
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-HIS-011',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia Universal: Primera y Segunda Guerra Mundial' LIMIT 1),
  '¿Cuál fue el hecho detonante o casus belli que precipitó el estallido de la Primera Guerra Mundial en junio de 1914?',
  'medio',
  11,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-011', 'A', 'El asesinato del archiduque Francisco Fernando de Austria en Sarajevo por Gavrilo Princip', true, 'El atentado de Sarajevo el 28 de junio de 1914 activó la red de alianzas secretas de las potencias europeas, desatando la Gran Guerra (1914-1918).')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-011', 'B', 'La invasión nazi a Polonia', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-011', 'C', 'El bombardeo de Pearl Harbor', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-011', 'D', 'La Revolución Rusa de Octubre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-HIS-011', '🍎 Piensa con manzanas: En Historia Universal: Primera y Segunda Guerra Mundial, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El atentado de Sarajevo el 28 de junio de 1914 activó la red de alianzas secretas de las potencias europeas, desatando la Gran Guerra (1914-1918).')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Historia Universal: La Guerra Fría', 'Historia Universal: La Guerra Fría'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'HIS-CIV'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Historia Universal: La Guerra Fría' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-HIS-012
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-HIS-012',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia Universal: La Guerra Fría' LIMIT 1),
  'Se denomina "Guerra Fría" (1947-1991) al periodo de confrontación ideológica, militar, tecnológica y geopolítica que polarizó al mundo entre:',
  'medio',
  12,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-012', 'A', 'Estados Unidos (bloque capitalista - OTAN) y la Unión Soviética (bloque socialista - Pacto de Varsovia)', true, 'La Guerra Fría fue la disputa bipolar por la hegemonía mundial entre las dos superpotencias nucleares surgidas de la posguerra, culminando con la disolución de la URSS en 1991.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-012', 'B', 'El Imperio Británico y Francia', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-012', 'C', 'Alemania y Japón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-012', 'D', 'China Imperial y la Santa Alianza', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-HIS-012', '🍎 Piensa con manzanas: En Historia Universal: La Guerra Fría, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La Guerra Fría fue la disputa bipolar por la hegemonía mundial entre las dos superpotencias nucleares surgidas de la posguerra, culminando con la disolución de la URSS en 1991.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Misión Constitucional de las Fuerzas Armadas', 'Misión Constitucional de las Fuerzas Armadas'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'HIS-CIV'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Misión Constitucional de las Fuerzas Armadas' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-HIS-013
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-HIS-013',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Misión Constitucional de las Fuerzas Armadas' LIMIT 1),
  'De acuerdo al Artículo 244 de la Constitución Política del Estado de Bolivia, las Fuerzas Armadas tienen por misión fundamental:',
  'medio',
  13,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-013', 'A', 'Defender y conservar la independencia, seguridad y estabilidad del Estado, su honor y la soberanía del país; asegurar el imperio de la Constitución y garantizar la estabilidad del gobierno legalmente constituido.', true, 'El Art. 244 de la CPE establece expresamente las funciones tutelares, patrióticas y de defensa de la soberanía nacional encomendadas a las FF.AA.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-013', 'B', 'Intervenir en deliberaciones políticas partidarias en periodos electorales.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-013', 'C', 'Administrar la justicia penal y comercial de los juzgados ordinarios.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-013', 'D', 'Fijar los aranceles de importación y el presupuesto general de la nación.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-HIS-013', '🍎 Piensa con manzanas: En Misión Constitucional de las Fuerzas Armadas, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El Art. 244 de la CPE establece expresamente las funciones tutelares, patrióticas y de defensa de la soberanía nacional encomendadas a las FF.AA.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Símbolos Patrios del Estado', 'Símbolos Patrios del Estado'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'HIS-CIV'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Símbolos Patrios del Estado' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-HIS-014
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-HIS-014',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Símbolos Patrios del Estado' LIMIT 1),
  '¿Cuáles son los símbolos del Estado Plurinacional de Bolivia reconocidos taxativamente en el Artículo 6 (parágrafo II) de la Constitución?',
  'medio',
  14,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-014', 'A', 'La bandera tricolor rojo, amarillo y verde; el himno boliviano; el escudo de armas; la wiphala; la escarapela; la flor de la kantuta y la flor del patujú.', true, 'El Artículo 6.II de la CPE define con exactitud los 7 símbolos patrios oficiales del Estado boliviano.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-014', 'B', 'Únicamente el Escudo de Armas y la Bandera Nacional.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-014', 'C', 'La Puerta del Sol y el Cerro Rico de Potosí.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-HIS-014', 'D', 'El Cóndor Andino y el Árbol del Pan.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-HIS-014', '🍎 Piensa con manzanas: En Símbolos Patrios del Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El Artículo 6.II de la CPE define con exactitud los 7 símbolos patrios oficiales del Estado boliviano.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Geografía y Fronteras', 'Geografía y Fronteras'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'GEO'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Geografía y Fronteras' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-GEO-001
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-GEO-001',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía y Fronteras' LIMIT 1),
  '¿Con qué superficie territorial total nació Bolivia a la vida independiente en 1825 y cuál es su extensión territorial actual? (Guía de Admisión)',
  'medio',
  15,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-001', 'A', 'Nació con 2.363.769 km² y su superficie actual es de 1.098.581 km²', true, 'Bolivia nació en 1825 con 2.363.769 km² bajo el principio del Uti Possidetis Juris de 1810 y actualmente posee una extensión territorial de 1.098.581 km² tras diversas cesiones limítrofes.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-001', 'B', 'Nació con 1.500.000 km² y su superficie actual es de 1.000.000 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-001', 'C', 'Nació con 3.000.000 km² y su superficie actual es de 1.200.000 km²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-001', 'D', 'Nació con 1.098.581 km² y no sufrió modificaciones limítrofes', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-GEO-001', '🍎 Piensa con manzanas: En Geografía y Fronteras, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Bolivia nació en 1825 con 2.363.769 km² bajo el principio del Uti Possidetis Juris de 1810 y actualmente posee una extensión territorial de 1.098.581 km² tras diversas cesiones limítrofes.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Cuencas Hidrográficas de Bolivia', 'Cuencas Hidrográficas de Bolivia'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'GEO'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Cuencas Hidrográficas de Bolivia' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-GEO-002
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-GEO-002',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Cuencas Hidrográficas de Bolivia' LIMIT 1),
  '¿Cuáles son las tres grandes cuencas hidrográficas en las que se divide el territorio boliviano?',
  'medio',
  16,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-002', 'A', 'Cuenca del Amazonas (Norte), Cuenca del Plata (Sur) y Cuenca Cerrada o Endorreica (Altiplano)', true, 'El territorio boliviano vierte sus aguas en tres macrocuencas: la del Amazonas (66% del territorio), la del Plata (21%) y la Cuenca Endorreica o Lacustre del Altiplano (13%).')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-002', 'B', 'Cuenca del Pacífico, Cuenca del Atlántico y Cuenca del Orinoco', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-002', 'C', 'Cuenca del Desaguadero, Cuenca del Pilcomayo y Cuenca del Bermejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-002', 'D', 'Cuenca Oriental, Cuenca Occidental y Cuenca del Chaco', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-GEO-002', '🍎 Piensa con manzanas: En Cuencas Hidrográficas de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El territorio boliviano vierte sus aguas en tres macrocuencas: la del Amazonas (66% del territorio), la del Plata (21%) y la Cuenca Endorreica o Lacustre del Altiplano (13%).')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Orografía Nacional', 'Orografía Nacional'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'GEO'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Orografía Nacional' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-GEO-003
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-GEO-003',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Orografía Nacional' LIMIT 1),
  '¿Cuál es la cumbre o elevación orográfica más alta del territorio boliviano y en qué departamento se ubica?',
  'medio',
  17,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-003', 'A', 'Nevado Sajama (6.542 m s.n.m.), en el departamento de Oruro', true, 'El nevado Sajama, ubicado en la Cordillera Occidental en la provincia Sajama de Oruro, es un estratovolcán extinto y la mayor altitud de Bolivia con 6.542 metros sobre el nivel del mar.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-003', 'B', 'Nevado Illimani (6.462 m s.n.m.), en el departamento de La Paz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-003', 'C', 'Cerro Rico (4.824 m s.n.m.), en el departamento de Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-003', 'D', 'Nevado Huayna Potosí (6.088 m s.n.m.), en el departamento de Cochabamba', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-GEO-003', '🍎 Piensa con manzanas: En Orografía Nacional, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El nevado Sajama, ubicado en la Cordillera Occidental en la provincia Sajama de Oruro, es un estratovolcán extinto y la mayor altitud de Bolivia con 6.542 metros sobre el nivel del mar.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Geografía de Chuquisaca', 'Geografía de Chuquisaca'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'GEO'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Geografía de Chuquisaca' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-GEO-004
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-GEO-004',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Chuquisaca' LIMIT 1),
  'En la geografía física del departamento de Chuquisaca, la capital constitucional Sucre se asienta en los valles interandinos sobre la cabecera de la cuenca del:',
  'medio',
  18,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-004', 'A', 'Río Cachimayo (afluente de la Cuenca del Plata vía Río Pilcomayo)', true, 'Chuquisaca drena principalmente hacia el Río Grande y hacia el Pilcomayo; el valle de Sucre es surcado por la subcuenca del Cachimayo que alimenta al sistema del Río de la Plata.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-004', 'B', 'Río Mamoré (Cuenca del Amazonas)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-004', 'C', 'Río Desaguadero (Cuenca Lacustre)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-004', 'D', 'Río Beni (Cuenca del Norte)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-GEO-004', '🍎 Piensa con manzanas: En Geografía de Chuquisaca, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Chuquisaca drena principalmente hacia el Río Grande y hacia el Pilcomayo; el valle de Sucre es surcado por la subcuenca del Cachimayo que alimenta al sistema del Río de la Plata.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Geografía de Potosí', 'Geografía de Potosí'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'GEO'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Geografía de Potosí' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-GEO-005
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-GEO-005',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Potosí' LIMIT 1),
  '¿Cuál es el salar continuo y alto más grande del planeta ubicado en el sudoeste del departamento de Potosí?',
  'medio',
  19,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-005', 'A', 'Salar de Uyuni (con más de 10.500 km² de costra salina y reservas estratégicas de litio)', true, 'El Salar de Uyuni en Potosí tiene aproximadamente 10.582 km² y contiene la mayor reserva mundial de salmueras de litio, magnesio y boro.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-005', 'B', 'Salar de Coipasa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-005', 'C', 'Salar de Atacama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-005', 'D', 'Salar de Chiguana', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-GEO-005', '🍎 Piensa con manzanas: En Geografía de Potosí, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El Salar de Uyuni en Potosí tiene aproximadamente 10.582 km² y contiene la mayor reserva mundial de salmueras de litio, magnesio y boro.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Geografía de Santa Cruz', 'Geografía de Santa Cruz'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'GEO'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Geografía de Santa Cruz' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-GEO-006
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-GEO-006',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Santa Cruz' LIMIT 1),
  'El departamento de Santa Cruz es el más extenso de Bolivia. ¿Cuáles son sus dos provincias biogeográficas y fisiográficas dominantes?',
  'medio',
  20,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-006', 'A', 'La Llanura Chaco-Beniana y el Escudo Precámbrico Brasileño (Chiquitanía)', true, 'Santa Cruz abarca 370.621 km² y se caracteriza morfológicamente por las llanuras aluviales de inundación y las serranías cristalinas del Escudo Precámbrico en la Chiquitanía.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-006', 'B', 'La Puna Árida y los Valles Mesotérmicos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-006', 'C', 'El Macizo Andino y la Cordillera Real', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-006', 'D', 'La Selva de Yungas y el Lago Poopó', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-GEO-006', '🍎 Piensa con manzanas: En Geografía de Santa Cruz, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Santa Cruz abarca 370.621 km² y se caracteriza morfológicamente por las llanuras aluviales de inundación y las serranías cristalinas del Escudo Precámbrico en la Chiquitanía.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Geografía de Cochabamba', 'Geografía de Cochabamba'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'GEO'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Geografía de Cochabamba' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-GEO-007
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-GEO-007',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Cochabamba' LIMIT 1),
  '¿Cómo se denomina la imponente cordillera que delimita el valle central de Cochabamba por el norte y noroeste?',
  'medio',
  21,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-007', 'A', 'Cordillera del Tunari', true, 'La Cordillera del Tunari bordea el valle cochabambino culminando en el Pico Tunari (5.035 m s.n.m.), fuente vital de recarga hídrica del departamento.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-007', 'B', 'Cordillera de Apolobamba', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-007', 'C', 'Serranía de San Simón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-007', 'D', 'Cordillera de los Frailes', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-GEO-007', '🍎 Piensa con manzanas: En Geografía de Cochabamba, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La Cordillera del Tunari bordea el valle cochabambino culminando en el Pico Tunari (5.035 m s.n.m.), fuente vital de recarga hídrica del departamento.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Geografía de Tarija', 'Geografía de Tarija'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'GEO'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Geografía de Tarija' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-GEO-008
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-GEO-008',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Tarija' LIMIT 1),
  'En la geografía económica y energética de Tarija, ¿en qué provincia fisiográfica y geográfica se concentran los megacampos gasíferos de San Alberto y Margarita?',
  'medio',
  22,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-008', 'A', 'La faja Subandina del Gran Chaco (Serranías de Aguaragüe y Caipipendi)', true, 'Los mayores yacimientos hidrocarburíferos de Tarija se encuentran alineados en las estructuras plegadas del Subandino y pie de monte chaqueño.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-008', 'B', 'El Valle Central de San Lorenzo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-008', 'C', 'La Cordillera de Sama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-008', 'D', 'El Altiplano de Yunchará', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-GEO-008', '🍎 Piensa con manzanas: En Geografía de Tarija, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Los mayores yacimientos hidrocarburíferos de Tarija se encuentran alineados en las estructuras plegadas del Subandino y pie de monte chaqueño.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Geografía de Beni y Pando', 'Geografía de Beni y Pando'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'GEO'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Geografía de Beni y Pando' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-GEO-009
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-GEO-009',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Beni y Pando' LIMIT 1),
  'El departamento de Pando se caracteriza por su clima cálido y selva húmeda tropical. ¿Qué dos grandes ríos internacionales sirven de límite natural con Brasil?',
  'medio',
  23,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-009', 'A', 'Río Acre (norte) y Río Abuná (noreste)', true, 'El departamento de Pando tiene como fronteras fluviales con el Estado del Acre y Rondonia (Brasil) a los ríos Acre y Abuná, convergiendo más al este en el Madera.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-009', 'B', 'Río Paraguay y Río Pilcomayo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-009', 'C', 'Río Guaporé y Río Iténez', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-009', 'D', 'Río Mauri y Río Lauca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-GEO-009', '🍎 Piensa con manzanas: En Geografía de Beni y Pando, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El departamento de Pando tiene como fronteras fluviales con el Estado del Acre y Rondonia (Brasil) a los ríos Acre y Abuná, convergiendo más al este en el Madera.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Geografía Universal y Continentes', 'Geografía Universal y Continentes'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'GEO'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Geografía Universal y Continentes' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-GEO-010
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-GEO-010',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía Universal y Continentes' LIMIT 1),
  'En Geografía Universal (Contenido Mínimo Oficial), ¿cuál es el océano más extenso y profundo del planeta?',
  'medio',
  24,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-010', 'A', 'Océano Pacífico (cubre más de 165 millones de km² y alberga la Fosa de las Marianas)', true, 'El océano Pacífico supera en área a toda la superficie terrestre emergida reunida y su punto de mayor profundidad es la Fosa de las Marianas (aprox. 11.034 metros).')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-010', 'B', 'Océano Atlántico', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-010', 'C', 'Océano Índico', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-010', 'D', 'Océano Glacial Ártico', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-GEO-010', '🍎 Piensa con manzanas: En Geografía Universal y Continentes, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El océano Pacífico supera en área a toda la superficie terrestre emergida reunida y su punto de mayor profundidad es la Fosa de las Marianas (aprox. 11.034 metros).')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: MIL-GEO-011
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-GEO-011',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía y Fronteras' LIMIT 1),
  '¿Cuál es el país vecino con el cual Bolivia comparte su frontera terrestre y fluvial más extensa?',
  'medio',
  25,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-011', 'A', 'Brasil (3.423 km de límite internacional)', true, 'Bolivia comparte con la República Federativa del Brasil un perímetro limítrofe de 3.423 kilómetros, consolidado por los tratados de 1867 y de Petrópolis de 1903.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-011', 'B', 'Perú (1.071 km)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-011', 'C', 'Argentina (832 km)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-011', 'D', 'Paraguay (750 km)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-GEO-011', '🍎 Piensa con manzanas: En Geografía y Fronteras, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Bolivia comparte con la República Federativa del Brasil un perímetro limítrofe de 3.423 kilómetros, consolidado por los tratados de 1867 y de Petrópolis de 1903.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Geografía de Oruro y Lagos', 'Geografía de Oruro y Lagos'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'GEO'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Geografía de Oruro y Lagos' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-GEO-012
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-GEO-012',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'GEO' AND t.nombre = 'Geografía de Oruro y Lagos' LIMIT 1),
  'El Lago Poopó, receptor histórico de las aguas del Lago Titicaca a través del río Desaguadero, se ubica enteramente en el departamento de:',
  'medio',
  26,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-012', 'A', 'Oruro', true, 'El Lago Poopó se localiza en la cuenca endorreica del departamento de Oruro a una altitud aproximada de 3.686 m s.n.m.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-012', 'B', 'La Paz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-012', 'C', 'Potosí', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-GEO-012', 'D', 'Cochabamba', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-GEO-012', '🍎 Piensa con manzanas: En Geografía de Oruro y Lagos, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El Lago Poopó se localiza en la cuenca endorreica del departamento de Oruro a una altitud aproximada de 3.686 m s.n.m.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Vectores: Método del Paralelogramo', 'Vectores: Método del Paralelogramo'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'FIS'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Vectores: Método del Paralelogramo' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-FIS-001
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-FIS-001',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'FIS' AND t.nombre = 'Vectores: Método del Paralelogramo' LIMIT 1),
  'Dos fuerzas coplanares de 6 N y 8 N forman un ángulo perpendicular de 90° entre sí. Aplicando el método del paralelogramo, ¿cuál es el módulo de la fuerza resultante R?',
  'medio',
  27,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-001', 'A', '10 N', true, 'Por el teorema de Pitágoras derivado de la ley del paralelogramo para θ = 90°: R = √(6² + 8²) = √(36 + 64) = √100 = 10 N.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-001', 'B', '14 N', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-001', 'C', '2 N', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-001', 'D', '48 N', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-FIS-001', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Por el teorema de Pitágoras derivado de la ley del paralelogramo para θ = 90°: R = √(6² + 8²) = √(36 + 64) = √100 = 10 N.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Vectores Unitarios y Descomposición', 'Vectores Unitarios y Descomposición'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'FIS'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Vectores Unitarios y Descomposición' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-FIS-002
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-FIS-002',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'FIS' AND t.nombre = 'Vectores Unitarios y Descomposición' LIMIT 1),
  'Un vector A tiene componentes rectangulares A = 3i - 4j. ¿Cuál es su vector unitario u_A en la misma dirección?',
  'medio',
  28,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-002', 'A', 'u_A = (3/5)i - (4/5)j', true, 'El módulo del vector es |A| = √(3² + (-4)²) = √25 = 5. El vector unitario es el vector dividido entre su módulo: u_A = (3/5)i - (4/5)j.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-002', 'B', 'u_A = 3i + 4j', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-002', 'C', 'u_A = (1/5)i - (1/5)j', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-002', 'D', 'u_A = 5i - 5j', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-FIS-002', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El módulo del vector es |A| = √(3² + (-4)²) = √25 = 5. El vector unitario es el vector dividido entre su módulo: u_A = (3/5)i - (4/5)j.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Cinemática: MRUV', 'Cinemática: MRUV'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'FIS'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Cinemática: MRUV' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-FIS-003
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-FIS-003',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'FIS' AND t.nombre = 'Cinemática: MRUV' LIMIT 1),
  'Un vehículo blindado del ejército parte del reposo y acelera uniformemente a razón constante de 4 m/s² durante 5 segundos. ¿Qué distancia total recorre en dicho lapso?',
  'medio',
  29,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-003', 'A', '50 metros', true, 'Partiendo del reposo (v₀ = 0), la ecuación de posición del MRUV es d = (1/2) * a * t² = (1/2) * (4 m/s²) * (5 s)² = 2 * 25 = 50 m.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-003', 'B', '20 metros', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-003', 'C', '100 metros', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-003', 'D', '40 metros', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-FIS-003', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Partiendo del reposo (v₀ = 0), la ecuación de posición del MRUV es d = (1/2) * a * t² = (1/2) * (4 m/s²) * (5 s)² = 2 * 25 = 50 m.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Cinemática: Caída Libre de Cuerpos', 'Cinemática: Caída Libre de Cuerpos'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'FIS'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Cinemática: Caída Libre de Cuerpos' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-FIS-004
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-FIS-004',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'FIS' AND t.nombre = 'Cinemática: Caída Libre de Cuerpos' LIMIT 1),
  'Se suelta un proyectil verticalmente desde un helicóptero en reposo a 180 metros de altura. Despreciando la resistencia del aire y con g = 10 m/s², ¿cuánto tiempo tarda en impactar el suelo?',
  'medio',
  30,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-004', 'A', '6 segundos', true, 'En caída libre desde el reposo: h = (1/2) * g * t² ➔ 180 = (1/2) * 10 * t² = 5 * t² ➔ t² = 36 ➔ t = 6 segundos.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-004', 'B', '18 segundos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-004', 'C', '3,6 segundos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-004', 'D', '12 segundos', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-FIS-004', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: En caída libre desde el reposo: h = (1/2) * g * t² ➔ 180 = (1/2) * 10 * t² = 5 * t² ➔ t² = 36 ➔ t = 6 segundos.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Cinemática: Movimiento de Proyectiles', 'Cinemática: Movimiento de Proyectiles'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'FIS'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Cinemática: Movimiento de Proyectiles' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-FIS-005
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-FIS-005',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'FIS' AND t.nombre = 'Cinemática: Movimiento de Proyectiles' LIMIT 1),
  'En el tiro balístico de artillería, con una velocidad inicial fija de disparo v₀, ¿con qué ángulo de elevación respecto a la horizontal se logra el alcance horizontal máximo (X_máx)?',
  'medio',
  31,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-005', 'A', '45°', true, 'La fórmula del alcance horizontal es X = (v₀² * sen(2θ)) / g. La función seno alcanza su valor máximo de 1 cuando su argumento es 90°, es decir, 2θ = 90° ➔ θ = 45°.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-005', 'B', '60°', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-005', 'C', '30°', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-005', 'D', '90°', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-FIS-005', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La fórmula del alcance horizontal es X = (v₀² * sen(2θ)) / g. La función seno alcanza su valor máximo de 1 cuando su argumento es 90°, es decir, 2θ = 90° ➔ θ = 45°.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Movimiento Circular Uniforme (MCU)', 'Movimiento Circular Uniforme (MCU)'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'FIS'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Movimiento Circular Uniforme (MCU)' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-FIS-006
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-FIS-006',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'FIS' AND t.nombre = 'Movimiento Circular Uniforme (MCU)' LIMIT 1),
  'Una rueda de engranaje militar gira a una velocidad angular constante de 20 rad/s. Si su radio es de 0,5 metros, ¿cuál es su velocidad tangencial o lineal en el borde exterior?',
  'medio',
  32,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-006', 'A', '10 m/s', true, 'La relación entre la velocidad lineal (v) y la angular (ω) en el MCU es v = ω * r = (20 rad/s) * (0,5 m) = 10 m/s.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-006', 'B', '40 m/s', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-006', 'C', '5 m/s', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-006', 'D', '20 m/s', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-FIS-006', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La relación entre la velocidad lineal (v) y la angular (ω) en el MCU es v = ω * r = (20 rad/s) * (0,5 m) = 10 m/s.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Estática: 1ra Condición de Equilibrio', 'Estática: 1ra Condición de Equilibrio'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'FIS'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Estática: 1ra Condición de Equilibrio' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-FIS-007
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-FIS-007',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'FIS' AND t.nombre = 'Estática: 1ra Condición de Equilibrio' LIMIT 1),
  'Un cajón de suministros de masa m = 60 kg cuelga en reposo suspendido simétricamente de dos cuerdas inextensibles que forman cada una 30° con la horizontal. Tomando g = 10 m/s², la 1ra condición de equilibrio exige que:',
  'medio',
  33,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-007', 'A', 'La sumatoria vectorial de todas las fuerzas aplicadas al nudo sea igual a cero (∑F = 0)', true, 'La 1ra condición de equilibrio traslacional de Newton establece que para que un cuerpo permanezca en reposo o velocidad constante, la fuerza neta resultante debe ser nula (∑Fx = 0 y ∑Fy = 0).')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-007', 'B', 'La sumatoria de momentos de torsión sea diferente de cero', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-007', 'C', 'La aceleración tangencial sea igual a la aceleración centrípeta', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-007', 'D', 'La fuerza normal sea el doble del peso del cuerpo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-FIS-007', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La 1ra condición de equilibrio traslacional de Newton establece que para que un cuerpo permanezca en reposo o velocidad constante, la fuerza neta resultante debe ser nula (∑Fx = 0 y ∑Fy = 0).')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Estática: 2da Condición de Equilibrio (Momentos)', 'Estática: 2da Condición de Equilibrio (Momentos)'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'FIS'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Estática: 2da Condición de Equilibrio (Momentos)' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-FIS-008
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-FIS-008',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'FIS' AND t.nombre = 'Estática: 2da Condición de Equilibrio (Momentos)' LIMIT 1),
  'Para que un cuerpo rígido no experimente rotación o mantenga su velocidad angular constante, la 2da condición de equilibrio establece que:',
  'medio',
  34,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-008', 'A', 'La suma algebraica de todos los momentos o torques respecto a cualquier punto debe ser cero (∑M = 0)', true, 'El equilibrio rotacional exige que la sumatoria de momentos de fuerza o torques exteriores sea nula: ∑τ = ∑(r x F) = 0.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-008', 'B', 'La fuerza resultante debe ser paralela al brazo de palanca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-008', 'C', 'El centro de gravedad debe coincidir con el origen de coordenadas cartesianas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-008', 'D', 'La masa del cuerpo debe distribuirse simétricamente sin importar las fuerzas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-FIS-008', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El equilibrio rotacional exige que la sumatoria de momentos de fuerza o torques exteriores sea nula: ∑τ = ∑(r x F) = 0.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Dinámica: Plano Inclinado y Rozamiento', 'Dinámica: Plano Inclinado y Rozamiento'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'FIS'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Dinámica: Plano Inclinado y Rozamiento' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-FIS-009
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-FIS-009',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'FIS' AND t.nombre = 'Dinámica: Plano Inclinado y Rozamiento' LIMIT 1),
  'Un bloque de masa m desciende por un plano inclinado sin fricción que forma un ángulo θ con la horizontal. ¿Cuál es la componente del peso responsable de acelerar el bloque a lo largo del plano?',
  'medio',
  35,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-009', 'A', 'P_x = m * g * sen(θ)', true, 'Al descomponer el peso en los ejes tangencial y normal al plano inclinado: la componente paralela a la superficie es P_x = m * g * sen(θ), mientras que la normal compensa a P_y = m * g * cos(θ).')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-009', 'B', 'P_y = m * g * cos(θ)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-009', 'C', 'P = m * g * tan(θ)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-009', 'D', 'P = m * g', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-FIS-009', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Al descomponer el peso en los ejes tangencial y normal al plano inclinado: la componente paralela a la superficie es P_x = m * g * sen(θ), mientras que la normal compensa a P_y = m * g * cos(θ).')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Dinámica: Máquina o Polea de Atwood', 'Dinámica: Máquina o Polea de Atwood'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'FIS'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Dinámica: Máquina o Polea de Atwood' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-FIS-010
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-FIS-010',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'FIS' AND t.nombre = 'Dinámica: Máquina o Polea de Atwood' LIMIT 1),
  'En una máquina de Atwood clásica compuesta por una polea ideal sin fricción y dos masas suspendidas m₁ = 3 kg y m₂ = 2 kg (con g = 10 m/s²), ¿cuál es la aceleración del sistema?',
  'medio',
  36,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-010', 'A', 'a = 2 m/s²', true, 'La fórmula de la máquina de Atwood es: a = g * (m₁ - m₂) / (m₁ + m₂) = 10 * (3 - 2) / (3 + 2) = 10 * 1 / 5 = 2 m/s².')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-010', 'B', 'a = 10 m/s²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-010', 'C', 'a = 5 m/s²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-010', 'D', 'a = 1 m/s²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-FIS-010', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La fórmula de la máquina de Atwood es: a = g * (m₁ - m₂) / (m₁ + m₂) = 10 * (3 - 2) / (3 + 2) = 10 * 1 / 5 = 2 m/s².')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Dinámica Circular y Ángulo de Peralte', 'Dinámica Circular y Ángulo de Peralte'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'FIS'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Dinámica Circular y Ángulo de Peralte' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-FIS-011
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-FIS-011',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'FIS' AND t.nombre = 'Dinámica Circular y Ángulo de Peralte' LIMIT 1),
  'En el diseño de curvas para transportes y blindados militares, el ángulo de peralte ideal θ (sin depender de la fricción) para una curva de radio R recorrida a velocidad v se calcula mediante:',
  'medio',
  37,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-011', 'A', 'tan(θ) = v² / (R * g)', true, 'La componente horizontal de la normal provee la fuerza centrípeta: N * sen(θ) = m * v² / R, y la vertical equilibra el peso: N * cos(θ) = m * g. Al dividir ambas ecuaciones se obtiene tan(θ) = v² / (R * g).')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-011', 'B', 'sen(θ) = (R * g) / v²', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-011', 'C', 'cos(θ) = v / (R * g)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-011', 'D', 'tan(θ) = (m * v) / R', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-FIS-011', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La componente horizontal de la normal provee la fuerza centrípeta: N * sen(θ) = m * v² / R, y la vertical equilibra el peso: N * cos(θ) = m * g. Al dividir ambas ecuaciones se obtiene tan(θ) = v² / (R * g).')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Dinámica: Resortes y Ley de Hooke', 'Dinámica: Resortes y Ley de Hooke'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'FIS'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Dinámica: Resortes y Ley de Hooke' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-FIS-012
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-FIS-012',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'FIS' AND t.nombre = 'Dinámica: Resortes y Ley de Hooke' LIMIT 1),
  'Un resorte de amortiguación militar de constante elástica k = 500 N/m es comprimido una distancia x = 0,2 metros. ¿Qué magnitud de fuerza recuperadora elástica ejerce?',
  'medio',
  38,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-012', 'A', '100 N', true, 'Por la Ley de Hooke, la magnitud de la fuerza elástica restauradora es F = k * x = (500 N/m) * (0,2 m) = 100 N.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-012', 'B', '2.500 N', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-012', 'C', '50 N', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-FIS-012', 'D', '1.000 N', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-FIS-012', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Por la Ley de Hooke, la magnitud de la fuerza elástica restauradora es F = k * x = (500 N/m) * (0,2 m) = 100 N.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Geometría Analítica: Cónicas', 'Geometría Analítica: Cónicas'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'MAT'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Geometría Analítica: Cónicas' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-MAT-001
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-MAT-001',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'MAT' AND t.nombre = 'Geometría Analítica: Cónicas' LIMIT 1),
  'La ecuación general cuadrática de segundo grado: 4x² + 9y² - 8x + 54y - 52 = 0 corresponde a la gráfica de: (Ejemplo Oficial Guía Pág. 68)',
  'medio',
  39,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-001', 'A', 'Una Elipse', true, 'Los coeficientes de x² e y² (A = 4 y B = 9) tienen el mismo signo positivo pero distinto valor (A ≠ B) y no hay término cruzado xy (B² - 4AC < 0), lo que define analíticamente una elipse tras completar cuadrados: 4(x - 1)² + 9(y + 3)² = 144.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-001', 'B', 'Una Circunferencia', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-001', 'C', 'Una Hipérbola', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-001', 'D', 'Una Parábola', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-MAT-001', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Los coeficientes de x² e y² (A = 4 y B = 9) tienen el mismo signo positivo pero distinto valor (A ≠ B) y no hay término cruzado xy (B² - 4AC < 0), lo que define analíticamente una elipse tras completar cuadrados: 4(x - 1)² + 9(y + 3)² = 144.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Álgebra: Binomio de Newton y Cocientes Notables', 'Álgebra: Binomio de Newton y Cocientes Notables'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'MAT'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Álgebra: Binomio de Newton y Cocientes Notables' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-MAT-002
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-MAT-002',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'MAT' AND t.nombre = 'Álgebra: Binomio de Newton y Cocientes Notables' LIMIT 1),
  'En el desarrollo del binomio de Newton (x + 2)⁴, ¿cuál es el coeficiente numérico del término que contiene a x²?',
  'medio',
  40,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-002', 'A', '24', true, 'Por el teorema del binomio, el término con x² es C(4, 2) * x² * 2² = [4! / (2! * 2!)] * x² * 4 = 6 * 4 * x² = 24x². Por tanto, el coeficiente es 24.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-002', 'B', '6', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-002', 'C', '12', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-002', 'D', '16', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-MAT-002', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Por el teorema del binomio, el término con x² es C(4, 2) * x² * 2² = [4! / (2! * 2!)] * x² * 4 = 6 * 4 * x² = 24x². Por tanto, el coeficiente es 24.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Álgebra: Factorización', 'Álgebra: Factorización'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'MAT'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Álgebra: Factorización' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-MAT-003
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-MAT-003',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'MAT' AND t.nombre = 'Álgebra: Factorización' LIMIT 1),
  'Al factorizar completamente la expresión algebraica 8x³ - 27y³ por el método de diferencia de cubos, se obtiene:',
  'medio',
  41,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-003', 'A', '(2x - 3y)(4x² + 6xy + 9y²)', true, 'La regla fundamental de diferencia de cubos es a³ - b³ = (a - b)(a² + ab + b²). Siendo a = 2x y b = 3y: (2x - 3y)((2x)² + (2x)(3y) + (3y)²) = (2x - 3y)(4x² + 6xy + 9y²).')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-003', 'B', '(2x - 3y)(4x² - 6xy + 9y²)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-003', 'C', '(2x + 3y)(4x² - 6xy + 9y²)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-003', 'D', '(2x - 3y)³', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-MAT-003', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La regla fundamental de diferencia de cubos es a³ - b³ = (a - b)(a² + ab + b²). Siendo a = 2x y b = 3y: (2x - 3y)((2x)² + (2x)(3y) + (3y)²) = (2x - 3y)(4x² + 6xy + 9y²).')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Álgebra: Fracciones Algebraicas', 'Álgebra: Fracciones Algebraicas'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'MAT'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Álgebra: Fracciones Algebraicas' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-MAT-004
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-MAT-004',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'MAT' AND t.nombre = 'Álgebra: Fracciones Algebraicas' LIMIT 1),
  'Al simplificar la fracción algebraica (x² - 9) / (x² + 2x - 15) para x ≠ 3 y x ≠ -5, la forma irreductible es:',
  'medio',
  42,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-004', 'A', '(x + 3) / (x + 5)', true, 'Numerador por diferencia de cuadrados: (x - 3)(x + 3). Denominador por aspa simple: (x - 3)(x + 5). Cancelando el factor común (x - 3), resulta (x + 3) / (x + 5).')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-004', 'B', '(x - 3) / (x + 5)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-004', 'C', '(x + 3) / (x - 5)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-004', 'D', '3 / 5', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-MAT-004', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Numerador por diferencia de cuadrados: (x - 3)(x + 3). Denominador por aspa simple: (x - 3)(x + 5). Cancelando el factor común (x - 3), resulta (x + 3) / (x + 5).')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Álgebra: Ecuaciones de Segundo Grado', 'Álgebra: Ecuaciones de Segundo Grado'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'MAT'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Álgebra: Ecuaciones de Segundo Grado' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-MAT-005
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-MAT-005',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'MAT' AND t.nombre = 'Álgebra: Ecuaciones de Segundo Grado' LIMIT 1),
  '¿Cuáles son las raíces de la ecuación cuadrática 2x² - 7x + 3 = 0?',
  'medio',
  43,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-005', 'A', 'x₁ = 3,  x₂ = 1/2', true, 'Factorizando por aspa o fórmula general: (2x - 1)(x - 3) = 0. De aquí 2x - 1 = 0 ➔ x = 1/2; y x - 3 = 0 ➔ x = 3.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-005', 'B', 'x₁ = -3, x₂ = -1/2', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-005', 'C', 'x₁ = 7,  x₂ = 3', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-005', 'D', 'x₁ = 2,  x₂ = 3/2', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-MAT-005', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Factorizando por aspa o fórmula general: (2x - 1)(x - 3) = 0. De aquí 2x - 1 = 0 ➔ x = 1/2; y x - 3 = 0 ➔ x = 3.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Álgebra: Sistemas de Ecuaciones Lineales', 'Álgebra: Sistemas de Ecuaciones Lineales'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'MAT'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Álgebra: Sistemas de Ecuaciones Lineales' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-MAT-006
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-MAT-006',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'MAT' AND t.nombre = 'Álgebra: Sistemas de Ecuaciones Lineales' LIMIT 1),
  'Al resolver el sistema lineal de dos ecuaciones con dos incógnitas: { 3x + 2y = 19 ; 2x - y = 8 }, el valor del producto (x · y) es:',
  'medio',
  44,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-006', 'A', '10', true, 'De la segunda ecuación: y = 2x - 8. Sustituyendo en la primera: 3x + 2(2x - 8) = 19 ➔ 7x - 16 = 19 ➔ 7x = 35 ➔ x = 5. Luego y = 2(5) - 8 = 2. El producto x · y = 5 · 2 = 10.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-006', 'B', '15', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-006', 'C', '8', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-006', 'D', '12', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-MAT-006', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: De la segunda ecuación: y = 2x - 8. Sustituyendo en la primera: 3x + 2(2x - 8) = 19 ➔ 7x - 16 = 19 ➔ 7x = 35 ➔ x = 5. Luego y = 2(5) - 8 = 2. El producto x · y = 5 · 2 = 10.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Álgebra: Logaritmos y Exponentes', 'Álgebra: Logaritmos y Exponentes'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'MAT'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Álgebra: Logaritmos y Exponentes' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-MAT-007
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-MAT-007',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'MAT' AND t.nombre = 'Álgebra: Logaritmos y Exponentes' LIMIT 1),
  'Si log₂(x - 1) + log₂(x + 1) = 3, ¿cuál es el valor real positivo de x?',
  'medio',
  45,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-007', 'A', 'x = 3', true, 'Aplicando propiedad de suma de logaritmos: log₂[(x - 1)(x + 1)] = 3 ➔ log₂(x² - 1) = 3 ➔ x² - 1 = 2³ = 8 ➔ x² = 9 ➔ x = 3 (se descarta x = -3 porque el argumento del logaritmo debe ser positivo).')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-007', 'B', 'x = 9', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-007', 'C', 'x = 4', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-007', 'D', 'x = √7', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-MAT-007', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Aplicando propiedad de suma de logaritmos: log₂[(x - 1)(x + 1)] = 3 ➔ log₂(x² - 1) = 3 ➔ x² - 1 = 2³ = 8 ➔ x² = 9 ➔ x = 3 (se descarta x = -3 porque el argumento del logaritmo debe ser positivo).')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Trigonometría: Triángulos Rectángulos', 'Trigonometría: Triángulos Rectángulos'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'MAT'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Trigonometría: Triángulos Rectángulos' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-MAT-008
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-MAT-008',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'MAT' AND t.nombre = 'Trigonometría: Triángulos Rectángulos' LIMIT 1),
  'Desde un puesto de observación militar en tierra se divisa la cima de una torre de comunicaciones con un ángulo de elevación de 30°. Si la distancia horizontal desde el observador a la base de la torre es de 60√3 metros, ¿cuál es la altura de la torre?',
  'medio',
  46,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-008', 'A', '60 metros', true, 'Por trigonometría del triángulo rectángulo: tan(30°) = Altura / Distancia horizontal ➔ Altura = (60√3) * tan(30°) = (60√3) * (1 / √3) = 60 metros.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-008', 'B', '30 metros', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-008', 'C', '120 metros', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-008', 'D', '60√3 metros', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-MAT-008', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Por trigonometría del triángulo rectángulo: tan(30°) = Altura / Distancia horizontal ➔ Altura = (60√3) * tan(30°) = (60√3) * (1 / √3) = 60 metros.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Trigonometría: Identidades Fundamentales', 'Trigonometría: Identidades Fundamentales'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'MAT'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Trigonometría: Identidades Fundamentales' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-MAT-009
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-MAT-009',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'MAT' AND t.nombre = 'Trigonometría: Identidades Fundamentales' LIMIT 1),
  'Al simplificar la identidad trigonométrica fundamental (1 - sen²(x)) · (1 + tan²(x)), para cos(x) ≠ 0, el resultado es:',
  'medio',
  47,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-009', 'A', '1', true, 'Sabemos que 1 - sen²(x) = cos²(x) y que 1 + tan²(x) = sec²(x) = 1 / cos²(x). Multiplicando ambas expresiones: cos²(x) * (1 / cos²(x)) = 1.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-009', 'B', 'cos²(x)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-009', 'C', 'tan²(x)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-009', 'D', 'sec²(x)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-MAT-009', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Sabemos que 1 - sen²(x) = cos²(x) y que 1 + tan²(x) = sec²(x) = 1 / cos²(x). Multiplicando ambas expresiones: cos²(x) * (1 / cos²(x)) = 1.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Trigonometría: Ley de Senos y Cosenos', 'Trigonometría: Ley de Senos y Cosenos'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'MAT'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Trigonometría: Ley de Senos y Cosenos' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-MAT-010
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-MAT-010',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'MAT' AND t.nombre = 'Trigonometría: Ley de Senos y Cosenos' LIMIT 1),
  'En un triángulo oblicuángulo con lados a = 5 cm, b = 8 cm y el ángulo comprendido entre ellos C = 60°, ¿cuál es la longitud del tercer lado c calculada por la Ley de Cosenos?',
  'medio',
  48,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-010', 'A', '7 cm', true, 'Por la Ley de Cosenos: c² = a² + b² - 2ab · cos(C) = 5² + 8² - 2(5)(8) · cos(60°) = 25 + 64 - 80 · (1/2) = 89 - 40 = 49 ➔ c = √49 = 7 cm.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-010', 'B', '9 cm', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-010', 'C', '√39 cm', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-010', 'D', '6 cm', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-MAT-010', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Por la Ley de Cosenos: c² = a² + b² - 2ab · cos(C) = 5² + 8² - 2(5)(8) · cos(60°) = 25 + 64 - 80 · (1/2) = 89 - 40 = 49 ➔ c = √49 = 7 cm.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Geometría Analítica: La Línea Recta', 'Geometría Analítica: La Línea Recta'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'MAT'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Geometría Analítica: La Línea Recta' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-MAT-011
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-MAT-011',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'MAT' AND t.nombre = 'Geometría Analítica: La Línea Recta' LIMIT 1),
  '¿Cuál es la ecuación general de la recta (Ax + By + C = 0) que pasa por el punto P(2, -3) y tiene una pendiente m = 4?',
  'medio',
  49,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-011', 'A', '4x - y - 11 = 0', true, 'Aplicando la forma punto-pendiente: y - y₁ = m(x - x₁) ➔ y - (-3) = 4(x - 2) ➔ y + 3 = 4x - 8 ➔ 4x - y - 11 = 0.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-011', 'B', '4x + y - 5 = 0', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-011', 'C', '4x - y + 11 = 0', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-011', 'D', 'x - 4y - 14 = 0', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-MAT-011', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Aplicando la forma punto-pendiente: y - y₁ = m(x - x₁) ➔ y - (-3) = 4(x - 2) ➔ y + 3 = 4x - 8 ➔ 4x - y - 11 = 0.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Geometría Analítica: La Circunferencia y Parábola', 'Geometría Analítica: La Circunferencia y Parábola'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'MAT'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Geometría Analítica: La Circunferencia y Parábola' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-MAT-012
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-MAT-012',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'MAT' AND t.nombre = 'Geometría Analítica: La Circunferencia y Parábola' LIMIT 1),
  'La ecuación canónica de la circunferencia con centro en C(-2, 5) y radio r = 3 unidades es:',
  'medio',
  50,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-012', 'A', '(x + 2)² + (y - 5)² = 9', true, 'La ecuación ordinaria con centro (h, k) y radio r es (x - h)² + (y - k)² = r². Reemplazando h = -2, k = 5 y r = 3: (x - (-2))² + (y - 5)² = 3² ➔ (x + 2)² + (y - 5)² = 9.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-012', 'B', '(x - 2)² + (y + 5)² = 9', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-012', 'C', '(x + 2)² + (y - 5)² = 3', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-MAT-012', 'D', 'x² + y² = 9', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-MAT-012', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La ecuación ordinaria con centro (h, k) y radio r es (x - h)² + (y - k)² = r². Reemplazando h = -2, k = 5 y r = 3: (x - (-2))² + (y - 5)² = 3² ➔ (x + 2)² + (y - 5)² = 9.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Rotaciones Espaciales', 'Rotaciones Espaciales'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'PSI'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Rotaciones Espaciales' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-PSI-001
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-PSI-001',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'PSI' AND t.nombre = 'Rotaciones Espaciales' LIMIT 1),
  'Una figura geométrica asimétrica orientada hacia el Norte gira 90° en sentido horario y posteriormente 180°. ¿Cuál es su orientación final respecto a la posición inicial?',
  'medio',
  51,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-PSI-001', 'A', 'Hacia el Oeste (giro acumulado de 270°)', true, '90° horario (Este) + 180° = 270° horario, lo cual equivale a apuntar directamente hacia el Oeste.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-PSI-001', 'B', 'Hacia el Este', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-PSI-001', 'C', 'Hacia el Sur', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-PSI-001', 'D', 'Vuelve al Norte', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-PSI-001', '🍎 Piensa con manzanas: En Rotaciones Espaciales, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: 90° horario (Este) + 180° = 270° horario, lo cual equivale a apuntar directamente hacia el Oeste.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Series de Dominó', 'Series de Dominó'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'PSI'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Series de Dominó' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-PSI-002
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-PSI-002',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'PSI' AND t.nombre = 'Series de Dominó' LIMIT 1),
  'En la serie cíclica de dominó militar: [4] ➔ [5] ➔ [6] ➔ [?]. ¿Qué valor sigue reglamentariamente?',
  'medio',
  52,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-PSI-002', 'A', '0 (Blanca)', true, 'El dominó es un sistema cíclico cerrado en base 7 (valores de 0 a 6). Tras el 6, la serie se reinicia en el valor 0 (ficha blanca).')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-PSI-002', 'B', '7', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-PSI-002', 'C', '1', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-PSI-002', 'D', '4', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-PSI-002', '🍎 Piensa con manzanas: En Series de Dominó, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El dominó es un sistema cíclico cerrado en base 7 (valores de 0 a 6). Tras el 6, la serie se reinicia en el valor 0 (ficha blanca).')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Matrices Progresivas', 'Matrices Progresivas'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'PSI'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Matrices Progresivas' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-PSI-003
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-PSI-003',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'PSI' AND t.nombre = 'Matrices Progresivas' LIMIT 1),
  'Si una fila de matrices presenta: [Círculo blanco] ➔ [Círculo con punto central] ➔ [Círculo completamente negro]. La regla de progresión evaluada es:',
  'medio',
  53,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-PSI-003', 'A', 'Incremento progresivo de densidad de sombreado interno', true, 'La regla responde a la variación cualitativa de saturación o sombreado del elemento interior de izquierda a derecha.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-PSI-003', 'B', 'Reducción de tamaño del diámetro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-PSI-003', 'C', 'Giro angular constante', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-PSI-003', 'D', 'Multiplicación aleatoria', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-PSI-003', '🍎 Piensa con manzanas: En Matrices Progresivas, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La regla responde a la variación cualitativa de saturación o sombreado del elemento interior de izquierda a derecha.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Ortografía y Acentuación RAE', 'Ortografía y Acentuación RAE'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'LEN'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Ortografía y Acentuación RAE' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-LEN-001
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-LEN-001',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Ortografía y Acentuación RAE' LIMIT 1),
  'Según las normas ortográficas vigentes de la RAE (señaladas en la Guía de Estudio), ¿cuál de las siguientes oraciones presenta un uso INCORRECTO de la tilde?',
  'medio',
  54,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-001', 'A', 'Él me dijo que sólo quería una oportunidad para postular al Colegio Militar.', true, 'Según las normas de la RAE, la palabra "solo" (tanto en función de adjetivo como de adverbio de solamente) no debe llevar tilde diacrítica por ser palabra llana terminada en vocal, salvo casos excepcionales de estricta ambigüedad no resoluble por contexto.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-001', 'B', 'Aun los cadetes más jóvenes completaron la marcha sin dificultad.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-001', 'C', 'Sé disciplinado y da lo mejor de ti en cada instrucción militar.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-001', 'D', 'El capitán nos explicó el porqué de la maniobra táctica.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-LEN-001', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Según las normas de la RAE, la palabra "solo" (tanto en función de adjetivo como de adverbio de solamente) no debe llevar tilde diacrítica por ser palabra llana terminada en vocal, salvo casos excepcionales de estricta ambigüedad no resoluble por contexto.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Vicios del Lenguaje: Queísmo y Dequeísmo', 'Vicios del Lenguaje: Queísmo y Dequeísmo'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'LEN'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Vicios del Lenguaje: Queísmo y Dequeísmo' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-LEN-002
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-LEN-002',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Vicios del Lenguaje: Queísmo y Dequeísmo' LIMIT 1),
  'En la redacción militar formal, ¿cuál de los siguientes enunciados incurre en el vicio sintáctico del DEQUEÍSMO?',
  'medio',
  55,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-002', 'A', 'El oficial de guardia informó de que la tropa se encontraba sin novedad.', true, 'El verbo transitivo "informar" rige complemento directo (informar algo): lo correcto es "informó que la tropa se encontraba sin novedad". Usar la preposición "de" innecesariamente constituye dequeísmo.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-002', 'B', 'El comandante se convenció de que la estrategia era viable.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-002', 'C', 'Tengo la certeza de que alcanzaremos los objetivos trazados.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-002', 'D', 'Los cadetes se acordaron de que debían formar a las 06:00 horas.', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-LEN-002', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El verbo transitivo "informar" rige complemento directo (informar algo): lo correcto es "informó que la tropa se encontraba sin novedad". Usar la preposición "de" innecesariamente constituye dequeísmo.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Sintaxis y Oraciones Compuestas', 'Sintaxis y Oraciones Compuestas'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'LEN'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Sintaxis y Oraciones Compuestas' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-LEN-003
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-LEN-003',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Sintaxis y Oraciones Compuestas' LIMIT 1),
  'En la oración: "Los aspirantes que superaron la prueba aeróbica ingresaron al patio de honor", la proposición subordinada es de tipo:',
  'medio',
  56,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-003', 'A', 'Subordinada adjetiva (o de relativo), que modifica al sustantivo "aspirantes"', true, '"Que superaron la prueba aeróbica" está introducida por el pronombre relativo "que", tiene como antecedente al sustantivo "aspirantes" y funciona como adyacente o modificador directo de dicho núcleo.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-003', 'B', 'Subordinada sustantiva en función de sujeto', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-003', 'C', 'Subordinada adverbial de tiempo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-003', 'D', 'Oración coordinada adversativa', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-LEN-003', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: "Que superaron la prueba aeróbica" está introducida por el pronombre relativo "que", tiene como antecedente al sustantivo "aspirantes" y funciona como adyacente o modificador directo de dicho núcleo.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Narrativa de la Guerra del Chaco', 'Narrativa de la Guerra del Chaco'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'LEN'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Narrativa de la Guerra del Chaco' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-LEN-004
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-LEN-004',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Narrativa de la Guerra del Chaco' LIMIT 1),
  '¿Cuál es la célebre obra de la narrativa de la Guerra del Chaco, escrita por Augusto Céspedes, compuesta por relatos desgarradores como "El Pozo"?',
  'medio',
  57,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-004', 'A', 'Sangre de Mestizos', true, '"Sangre de Mestizos" (1936) de Augusto Céspedes es considerada la obra cumbre de la literatura bélica boliviana sobre la contienda chaqueña; su relato "El Pozo" grafica con maestría la lucha trágica y mortal contra la sed en el desierto boreal.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-004', 'B', 'Aluvión de Fuego', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-004', 'C', 'Prisionero de Guerra', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-004', 'D', 'Laguna H.3', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-LEN-004', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: "Sangre de Mestizos" (1936) de Augusto Céspedes es considerada la obra cumbre de la literatura bélica boliviana sobre la contienda chaqueña; su relato "El Pozo" grafica con maestría la lucha trágica y mortal contra la sed en el desierto boreal.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Las 15 Novelas Fundamentales de Bolivia', 'Las 15 Novelas Fundamentales de Bolivia'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'LEN'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Las 15 Novelas Fundamentales de Bolivia' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-LEN-005
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-LEN-005',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Las 15 Novelas Fundamentales de Bolivia' LIMIT 1),
  '¿Quién es el autor de "Raza de Bronce" (1919), obra precursora del indigenismo en Bolivia e incluida oficialmente entre las 15 Novelas Fundamentales?',
  'medio',
  58,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-005', 'A', 'Alcides Arguedas', true, '"Raza de Bronce" fue escrita por el historiador y novelista paceño Alcides Arguedas; retrata la geografía del lago Titicaca, el Altiplano andino y la opresión sufrida por las comunidades aymaras.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-005', 'B', 'Nataniel Aguirre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-005', 'C', 'Jesús Lara', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-005', 'D', 'Carlos Medinaceli', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-LEN-005', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: "Raza de Bronce" fue escrita por el historiador y novelista paceño Alcides Arguedas; retrata la geografía del lago Titicaca, el Altiplano andino y la opresión sufrida por las comunidades aymaras.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Literatura de la Revolución de 1952', 'Literatura de la Revolución de 1952'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'LEN'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Literatura de la Revolución de 1952' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-LEN-006
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-LEN-006',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Literatura de la Revolución de 1952' LIMIT 1),
  'En la literatura boliviana vinculada a la Revolución Nacional de 1952 y las luchas mineras, destaca la obra "El Metal del Diablo", escrita por:',
  'medio',
  59,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-006', 'A', 'Augusto Céspedes', true, '"El Metal del Diablo" (1946) de Augusto Céspedes es una biografía novelada y crítica sobre el magnate del estaño Simón I. Patiño, pieza clave en la gestación ideológica de la Revolución del 52.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-006', 'B', 'Óscar Alfaro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-006', 'C', 'Adolfo Costa du Rels', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-006', 'D', 'Jaime Mendoza', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-LEN-006', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: "El Metal del Diablo" (1946) de Augusto Céspedes es una biografía novelada y crítica sobre el magnate del estaño Simón I. Patiño, pieza clave en la gestación ideológica de la Revolución del 52.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Signos de Puntuación', 'Signos de Puntuación'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'LEN'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Signos de Puntuación' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-LEN-007
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-LEN-007',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Signos de Puntuación' LIMIT 1),
  '¿En cuál de los siguientes casos se debe utilizar obligatoriamente el signo de PUNTO Y COMA (;)?',
  'medio',
  60,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-007', 'A', 'Para separar proposiciones yuxtapuestas extensas que ya contienen comas internas en su estructura', true, 'El punto y coma se emplea fundamentalmente para separar miembros gramaticalmente equivalentes cuando estos ya incluyen comas en sus partes componentes o antes de conectores adversativos extensos (sin embargo, por consiguiente).')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-007', 'B', 'Para anunciar una cita textual directa entre comillas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-007', 'C', 'Para encerrar aclaraciones o fechas de nacimiento y muerte', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-007', 'D', 'Inmediatamente antes de una conjunción copulativa simple como "y"', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-LEN-007', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El punto y coma se emplea fundamentalmente para separar miembros gramaticalmente equivalentes cuando estos ya incluyen comas en sus partes componentes o antes de conectores adversativos extensos (sin embargo, por consiguiente).')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'El Boom Literario Latinoamericano', 'El Boom Literario Latinoamericano'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'LEN'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'El Boom Literario Latinoamericano' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-LEN-008
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-LEN-008',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'El Boom Literario Latinoamericano' LIMIT 1),
  'El "Boom Latinoamericano" (década de 1960) fue un fenómeno literario y editorial que proyectó la narrativa de la región al mundo. ¿Qué novela cumbre de Gabriel García Márquez es su máximo estandarte?',
  'medio',
  61,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-008', 'A', 'Cien años de soledad (1967)', true, '"Cien años de soledad" consagró internacionalmente a Gabriel García Márquez y al realismo mágico latinoamericano como epicentro del Boom junto a autores como Vargas Llosa, Cortázar y Fuentes.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-008', 'B', 'La ciudad y los perros (1963)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-008', 'C', 'Rayuela (1963)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-008', 'D', 'Pedro Páramo (1955)', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-LEN-008', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: "Cien años de soledad" consagró internacionalmente a Gabriel García Márquez y al realismo mágico latinoamericano como epicentro del Boom junto a autores como Vargas Llosa, Cortázar y Fuentes.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: MIL-LEN-009
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-LEN-009',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Las 15 Novelas Fundamentales de Bolivia' LIMIT 1),
  'La novela costumbrista "La Chaskañawi" (1947), ambientada en San Javier de Chichas (Potosí) y centrada en la vida del personaje Adolfo Reyes, fue escrita por:',
  'medio',
  62,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-009', 'A', 'Carlos Medinaceli', true, '"La Chaskañawi" es la gran novela costumbrista de Carlos Medinaceli que indaga sobre el mestizaje, los prejuicios de clase provincianos y el drama del intelectual boliviano.')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-009', 'B', 'Nataniel Aguirre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-009', 'C', 'Marcelo Quiroga Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-009', 'D', 'Armando Chirveches', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-LEN-009', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: "La Chaskañawi" es la gran novela costumbrista de Carlos Medinaceli que indaga sobre el mestizaje, los prejuicios de clase provincianos y el drama del intelectual boliviano.')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Morfosintaxis y Verboides', 'Morfosintaxis y Verboides'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'LEN'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Morfosintaxis y Verboides' AND area_id = academico_area_conocimiento.id);

-- Pregunta: MIL-LEN-010
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'MIL-LEN-010',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'LEN' AND t.nombre = 'Morfosintaxis y Verboides' LIMIT 1),
  'En gramática española (Contenido Mínimo Oficial), los "verboides" son las formas no personales del verbo y corresponden a:',
  'medio',
  63,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-010', 'A', 'Infinitivo (-ar, -er, -ir), Gerundio (-ando, -iendo) y Participio (-ado, -ido, -to, -so, -cho)', true, 'Los verboides carecen de morfemas flexivos de persona, número y tiempo; actúan sintácticamente como sustantivos (infinitivo), adverbios (gerundio) o adjetivos (participio).')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-010', 'B', 'Modo indicativo, subjuntivo e imperativo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-010', 'C', 'Primera, segunda y tercera persona gramatical', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('MIL-LEN-010', 'D', 'Pretérito perfecto, imperfecto y pluscuamperfecto', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('MIL-LEN-010', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Los verboides carecen de morfemas flexivos de persona, número y tiempo; actúan sintácticamente como sustantivos (infinitivo), adverbios (gerundio) o adjetivos (participio).')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Cívica y Doctrina de Estado', 'Cívica y Doctrina de Estado'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'HIS-CIV'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Cívica y Doctrina de Estado' AND area_id = academico_area_conocimiento.id);

-- Pregunta: COLMIL-HIS-001
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-001',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Quiénes son los autores del Himno Nacional?',
  'medio',
  64,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-001', 'A', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-001', 'B', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-001', 'C', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-001', 'D', 'Benedetto Vincenti (Musica) Ignacio Sanjinez (Letra)', true, 'Respuesta oficial del Solucionario COLMIL: "Benedetto Vincenti (Musica) Ignacio Sanjinez (Letra)".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-001', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Benedetto Vincenti (Musica) Ignacio Sanjinez (Letra)".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)
SELECT id, 'Historia de Bolivia y Universal', 'Historia de Bolivia y Universal'
FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = 'HIS-CIV'
AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = 'Historia de Bolivia y Universal' AND area_id = academico_area_conocimiento.id);

-- Pregunta: COLMIL-HIS-002
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-002',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué quiere decir el UTTI POSSIDETIS JURIS y que establecía?',
  'medio',
  65,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-002', 'A', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-002', 'B', 'Batalla de Junín', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-002', 'C', 'Batalla de Ingavi', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-002', 'D', 'Como posesión o como posees. Se refiere a que los partes interesados deben mantenerse en la situación territorial previa a las hostilidades o discusiones, mientras se resuelve el caso.', true, 'Respuesta oficial del Solucionario COLMIL: "Como posesión o como posees. Se refiere a que los partes interesados deben mantenerse en la situación territorial previa a las hostilidades o discusiones, mientras se resuelve el caso.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-002', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Como posesión o como posees. Se refiere a que los partes interesados deben mantenerse en la situación territorial previa a las hostilidades o discusiones, mientras se resuelve el caso.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-003
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-003',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Dónde y cuándo nació el libertador Simón Bolívar y en qué fecha murió y dónde?',
  'medio',
  66,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-003', 'A', 'Nació en Caracas el 24 de julio de 1783 Murió en diciembre de 1830', true, 'Respuesta oficial del Solucionario COLMIL: "Nació en Caracas el 24 de julio de 1783 Murió en diciembre de 1830".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-003', 'B', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-003', 'C', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-003', 'D', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-003', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Nació en Caracas el 24 de julio de 1783 Murió en diciembre de 1830".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-004
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-004',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuántas Republicas libero Bolívar y cuál era s u nombre completo?',
  'medio',
  67,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-004', 'A', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-004', 'B', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-004', 'C', '5 repúblicas Simón José Antonio de la Santísima Trinidad Bolívar y Palacios', true, 'Respuesta oficial del Solucionario COLMIL: "5 repúblicas Simón José Antonio de la Santísima Trinidad Bolívar y Palacios".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-004', 'D', 'Hernando Siles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-004', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "5 repúblicas Simón José Antonio de la Santísima Trinidad Bolívar y Palacios".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-005
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-005',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿En honor a que Batalla se instituyo el día 6 de agosto para recordar la fundación de la Repu blica?',
  'medio',
  68,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-005', 'A', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-005', 'B', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-005', 'C', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-005', 'D', 'En honor a la Batalla de Junín', true, 'Respuesta oficial del Solucionario COLMIL: "En honor a la Batalla de Junín".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-005', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En honor a la Batalla de Junín".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-006
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-006',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Con que superficie nació Bolivia a la vida independiente?',
  'medio',
  69,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-006', 'A', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-006', 'B', '2.363.769 km2', true, 'Respuesta oficial del Solucionario COLMIL: "2.363.769 km2".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-006', 'C', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-006', 'D', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-006', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "2.363.769 km2".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-007
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-007',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿En qué año se desarrolló la Guerra del Pacífico?',
  'medio',
  70,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-007', 'A', 'Potosí, 10 de noviembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-007', 'B', 'Constitución Vitalicia de 1826', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-007', 'C', 'El año 1879', true, 'Respuesta oficial del Solucionario COLMIL: "El año 1879".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-007', 'D', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-007', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El año 1879".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-008
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-008',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿A quiénes recuerda la historia boliviana como las Heroínas de la Coronilla?',
  'medio',
  71,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-008', 'A', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-008', 'B', 'A las mujeres del pueblo que enfrentaron a las tropas realistas de Manuel Goyeneche', true, 'Respuesta oficial del Solucionario COLMIL: "A las mujeres del pueblo que enfrentaron a las tropas realistas de Manuel Goyeneche".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-008', 'C', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-008', 'D', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-008', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "A las mujeres del pueblo que enfrentaron a las tropas realistas de Manuel Goyeneche".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-009
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-009',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Cuál fue el presidente que concurrió a tres Guerras?',
  'medio',
  72,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-009', 'A', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-009', 'B', 'Andrés de Santa Cruz', true, 'Respuesta oficial del Solucionario COLMIL: "Andrés de Santa Cruz".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-009', 'C', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-009', 'D', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-009', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Andrés de Santa Cruz".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-010
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-010',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuándo comenzó la Guerra del Chaco?',
  'medio',
  73,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-010', 'A', 'El año 1932', true, 'Respuesta oficial del Solucionario COLMIL: "El año 1932".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-010', 'B', 'Tratado de 1866', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-010', 'C', 'Hernando Siles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-010', 'D', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-010', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El año 1932".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-011
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-011',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Dónde fue el lugar donde se enfrentaron por primera vez bolivianos y paraguayos y en qué fecha?',
  'medio',
  74,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-011', 'A', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-011', 'B', 'Tratado de 1866', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-011', 'C', 'Laguna Chuquisaca en fecha 24 y 31 de julio.', true, 'Respuesta oficial del Solucionario COLMIL: "Laguna Chuquisaca en fecha 24 y 31 de julio.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-011', 'D', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-011', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Laguna Chuquisaca en fecha 24 y 31 de julio.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-012
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-012',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién dijo “Pisar fuerte en el Chaco” durante la Guerra del Chaco?',
  'medio',
  75,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-012', 'A', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-012', 'B', 'Daniel Salamanca.', true, 'Respuesta oficial del Solucionario COLMIL: "Daniel Salamanca.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-012', 'C', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-012', 'D', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-012', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Daniel Salamanca.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-013
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-013',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿A quién se denominó el “Corralito de Villamontes”?',
  'medio',
  76,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-013', 'A', 'A que el Presidente Salamanca en su tercera visita a Villamontes fue obligado a renunciar por el alto mando.', true, 'Respuesta oficial del Solucionario COLMIL: "A que el Presidente Salamanca en su tercera visita a Villamontes fue obligado a renunciar por el alto mando.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-013', 'B', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-013', 'C', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-013', 'D', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-013', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "A que el Presidente Salamanca en su tercera visita a Villamontes fue obligado a renunciar por el alto mando.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-014
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-014',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién dijo “No soy enemigo de los ricos, pero soy más amigo de los pobres”?',
  'medio',
  77,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-014', 'A', 'Gualberto Villarroel.', true, 'Respuesta oficial del Solucionario COLMIL: "Gualberto Villarroel.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-014', 'B', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-014', 'C', 'Hernando Siles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-014', 'D', 'Daniel Salamanca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-014', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Gualberto Villarroel.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-015
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-015',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuál fue la batalla más sangrienta dura nte la Guerra del Chaco?',
  'medio',
  78,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-015', 'A', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-015', 'B', 'Boquerón', true, 'Respuesta oficial del Solucionario COLMIL: "Boquerón".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-015', 'C', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-015', 'D', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-015', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Boquerón".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-016
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-016',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuándo se realizó la Batalla de INGAVI?',
  'medio',
  79,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-016', 'A', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-016', 'B', 'Batalla de Junín', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-016', 'C', 'El 18 de noviembre de 1841', true, 'Respuesta oficial del Solucionario COLMIL: "El 18 de noviembre de 1841".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-016', 'D', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-016', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 18 de noviembre de 1841".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-017
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-017',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿En qué año se inició la Guerra del Chaco y cuando termino?',
  'medio',
  80,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-017', 'A', 'Constitución Política del Estado de 2009', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-017', 'B', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-017', 'C', 'Comenzó en 1932', true, 'Respuesta oficial del Solucionario COLMIL: "Comenzó en 1932".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-017', 'D', 'Tratado de 1866', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-017', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Comenzó en 1932".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-018
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-018',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Dónde nació el presidente German Busch Becerra?',
  'medio',
  81,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-018', 'A', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-018', 'B', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-018', 'C', 'En San Javier ( Santa Cruz) el 23 de marzo de 1904.', true, 'Respuesta oficial del Solucionario COLMIL: "En San Javier ( Santa Cruz) el 23 de marzo de 1904.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-018', 'D', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-018', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En San Javier ( Santa Cruz) el 23 de marzo de 1904.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-019
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-019',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿A los pies de qué cerros se fundó la ciudad Chuquisaca?',
  'medio',
  82,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-019', 'A', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-019', 'B', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-019', 'C', 'Sica Sica – Churuguella.', true, 'Respuesta oficial del Solucionario COLMIL: "Sica Sica – Churuguella.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-019', 'D', 'Batalla del Alto de la Alianza', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-019', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Sica Sica – Churuguella.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-020
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-020',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Con cuántas Universidades cuenta Bolivia y cuáles son?',
  'medio',
  83,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-020', 'A', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-020', 'B', 'Beni 2, Chuquisaca 4, Cochabamba 18, La Paz 23, Oruro 4, Pando 1, Sucre', true, 'Respuesta oficial del Solucionario COLMIL: "Beni 2, Chuquisaca 4, Cochabamba 18, La Paz 23, Oruro 4, Pando 1, Sucre".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-020', 'C', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-020', 'D', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-020', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Beni 2, Chuquisaca 4, Cochabamba 18, La Paz 23, Oruro 4, Pando 1, Sucre".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-021
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-021',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '22. - ¿Cuántas Intendencias tenía bajo su control la Audiencia de Charcas?',
  'medio',
  84,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-021', 'A', '4 Intendencias.', true, 'Respuesta oficial del Solucionario COLMIL: "4 Intendencias.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-021', 'B', 'Potosí, 10 de noviembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-021', 'C', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-021', 'D', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-021', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "4 Intendencias.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-022
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-022',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuál es la extensión territorial que perdió Bolivia?',
  'medio',
  85,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-022', 'A', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-022', 'B', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-022', 'C', 'El 1 de marzo de 1879.', true, 'Respuesta oficial del Solucionario COLMIL: "El 1 de marzo de 1879.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-022', 'D', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-022', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 1 de marzo de 1879.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-023
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-023',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Hasta cuándo ejerció el poder de la “Republica Bolívar” el Libertador Simón José Antonio de la Santísima Trinidad Bolívar y Palacios?',
  'medio',
  86,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-023', 'A', 'Hasta el 29 de Enero de 1825.', true, 'Respuesta oficial del Solucionario COLMIL: "Hasta el 29 de Enero de 1825.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-023', 'B', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-023', 'C', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-023', 'D', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-023', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Hasta el 29 de Enero de 1825.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-024
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-024',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Con cuántas Provincias cuenta Bolivia en su Organización?',
  'medio',
  87,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-024', 'A', 'Cuenta con 112 provincias actualmente.', true, 'Respuesta oficial del Solucionario COLMIL: "Cuenta con 112 provincias actualmente.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-024', 'B', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-024', 'C', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-024', 'D', 'Batalla de Ingavi', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-024', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Cuenta con 112 provincias actualmente.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-025
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-025',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿El General José Ballivian Segurola bajo qué circunstancias crea el departamento del Beni?',
  'medio',
  88,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-025', 'A', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-025', 'B', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-025', 'C', 'El 18 de noviembre de 1842 para poblar la región y separar de Santa Cruz.', true, 'Respuesta oficial del Solucionario COLMIL: "El 18 de noviembre de 1842 para poblar la región y separar de Santa Cruz.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-025', 'D', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-025', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 18 de noviembre de 1842 para poblar la región y separar de Santa Cruz.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-026
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-026',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuáles fueron las principales medidas del Gobierno de Víctor Paz Estensoro?',
  'medio',
  89,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-026', 'A', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-026', 'B', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-026', 'C', 'Voto Universal, reforma agraria, nacionalización de las minas.', true, 'Respuesta oficial del Solucionario COLMIL: "Voto Universal, reforma agraria, nacionalización de las minas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-026', 'D', 'Hernando Siles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-026', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Voto Universal, reforma agraria, nacionalización de las minas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-027
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-027',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Mencione algunas de las Batallas en las que participó el Mariscal de Zepita Andrés de Santa Cruz Calahumana?',
  'medio',
  90,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-027', 'A', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-027', 'B', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-027', 'C', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-027', 'D', 'La batalla de la Tablada, Pichincha, Zepita.', true, 'Respuesta oficial del Solucionario COLMIL: "La batalla de la Tablada, Pichincha, Zepita.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-027', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La batalla de la Tablada, Pichincha, Zepita.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-028
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-028',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Quién fue el Presidente de la Junta Nacional Tuitiva y Comandante del Ejército Patriota?',
  'medio',
  91,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-028', 'A', 'Fue Pedro Domingo Murillo.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue Pedro Domingo Murillo.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-028', 'B', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-028', 'C', 'Hernando Siles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-028', 'D', 'República de Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-028', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue Pedro Domingo Murillo.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-029
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-029',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién le confirió el grado de Teniente Coronel a Juana Azurduy de Padilla?',
  'medio',
  92,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-029', 'A', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-029', 'B', 'Le confirió Simón Bolívar.', true, 'Respuesta oficial del Solucionario COLMIL: "Le confirió Simón Bolívar.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-029', 'C', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-029', 'D', 'Constitución Política del Estado de 2009', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-029', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Le confirió Simón Bolívar.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-030
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-030',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién fue la figura más notable, leal y heroica de “La Republiqueta” de Tarija?',
  'medio',
  93,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-030', 'A', 'Fue Moto Méndez.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue Moto Méndez.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-030', 'B', 'José Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-030', 'C', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-030', 'D', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-030', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue Moto Méndez.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-031
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-031',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién levant ó el primer y más completo mapa de Bolivia?',
  'medio',
  94,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-031', 'A', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-031', 'B', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-031', 'C', 'El presidente José María Linares.', true, 'Respuesta oficial del Solucionario COLMIL: "El presidente José María Linares.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-031', 'D', 'Tratado de 1866', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-031', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El presidente José María Linares.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-032
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-032',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cómo fue conocido el Dpto. de Pando al crearse?',
  'medio',
  95,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-032', 'A', 'Fue conocido como Cobija – 24 de septiembre de 1 938.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue conocido como Cobija – 24 de septiembre de 1 938.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-032', 'B', 'Batalla de Junín', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-032', 'C', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-032', 'D', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-032', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue conocido como Cobija – 24 de septiembre de 1 938.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-033
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-033',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿En qué gobierno y Mediante qué documento se establece como “Día del Niño Boliviano”?',
  'medio',
  96,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-033', 'A', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-033', 'B', 'En 1955 en la presidencia de Víctor Paz Estensoro.', true, 'Respuesta oficial del Solucionario COLMIL: "En 1955 en la presidencia de Víctor Paz Estensoro.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-033', 'C', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-033', 'D', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-033', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En 1955 en la presidencia de Víctor Paz Estensoro.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-034
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-034',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿A nivel mundial en que año se determinó como Año Internacional del Niño?',
  'medio',
  97,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-034', 'A', 'Cochabamba, 14 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-034', 'B', 'ONU, El 20 de noviembre de 1959 se aprobó la declaración de los derechos del niño.', true, 'Respuesta oficial del Solucionario COLMIL: "ONU, El 20 de noviembre de 1959 se aprobó la declaración de los derechos del niño.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-034', 'C', 'Hernando Siles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-034', 'D', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-034', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "ONU, El 20 de noviembre de 1959 se aprobó la declaración de los derechos del niño.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-035
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-035',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿En qué año y donde se dio el Primer Grito Libertario de América?',
  'medio',
  98,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-035', 'A', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-035', 'B', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-035', 'C', 'Constitución Política del Estado de 2009', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-035', 'D', 'En el año 1809 en Chuquisaca.', true, 'Respuesta oficial del Solucionario COLMIL: "En el año 1809 en Chuquisaca.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-035', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En el año 1809 en Chuquisaca.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-036
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-036',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién y en qué año declaro la independencia de las Provincias del Alto Perú?',
  'medio',
  99,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-036', 'A', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-036', 'B', 'El 6 de agosto de 1825.', true, 'Respuesta oficial del Solucionario COLMIL: "El 6 de agosto de 1825.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-036', 'C', 'Cochabamba, 14 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-036', 'D', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-036', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 6 de agosto de 1825.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-037
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-037',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuándo se firmó el contrato para explotación del mineral entre Chile y Bolivia?',
  'medio',
  100,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-037', 'A', 'En año 1863.', true, 'Respuesta oficial del Solucionario COLMIL: "En año 1863.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-037', 'B', 'Batalla de Ingavi', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-037', 'C', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-037', 'D', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-037', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En año 1863.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-038
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-038',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuándo se firmó y con qué nombre, el tratado por el cual se cede territorio a Brasil, después de la Guerra del Acre?',
  'medio',
  101,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-038', 'A', 'Con el nombre de Metropolis.', true, 'Respuesta oficial del Solucionario COLMIL: "Con el nombre de Metropolis.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-038', 'B', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-038', 'C', 'José Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-038', 'D', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-038', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Con el nombre de Metropolis.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-039
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-039',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿En qué año se inicia el conflicto de la Guerra del Pacífico y cuando Termina?',
  'medio',
  102,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-039', 'A', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-039', 'B', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-039', 'C', 'Se inicia 1879 y termina el 20 de octubre de 1883.', true, 'Respuesta oficial del Solucionario COLMIL: "Se inicia 1879 y termina el 20 de octubre de 1883.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-039', 'D', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-039', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se inicia 1879 y termina el 20 de octubre de 1883.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-040
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-040',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿En qué gobierno se firma el tratado que calma la tensión que provoco la anulación del tratado de límites con Chile firmado en el Gobierno de Melgarejo?',
  'medio',
  103,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-040', 'A', 'Tratado de 1866', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-040', 'B', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-040', 'C', 'Tratado de 1866 y la firma de alianza con el Perú. Presidencia Agustín Morales.', true, 'Respuesta oficial del Solucionario COLMIL: "Tratado de 1866 y la firma de alianza con el Perú. Presidencia Agustín Morales.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-040', 'D', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-040', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tratado de 1866 y la firma de alianza con el Perú. Presidencia Agustín Morales.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-041
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-041',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿En qué año y fecha se realizó la Campaña Naval de la Guerra del Pacífico?',
  'medio',
  104,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-041', 'A', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-041', 'B', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-041', 'C', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-041', 'D', 'El 18 de octubre de 1879.', true, 'Respuesta oficial del Solucionario COLMIL: "El 18 de octubre de 1879.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-041', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 18 de octubre de 1879.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-042
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-042',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuántos hombres tenía bajo su mando el Cnl. Emilio Sotomayor, en la batalla de Dolores?',
  'medio',
  105,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-042', 'A', 'La Batalla de Dolores es la batalla de San Francisco, el chileno Emilio Soto Mayor con 220 jinetes.', true, 'Respuesta oficial del Solucionario COLMIL: "La Batalla de Dolores es la batalla de San Francisco, el chileno Emilio Soto Mayor con 220 jinetes.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-042', 'B', 'Batalla de Ingavi', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-042', 'C', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-042', 'D', 'Batalla del Alto de la Alianza', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-042', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La Batalla de Dolores es la batalla de San Francisco, el chileno Emilio Soto Mayor con 220 jinetes.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-043
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-043',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuándo se produjo el levantamiento de indígenas aymaras?',
  'medio',
  106,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-043', 'A', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-043', 'B', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-043', 'C', 'Potosí, 10 de noviembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-043', 'D', 'En el año 1781 Túpac Katari', true, 'Respuesta oficial del Solucionario COLMIL: "En el año 1781 Túpac Katari".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-043', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En el año 1781 Túpac Katari".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-044
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-044',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué combate es considerado uno de los más importantes de la contienda del Chaco?',
  'medio',
  107,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-044', 'A', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-044', 'B', 'El Boquerón.', true, 'Respuesta oficial del Solucionario COLMIL: "El Boquerón.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-044', 'C', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-044', 'D', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-044', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Boquerón.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-045
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-045',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué sobre nombre le colocaron al Tte. Rosendo Villa quien participó en la Guerra del Chaco?',
  'medio',
  108,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-045', 'A', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-045', 'B', 'El Teniente Fantasma.', true, 'Respuesta oficial del Solucionario COLMIL: "El Teniente Fantasma.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-045', 'C', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-045', 'D', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-045', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Teniente Fantasma.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-046
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-046',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuál era la extensión del Chaco Boreal?',
  'medio',
  109,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-046', 'A', 'El chaco boreal cuenta con una extensión de 290.000 km2.', true, 'Respuesta oficial del Solucionario COLMIL: "El chaco boreal cuenta con una extensión de 290.000 km2.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-046', 'B', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-046', 'C', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-046', 'D', 'Daniel Salamanca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-046', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El chaco boreal cuenta con una extensión de 290.000 km2.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-047
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-047',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué situación se vivió en Bolivia, tras la desaparición de la confederación Perú-Boliviana?',
  'medio',
  110,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-047', 'A', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-047', 'B', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-047', 'C', 'Renuncio Andrés de Santa Cruz y vino una crisis económica.', true, 'Respuesta oficial del Solucionario COLMIL: "Renuncio Andrés de Santa Cruz y vino una crisis económica.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-047', 'D', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-047', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Renuncio Andrés de Santa Cruz y vino una crisis económica.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-048
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-048',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué obligo a Rene Barrientos a acudir al apoyo de los militares en su gobierno de 1966?',
  'medio',
  111,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-048', 'A', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-048', 'B', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-048', 'C', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-048', 'D', 'El país empezó muchos alzamientos y huelgas en contra el gobierno.', true, 'Respuesta oficial del Solucionario COLMIL: "El país empezó muchos alzamientos y huelgas en contra el gobierno.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-048', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El país empezó muchos alzamientos y huelgas en contra el gobierno.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-049
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-049',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Dónde se desarrolló la Batalla del Alto de la Alianza?',
  'medio',
  112,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-049', 'A', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-049', 'B', 'La Batalla de Tacna fue en la meseta del cerro Yuty Orko, alto del sol.', true, 'Respuesta oficial del Solucionario COLMIL: "La Batalla de Tacna fue en la meseta del cerro Yuty Orko, alto del sol.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-049', 'C', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-049', 'D', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-049', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La Batalla de Tacna fue en la meseta del cerro Yuty Orko, alto del sol.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-050
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-050',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuándo declara la guerra Chile a Perú?',
  'medio',
  113,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-050', 'A', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-050', 'B', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-050', 'C', 'Tratado de 1866', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-050', 'D', 'El 5 de abril de 1879.', true, 'Respuesta oficial del Solucionario COLMIL: "El 5 de abril de 1879.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-050', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 5 de abril de 1879.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-051
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-051',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién fue el fundador de la ciudad de La Paz?',
  'medio',
  114,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-051', 'A', 'Combate de Tambillo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-051', 'B', 'Constitución Política de 1967', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-051', 'C', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-051', 'D', 'El Cap. Alonso de Mendoza el 20 de octubre de 1548.', true, 'Respuesta oficial del Solucionario COLMIL: "El Cap. Alonso de Mendoza el 20 de octubre de 1548.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-051', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Cap. Alonso de Mendoza el 20 de octubre de 1548.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-052
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-052',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Cuándo fue creada la 1ra. Bandera boliviana y con qué características?',
  'medio',
  115,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-052', 'A', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-052', 'B', 'Fue creada el 17 de agosto de 1825, con las siguientes características: Verdea los costados, rojo en el centro con 5 estrellas.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue creada el 17 de agosto de 1825, con las siguientes características: Verdea los costados, rojo en el centro con 5 estrellas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-052', 'C', 'República de Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-052', 'D', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-052', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue creada el 17 de agosto de 1825, con las siguientes características: Verdea los costados, rojo en el centro con 5 estrellas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-053
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-053',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Por quién fue creado el Departamento de Potosí?',
  'medio',
  116,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-053', 'A', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-053', 'B', 'Fue creado por Antonio José de Sucre.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue creado por Antonio José de Sucre.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-053', 'C', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-053', 'D', 'Batalla de Ingavi', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-053', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue creado por Antonio José de Sucre.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-054
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-054',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuándo y por quienes fue protagonizada la Guerra Federal?',
  'medio',
  117,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-054', 'A', 'La guerra fue protagonizada en diciembre de 1898.', true, 'Respuesta oficial del Solucionario COLMIL: "La guerra fue protagonizada en diciembre de 1898.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-054', 'B', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-054', 'C', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-054', 'D', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-054', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La guerra fue protagonizada en diciembre de 1898.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-055
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-055',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Quién derroco al presidente Paz Estenssoro?',
  'medio',
  118,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-055', 'A', 'Constitución Vitalicia de 1826', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-055', 'B', 'Rene Barrientos Ortuño.', true, 'Respuesta oficial del Solucionario COLMIL: "Rene Barrientos Ortuño.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-055', 'C', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-055', 'D', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-055', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Rene Barrientos Ortuño.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-056
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-056',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué Gobiernos fueron los más importantes en el periodo Liberal?',
  'medio',
  119,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-056', 'A', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-056', 'B', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-056', 'C', 'Pando, Montes, Villazon, Gutierrez de 1899 a 1920.', true, 'Respuesta oficial del Solucionario COLMIL: "Pando, Montes, Villazon, Gutierrez de 1899 a 1920.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-056', 'D', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-056', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Pando, Montes, Villazon, Gutierrez de 1899 a 1920.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-057
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-057',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Con que nombre se fundó la ciudad de Cochabamba?',
  'medio',
  120,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-057', 'A', 'Mariano Melgarejo', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-057', 'B', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-057', 'C', 'Batalla del Alto de la Alianza', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-057', 'D', 'Con el nombre de Villa de Oropeza.', true, 'Respuesta oficial del Solucionario COLMIL: "Con el nombre de Villa de Oropeza.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-057', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Con el nombre de Villa de Oropeza.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-058
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-058',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿A qué se conoce como Revolución de Chuquisaca?',
  'medio',
  121,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-058', 'A', 'José Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-058', 'B', 'Tratado de 1866', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-058', 'C', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-058', 'D', 'Se conoce al primer grito libertario del 25 de mayo de 1809.', true, 'Respuesta oficial del Solucionario COLMIL: "Se conoce al primer grito libertario del 25 de mayo de 1809.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-058', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se conoce al primer grito libertario del 25 de mayo de 1809.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-059
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-059',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuánto tiempo gobernó Pedro Blanco?',
  'medio',
  122,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-059', 'A', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-059', 'B', 'Gobernó 5 días.', true, 'Respuesta oficial del Solucionario COLMIL: "Gobernó 5 días.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-059', 'C', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-059', 'D', 'Andrés de Santa Cruz', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-059', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Gobernó 5 días.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-060
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-060',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿En qué consistía el Tratado de Petrópolis?',
  'medio',
  123,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-060', 'A', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-060', 'B', 'Santa Cruz, 24 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-060', 'C', 'Constitución Política del Estado de 2009', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-060', 'D', 'El tratado de Petrópolis consistía en que Bolivia cedía territorio a Br asil.', true, 'Respuesta oficial del Solucionario COLMIL: "El tratado de Petrópolis consistía en que Bolivia cedía territorio a Br asil.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-060', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El tratado de Petrópolis consistía en que Bolivia cedía territorio a Br asil.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-061
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-061',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuándo y cómo termina la Guerra del Pacífico?',
  'medio',
  124,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-061', 'A', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-061', 'B', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-061', 'C', 'República de Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-061', 'D', 'Termina el 20 de octubre de 1883.', true, 'Respuesta oficial del Solucionario COLMIL: "Termina el 20 de octubre de 1883.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-061', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Termina el 20 de octubre de 1883.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-062
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-062',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  '¿Mediante que decreto se instituye el Día de la Bandera?',
  'medio',
  125,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-062', 'A', 'El 17 de noviembre de 1825.', true, 'Respuesta oficial del Solucionario COLMIL: "El 17 de noviembre de 1825.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-062', 'B', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-062', 'C', 'Constitución Vitalicia de 1826', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-062', 'D', 'Chuquisaca, 6 de agosto de 1825', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-062', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 17 de noviembre de 1825.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-063
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-063',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué paso en la Batalla de Junín?',
  'medio',
  126,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-063', 'A', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-063', 'B', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-063', 'C', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-063', 'D', 'Simón Bolívar derroto al ejército esp añol en los campos de Junín.', true, 'Respuesta oficial del Solucionario COLMIL: "Simón Bolívar derroto al ejército esp añol en los campos de Junín.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-063', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Simón Bolívar derroto al ejército esp añol en los campos de Junín.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-064
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-064',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué son los Símbolos Nacionales?',
  'medio',
  127,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-064', 'A', 'Constitución Vitalicia de 1826', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-064', 'B', 'Potosí, 10 de noviembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-064', 'C', 'La bandera El escudo La escarapela El himno nacional La cantuta y El Patujú', true, 'Respuesta oficial del Solucionario COLMIL: "La bandera El escudo La escarapela El himno nacional La cantuta y El Patujú".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-064', 'D', 'Cochabamba, 14 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-064', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La bandera El escudo La escarapela El himno nacional La cantuta y El Patujú".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-065
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-065',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuándo y en qué gobierno fue creado el Departamento de La Paz?',
  'medio',
  128,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-065', 'A', 'Constitución Vitalicia de 1826', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-065', 'B', 'Batalla de Junín', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-065', 'C', 'Fue creado durante el gobierno de José Antonio de Sucre el 23 de enero de 1826.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue creado durante el gobierno de José Antonio de Sucre el 23 de enero de 1826.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-065', 'D', 'Hernando Siles', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-065', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue creado durante el gobierno de José Antonio de Sucre el 23 de enero de 1826.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-066
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-066',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuándo y en qué gobierno fue creado el Departamento de Potosí?',
  'medio',
  129,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-066', 'A', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-066', 'B', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-066', 'C', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-066', 'D', 'Fue creado durante el gobierno de José Antonio de Sucre el 23 de enero de 1826.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue creado durante el gobierno de José Antonio de Sucre el 23 de enero de 1826.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-066', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue creado durante el gobierno de José Antonio de Sucre el 23 de enero de 1826.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-067
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-067',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuándo se fundó la ciudad de Cobija y con qué nombre?',
  'medio',
  130,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-067', 'A', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-067', 'B', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-067', 'C', 'El 9 de marzo de 1906.', true, 'Respuesta oficial del Solucionario COLMIL: "El 9 de marzo de 1906.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-067', 'D', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-067', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 9 de marzo de 1906.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-068
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-068',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Dónde era la sede del Congreso Nacional desde 1825?',
  'medio',
  131,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-068', 'A', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-068', 'B', 'La sede era en la ciudad de Chuquisaca.', true, 'Respuesta oficial del Solucionario COLMIL: "La sede era en la ciudad de Chuquisaca.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-068', 'C', 'La Paz, 16 de julio de 1809', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-068', 'D', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-068', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La sede era en la ciudad de Chuquisaca.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-069
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-069',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué restos de la cultura Tiwanacota se tiene en la actualidad?',
  'medio',
  132,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-069', 'A', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-069', 'B', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-069', 'C', 'La puerta del sol, Los Monolitos, Ponce Benet, Fraile, Puna Purco, Kalasasaya, Chullpas.', true, 'Respuesta oficial del Solucionario COLMIL: "La puerta del sol, Los Monolitos, Ponce Benet, Fraile, Puna Purco, Kalasasaya, Chullpas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-069', 'D', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-069', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La puerta del sol, Los Monolitos, Ponce Benet, Fraile, Puna Purco, Kalasasaya, Chullpas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-070
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-070',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuáles eran los recursos que sustentaban la economía durante la Colonia y Republica?',
  'medio',
  133,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-070', 'A', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-070', 'B', 'Constitución Vitalicia de 1826', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-070', 'C', 'Cochabamba, 14 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-070', 'D', 'Los recursos eran La agricultura y La minería.', true, 'Respuesta oficial del Solucionario COLMIL: "Los recursos eran La agricultura y La minería.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-070', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los recursos eran La agricultura y La minería.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-071
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-071',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuándo fue creada la Real Audiencia de Charcas?',
  'medio',
  134,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-071', 'A', 'Fue creada la primera vez en 1561 y la segunda vez el 14 de abril de 1783.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue creada la primera vez en 1561 y la segunda vez el 14 de abril de 1783.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-071', 'B', 'Potosí, 10 de noviembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-071', 'C', 'Tratado de Paz y Amistad de 1904', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-071', 'D', 'República de Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-071', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue creada la primera vez en 1561 y la segunda vez el 14 de abril de 1783.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-072
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-072',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuándo y en qué gobierno se modificó el segundo Escudo nacional?',
  'medio',
  135,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-072', 'A', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-072', 'B', 'Batalla del Alto de la Alianza', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-072', 'C', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-072', 'D', 'El 25 de julio de 1826 en el gobierno se José Antonio de Sucre.', true, 'Respuesta oficial del Solucionario COLMIL: "El 25 de julio de 1826 en el gobierno se José Antonio de Sucre.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-072', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 25 de julio de 1826 en el gobierno se José Antonio de Sucre.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-073
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-073',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué artículo de la CPE: reconoce a la Wiphala como símbolo patrio?',
  'medio',
  136,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-073', 'A', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-073', 'B', 'Constitución Vitalicia de 1826', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-073', 'C', 'Reconoce el artículo 6 párrafo II de la Constitución Política del Estado.', true, 'Respuesta oficial del Solucionario COLMIL: "Reconoce el artículo 6 párrafo II de la Constitución Política del Estado.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-073', 'D', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-073', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Reconoce el artículo 6 párrafo II de la Constitución Política del Estado.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-074
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-074',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuál es el nombre de origen del Continente actualmente denominado América?',
  'medio',
  137,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-074', 'A', 'El nombre de origen Américo Bespucio.', true, 'Respuesta oficial del Solucionario COLMIL: "El nombre de origen Américo Bespucio.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-074', 'B', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-074', 'C', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-074', 'D', 'Germán Busch', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-074', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El nombre de origen Américo Bespucio.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-075
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-075',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuál es el significado de Abya Yala?',
  'medio',
  138,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-075', 'A', 'Significa el nombre dado a América por el pueblo cuna de Panamá y Colombia antes que llegue colon. (Significa TIERRA EN PLENA MADURES)', true, 'Respuesta oficial del Solucionario COLMIL: "Significa el nombre dado a América por el pueblo cuna de Panamá y Colombia antes que llegue colon. (Significa TIERRA EN PLENA MADURES)".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-075', 'B', 'Batalla de Junín', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-075', 'C', 'Potosí, 10 de noviembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-075', 'D', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-075', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Significa el nombre dado a América por el pueblo cuna de Panamá y Colombia antes que llegue colon. (Significa TIERRA EN PLENA MADURES)".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-076
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-076',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Los españoles llegan a América en 1492. ¿Qué año llegan los primeros conquistadores al territorio de lo que.',
  'medio',
  139,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-076', 'A', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-076', 'B', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-076', 'C', 'Llegan en noviembre de 1532.', true, 'Respuesta oficial del Solucionario COLMIL: "Llegan en noviembre de 1532.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-076', 'D', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-076', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Llegan en noviembre de 1532.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-077
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-077',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'En 1549 se dio un alzamiento indígena en Potosí contra los primeros asentamientos españoles. ¿Quién dirigió este levantamiento?',
  'medio',
  140,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-077', 'A', 'Batalla de Boquerón', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-077', 'B', 'Antonio José de Sucre', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-077', 'C', 'Dirigió Tomas Katari.', true, 'Respuesta oficial del Solucionario COLMIL: "Dirigió Tomas Katari.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-077', 'D', 'Virreinato del Perú', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-077', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Dirigió Tomas Katari.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-078
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-078',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién fue el Virrey Francisco de Toledo?',
  'medio',
  141,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-078', 'A', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-078', 'B', 'Cochabamba, 14 de septiembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-078', 'C', 'Fue el quinto Virrey del Perú conde de Oropeza.', true, 'Respuesta oficial del Solucionario COLMIL: "Fue el quinto Virrey del Perú conde de Oropeza.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-078', 'D', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-078', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue el quinto Virrey del Perú conde de Oropeza.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-079
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-079',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Qué es la mita?',
  'medio',
  142,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-079', 'A', 'Daniel Salamanca', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-079', 'B', 'Era una forma de trabajo obligatorio en las minas durante un año para todo hombre que cumplía los 18 años de edad.', true, 'Respuesta oficial del Solucionario COLMIL: "Era una forma de trabajo obligatorio en las minas durante un año para todo hombre que cumplía los 18 años de edad.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-079', 'C', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-079', 'D', 'Batalla de Ingavi', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-079', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Era una forma de trabajo obligatorio en las minas durante un año para todo hombre que cumplía los 18 años de edad.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-080
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-080',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién fue Tomas Katari?',
  'medio',
  143,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-080', 'A', 'Batalla del Alto de la Alianza', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-080', 'B', 'Constitución Vitalicia de 1826', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-080', 'C', 'Uno de los hermanos de Katari que intervinieron en los alzamientos indígenas.', true, 'Respuesta oficial del Solucionario COLMIL: "Uno de los hermanos de Katari que intervinieron en los alzamientos indígenas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-080', 'D', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-080', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Uno de los hermanos de Katari que intervinieron en los alzamientos indígenas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-081
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-081',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Cívica y Doctrina de Estado' LIMIT 1),
  'Tomas Katari inicia un levantamiento porque las autoridades españolas ignoran los derechos reconocidos por Virrey de las Provincias Unidas del Rio de La Plata. ¿Qué año y en qué lugar sucedió la insurgencia dirigida por Tomas Katari?',
  'medio',
  144,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-081', 'A', 'En Chayanta-Potosí en el año 1781.', true, 'Respuesta oficial del Solucionario COLMIL: "En Chayanta-Potosí en el año 1781.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-081', 'B', 'Tratado de 1874', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-081', 'C', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-081', 'D', 'Batalla de Junín', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-081', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En Chayanta-Potosí en el año 1781.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-082
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-082',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Tomas Katari fue detenido varias veces. Durante su segunda detención es liberado por un grupo indígena armado ¿Cuándo ocurrió esto?',
  'medio',
  145,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-082', 'A', 'Batalla del Alto de la Alianza', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-082', 'B', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-082', 'C', 'Nicolás y Dámaso Katari.', true, 'Respuesta oficial del Solucionario COLMIL: "Nicolás y Dámaso Katari.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-082', 'D', 'Real Audiencia de Charcas', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-082', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Nicolás y Dámaso Katari.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-083
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-083',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Quién fue Túpac Amaru?',
  'medio',
  146,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-083', 'A', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-083', 'B', 'Tratado de Petrópolis de 1903', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-083', 'C', 'José Gabriel Cóndor cancu, indígena que se sublevo contra los españoles en tinta cusco-Perú.', true, 'Respuesta oficial del Solucionario COLMIL: "José Gabriel Cóndor cancu, indígena que se sublevo contra los españoles en tinta cusco-Perú.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-083', 'D', 'Batalla del Alto de la Alianza', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-083', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "José Gabriel Cóndor cancu, indígena que se sublevo contra los españoles en tinta cusco-Perú.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-084
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-084',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  '¿Cuál es el nombre de ascendencia española de Túpac Amaru?',
  'medio',
  147,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-084', 'A', 'José Gabriel Cóndor Cancu.', true, 'Respuesta oficial del Solucionario COLMIL: "José Gabriel Cóndor Cancu.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-084', 'B', 'Batalla de Calama', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-084', 'C', 'Provincias Unidas del Río de la Plata', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-084', 'D', 'Manuel Isidoro Belzu', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-084', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "José Gabriel Cóndor Cancu.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-085
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-085',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Tomas Katari fue ejecutado por despeñamiento en la región de Chataquilla, cerca de la ciudad de La Plata, en la actualidad Sucre. ¿En qué fecha ocurrió la muerte del líder indígena?',
  'medio',
  148,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-085', 'A', 'Batalla de Aroma', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-085', 'B', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-085', 'C', 'Gualberto Villarroel', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-085', 'D', 'Lo mato el español Manuel Alvarez Villarroel de 1781', true, 'Respuesta oficial del Solucionario COLMIL: "Lo mato el español Manuel Alvarez Villarroel de 1781".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-085', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Lo mato el español Manuel Alvarez Villarroel de 1781".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-086
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-086',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'Habiendo ejecutado a tomas Katari, sus captores son atacados y todos son ejecutados por los indígenas. En este hecho es que se escucha una consigna que demuestra que estos levantamientos estaban conectados con los de Túpac Amaru. ¿Cuál fue la consigna exclamada?',
  'medio',
  149,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-086', 'A', 'Batalla de Ayacucho', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-086', 'B', 'Potosí, 10 de noviembre de 1810', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-086', 'C', 'La consigna exclamada fue “Volveremos y seremos millones”.', true, 'Respuesta oficial del Solucionario COLMIL: "La consigna exclamada fue “Volveremos y seremos millones”.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-086', 'D', 'Simón Bolívar', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-086', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La consigna exclamada fue “Volveremos y seremos millones”.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

-- Pregunta: COLMIL-HIS-087
INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)
VALUES (
  'COLMIL-HIS-087',
  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = 'HIS-CIV' AND t.nombre = 'Historia de Bolivia y Universal' LIMIT 1),
  'A la muerte de Tomas Katari, ¿Qué rol desempeñaron los hermanos Dámaso y Nicolás Katari?',
  'medio',
  150,
  TRUE
)
ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-087', 'A', 'Oruro, 10 de febrero de 1781', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-087', 'B', 'Víctor Paz Estenssoro', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-087', 'C', 'Adolfo Ballivián', false, NULL)
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)
VALUES ('COLMIL-HIS-087', 'D', 'Los hermanos Dámaso continuaron con los levantamientos indígenas.', true, 'Respuesta oficial del Solucionario COLMIL: "Los hermanos Dámaso continuaron con los levantamientos indígenas.".')
ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;
INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
VALUES ('COLMIL-HIS-087', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los hermanos Dámaso continuaron con los levantamientos indígenas.".')
ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;
