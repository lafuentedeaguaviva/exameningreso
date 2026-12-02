-- ============================================================================
-- PARTE 1 de 6: Preguntas COLMIL (160 reactivos: 1 al 160)
-- ============================================================================

DO $$
BEGIN

-- Asegurar Tema: Fundación de la República (1825)
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_fundaci_n_de_la_rep_blica__1825', 'area_historia_civica_colmil', 'Fundación de la República (1825)')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-HIS-001
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-HIS-001', 'colmil', 'tema_colmil_fundaci_n_de_la_rep_blica__1825', '¿En qué lugar y fecha se firmó solemnemente el Acta de la Independencia de las Provincias del Alto Perú que dio nacimiento a Bolivia? (Ejemplo Oficial Guía Pág. 67)', 'Media', 1)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-HIS-001', '🍎 Piensa con manzanas: En Fundación de la República (1825), identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La Asamblea Deliberante convocada por el Gran Mariscal de Ayacucho Antonio José de Sucre proclamó la independencia de las provincias altoperuanas en la ciudad de Chuquisaca el 6 de agosto de 1825.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-001-OP-A', 'MIL-HIS-001', 'A', 'Chuquisaca, 6 de agosto de 1825', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-001-OP-B', 'MIL-HIS-001', 'B', 'Chuquisaca, 6 de agosto de 1809', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-001-OP-C', 'MIL-HIS-001', 'C', 'La Paz, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-001-OP-D', 'MIL-HIS-001', 'D', 'Chuquisaca, 17 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Periodo Prehispánico: Tiwanaku
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_periodo_prehisp_nico__tiwanaku', 'area_historia_civica_colmil', 'Periodo Prehispánico: Tiwanaku')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-HIS-002
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-HIS-002', 'colmil', 'tema_colmil_periodo_prehisp_nico__tiwanaku', 'En la historia prehispánica de Bolivia, la civilización de Tiwanaku tuvo su mayor apogeo y expansión imperial en el Altiplano durante el periodo:', 'Media', 2)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-HIS-002', '🍎 Piensa con manzanas: En Periodo Prehispánico: Tiwanaku, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Tiwanaku floreció como un estado teocrático e imperial con monumental arquitectura megalítica (Akapana, Kalasasaya, Puerta del Sol) y avanzado control vertical de pisos ecológicos en su fase clásica y expansiva.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-002-OP-A', 'MIL-HIS-002', 'A', 'Periodo Clásico y Expansivo (Horizonte Medio, aprox. 400 - 1100 d.C.)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-002-OP-B', 'MIL-HIS-002', 'B', 'Periodo Formativo Temprano (1500 a.C.)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-002-OP-C', 'MIL-HIS-002', 'C', 'Invasión Incaica del siglo XV', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-002-OP-D', 'MIL-HIS-002', 'D', 'Periodo Colonial del siglo XVI', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Pueblos del Oriente y Señoríos Aymaras
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_pueblos_del_oriente_y_se_or_os_aymaras', 'area_historia_civica_colmil', 'Pueblos del Oriente y Señoríos Aymaras')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-HIS-003
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-HIS-003', 'colmil', 'tema_colmil_pueblos_del_oriente_y_se_or_os_aymaras', 'Antes de la conquista española, la región del Altiplano y valles circundantes al lago Titicaca quedó articulada políticamente como parte del Imperio Inca bajo la provincia o suyo denominado:', 'Media', 3)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-HIS-003', '🍎 Piensa con manzanas: En Pueblos del Oriente y Señoríos Aymaras, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El Collasuyo era el cuadrante meridional del Tawantinsuyo, habitado originariamente por los reinos o señoríos aymaras (Collas, Lupacas, Pacajes, Charcas, Chichas, etc.).')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-003-OP-A', 'MIL-HIS-003', 'A', 'Collasuyo', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-003-OP-B', 'MIL-HIS-003', 'B', 'Chinchaysuyo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-003-OP-C', 'MIL-HIS-003', 'C', 'Antisuyo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-003-OP-D', 'MIL-HIS-003', 'D', 'Contisuyo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Independencia: El Silogismo Altoperuano
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_independencia__el_silogismo_altoperuan', 'area_historia_civica_colmil', 'Independencia: El Silogismo Altoperuano')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-HIS-004
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-HIS-004', 'colmil', 'tema_colmil_independencia__el_silogismo_altoperuan', 'En el proceso de la Independencia (1808-1809), ¿en qué consistió el célebre "Silogismo de Charcas" formulado por los doctores de la Universidad San Francisco Xavier?', 'Media', 4)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-HIS-004', '🍎 Piensa con manzanas: En Independencia: El Silogismo Altoperuano, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El silogismo de Charcas sostenía la tesis de que el pacto colonial era con el monarca y no con la nación española; prisionero el rey legítimo, el pueblo reasumía legítimamente el poder soberano.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-004-OP-A', 'MIL-HIS-004', 'A', '"La corona de España recae en el Rey; estando Fernando VII cautivo de Napoleón, la soberanía revierte legalmente a los pueblos americanos."', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-004-OP-B', 'MIL-HIS-004', 'B', '"El Alto Perú debe unirse incondicionalmente al Virreinato del Río de la Plata."', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-004-OP-C', 'MIL-HIS-004', 'C', '"La única autoridad legítima en América es la Junta Suprema Central de Sevilla."', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-004-OP-D', 'MIL-HIS-004', 'D', '"Las provincias deben someterse a la regencia de la infanta Carlota Joaquina de Borbón."', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: La Guerra de Guerrillas y Republiquetas
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_la_guerra_de_guerrillas_y_republiqueta', 'area_historia_civica_colmil', 'La Guerra de Guerrillas y Republiquetas')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-HIS-005
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-HIS-005', 'colmil', 'tema_colmil_la_guerra_de_guerrillas_y_republiqueta', 'Durante los quince años de guerra emancipadora (1809-1825), ¿quiénes comandaron la combativa Republiqueta de La Laguna en los valles de Tomina y Chuquisaca?', 'Media', 5)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-HIS-005', '🍎 Piensa con manzanas: En La Guerra de Guerrillas y Republiquetas, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Los esposos Manuel Ascencio Padilla y la heroína Juana Azurduy lideraron la Republiqueta de La Laguna, sosteniendo la resistencia patriota frente a las ofensivas realistas del virreinato peruano.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-005-OP-A', 'MIL-HIS-005', 'A', 'Manuel Ascencio Padilla y Juana Azurduy de Padilla', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-005-OP-B', 'MIL-HIS-005', 'B', 'Ignacio Warnes y José Manuel Mercado', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-005-OP-C', 'MIL-HIS-005', 'C', 'José Miguel Lanza', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-005-OP-D', 'MIL-HIS-005', 'D', 'Vicente Camargo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Consolidación de la República (1829-1839)
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_consolidaci_n_de_la_rep_blica__1829_18', 'area_historia_civica_colmil', 'Consolidación de la República (1829-1839)')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-HIS-006
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-HIS-006', 'colmil', 'tema_colmil_consolidaci_n_de_la_rep_blica__1829_18', 'Bajo la presidencia del Mcal. Andrés de Santa Cruz (1829-1839), Bolivia alcanzó una etapa de orden institucional, hacienda pública estable y proyección geopolítica con la creación de:', 'Media', 6)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-HIS-006', '🍎 Piensa con manzanas: En Consolidación de la República (1829-1839), identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Andrés de Santa Cruz promulgó los Códigos Cruceños, ordenó el ejército y fundó la Confederación Perú-Boliviana (1836-1839), integrando los Estados Nor-Peruano, Sud-Peruano y Bolivia.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-006-OP-A', 'MIL-HIS-006', 'A', 'La Confederación Perú-Boliviana', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-006-OP-B', 'MIL-HIS-006', 'B', 'La Gran Colombia', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-006-OP-C', 'MIL-HIS-006', 'C', 'El Virreinato de Buenos Aires', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-006-OP-D', 'MIL-HIS-006', 'D', 'La Federación de los Andes', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Defensa de la Soberanía: Batalla de Ingavi (1841)
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_defensa_de_la_soberan_a__batalla_de_in', 'area_historia_civica_colmil', 'Defensa de la Soberanía: Batalla de Ingavi (1841)')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-HIS-007
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-HIS-007', 'colmil', 'tema_colmil_defensa_de_la_soberan_a__batalla_de_in', '¿En qué batalla el general José Ballivián derrotó al ejército invasor peruano del general Agustín Gamarra, consolidando definitivamente la independencia y soberanía de Bolivia?', 'Media', 7)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-HIS-007', '🍎 Piensa con manzanas: En Defensa de la Soberanía: Batalla de Ingavi (1841), identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El 18 de noviembre de 1841 en los campos de Ingavi (Viacha), las tropas bolivianas bajo el mando de José Ballivián derrotaron al invasor Gamarra, sellando para siempre la soberanía patria.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-007-OP-A', 'MIL-HIS-007', 'A', 'Batalla de Ingavi (18 de noviembre de 1841)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-007-OP-B', 'MIL-HIS-007', 'B', 'Batalla de Yanacocha', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-007-OP-C', 'MIL-HIS-007', 'C', 'Batalla de Socabaya', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-007-OP-D', 'MIL-HIS-007', 'D', 'Batalla de Aroma', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Guerra del Pacífico (1879)
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_guerra_del_pac_fico__1879', 'area_historia_civica_colmil', 'Guerra del Pacífico (1879)')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-HIS-008
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-HIS-008', 'colmil', 'tema_colmil_guerra_del_pac_fico__1879', 'Durante la invasión chilena al Litoral boliviano el 23 de marzo de 1879, ¿en qué puente del río Loa se inmoló el héroe Eduardo Abaroa Hidalgo?', 'Media', 8)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-HIS-008', '🍎 Piensa con manzanas: En Guerra del Pacífico (1879), identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Eduardo Abaroa, al mando de un grupo de civiles y rifleros, defendió con su vida el paso del Vado del Topáter en Calama con su célebre respuesta: "¡¿Rendirme yo?! ¡Que se rinda su abuela, carajo!".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-008-OP-A', 'MIL-HIS-008', 'A', 'Puente del Topáter (Calama)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-008-OP-B', 'MIL-HIS-008', 'B', 'Paso de Tambillo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-008-OP-C', 'MIL-HIS-008', 'C', 'Puente de Tocoa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-008-OP-D', 'MIL-HIS-008', 'D', 'Paso de Canchas Blancas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Guerra del Acre y Batalla de Bahía (1902)
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_guerra_del_acre_y_batalla_de_bah_a__19', 'area_historia_civica_colmil', 'Guerra del Acre y Batalla de Bahía (1902)')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-HIS-009
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-HIS-009', 'colmil', 'tema_colmil_guerra_del_acre_y_batalla_de_bah_a__19', 'En la Guerra del Acre contra los filibusteros brasileños, ¿qué indígena tacana del Batallón Porvenir es recordado como héroe nacional por incendiar las trincheras enemigas con una flecha incendiaria en la Batalla de Bahía?', 'Media', 9)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-HIS-009', '🍎 Piensa con manzanas: En Guerra del Acre y Batalla de Bahía (1902), identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El 11 de octubre de 1902, en la Batalla de Bahía (actual Cobija), el siringuero e indígena tacana Bruno Racua disparó una flecha con pólvora que prendió fuego a los barracones y pertrechos de los invasores.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-009-OP-A', 'MIL-HIS-009', 'A', 'Bruno Racua', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-009-OP-B', 'MIL-HIS-009', 'B', 'Santos Pariamo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-009-OP-C', 'MIL-HIS-009', 'C', 'Plácido de Castro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-009-OP-D', 'MIL-HIS-009', 'D', 'José Manuel Pando', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Guerra del Chaco: Boquerón (1932)
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_guerra_del_chaco__boquer_n__1932', 'area_historia_civica_colmil', 'Guerra del Chaco: Boquerón (1932)')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-HIS-010
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-HIS-010', 'colmil', 'tema_colmil_guerra_del_chaco__boquer_n__1932', 'En la epopeya de Boquerón (septiembre de 1932), ¿qué teniente coronel boliviano comandó la defensa heroica de los 619 soldados sitiados frente a más de 12.000 enemigos?', 'Media', 10)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-HIS-010', '🍎 Piensa con manzanas: En Guerra del Chaco: Boquerón (1932), identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El Tcnl. Manuel Marzana resistió durante 20 días sin agua, munición ni relevo el asedio en Boquerón, ganando el respeto y la admiración internacional por el valor del soldado boliviano.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-010-OP-A', 'MIL-HIS-010', 'A', 'Tcnl. Manuel Marzana', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-010-OP-B', 'MIL-HIS-010', 'B', 'Cnl. Enrique Peñaranda', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-010-OP-C', 'MIL-HIS-010', 'C', 'Gral. Hans Kundt', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-010-OP-D', 'MIL-HIS-010', 'D', 'My. Bernardino Bilbao Rioja', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Historia Universal: Primera y Segunda Guerra Mundial
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_historia_universal__primera_y_segunda_', 'area_historia_civica_colmil', 'Historia Universal: Primera y Segunda Guerra Mundial')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-HIS-011
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-HIS-011', 'colmil', 'tema_colmil_historia_universal__primera_y_segunda_', '¿Cuál fue el hecho detonante o casus belli que precipitó el estallido de la Primera Guerra Mundial en junio de 1914?', 'Media', 11)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-HIS-011', '🍎 Piensa con manzanas: En Historia Universal: Primera y Segunda Guerra Mundial, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El atentado de Sarajevo el 28 de junio de 1914 activó la red de alianzas secretas de las potencias europeas, desatando la Gran Guerra (1914-1918).')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-011-OP-A', 'MIL-HIS-011', 'A', 'El asesinato del archiduque Francisco Fernando de Austria en Sarajevo por Gavrilo Princip', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-011-OP-B', 'MIL-HIS-011', 'B', 'La invasión nazi a Polonia', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-011-OP-C', 'MIL-HIS-011', 'C', 'El bombardeo de Pearl Harbor', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-011-OP-D', 'MIL-HIS-011', 'D', 'La Revolución Rusa de Octubre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Historia Universal: La Guerra Fría
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_historia_universal__la_guerra_fr_a', 'area_historia_civica_colmil', 'Historia Universal: La Guerra Fría')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-HIS-012
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-HIS-012', 'colmil', 'tema_colmil_historia_universal__la_guerra_fr_a', 'Se denomina "Guerra Fría" (1947-1991) al periodo de confrontación ideológica, militar, tecnológica y geopolítica que polarizó al mundo entre:', 'Media', 12)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-HIS-012', '🍎 Piensa con manzanas: En Historia Universal: La Guerra Fría, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La Guerra Fría fue la disputa bipolar por la hegemonía mundial entre las dos superpotencias nucleares surgidas de la posguerra, culminando con la disolución de la URSS en 1991.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-012-OP-A', 'MIL-HIS-012', 'A', 'Estados Unidos (bloque capitalista - OTAN) y la Unión Soviética (bloque socialista - Pacto de Varsovia)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-012-OP-B', 'MIL-HIS-012', 'B', 'El Imperio Británico y Francia', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-012-OP-C', 'MIL-HIS-012', 'C', 'Alemania y Japón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-012-OP-D', 'MIL-HIS-012', 'D', 'China Imperial y la Santa Alianza', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Misión Constitucional de las Fuerzas Armadas
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_misi_n_constitucional_de_las_fuerzas_a', 'area_historia_civica_colmil', 'Misión Constitucional de las Fuerzas Armadas')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-HIS-013
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-HIS-013', 'colmil', 'tema_colmil_misi_n_constitucional_de_las_fuerzas_a', 'De acuerdo al Artículo 244 de la Constitución Política del Estado de Bolivia, las Fuerzas Armadas tienen por misión fundamental:', 'Media', 13)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-HIS-013', '🍎 Piensa con manzanas: En Misión Constitucional de las Fuerzas Armadas, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El Art. 244 de la CPE establece expresamente las funciones tutelares, patrióticas y de defensa de la soberanía nacional encomendadas a las FF.AA.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-013-OP-A', 'MIL-HIS-013', 'A', 'Defender y conservar la independencia, seguridad y estabilidad del Estado, su honor y la soberanía del país; asegurar el imperio de la Constitución y garantizar la estabilidad del gobierno legalmente constituido.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-013-OP-B', 'MIL-HIS-013', 'B', 'Intervenir en deliberaciones políticas partidarias en periodos electorales.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-013-OP-C', 'MIL-HIS-013', 'C', 'Administrar la justicia penal y comercial de los juzgados ordinarios.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-013-OP-D', 'MIL-HIS-013', 'D', 'Fijar los aranceles de importación y el presupuesto general de la nación.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Símbolos Patrios del Estado
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_s_mbolos_patrios_del_estado', 'area_historia_civica_colmil', 'Símbolos Patrios del Estado')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-HIS-014
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-HIS-014', 'colmil', 'tema_colmil_s_mbolos_patrios_del_estado', '¿Cuáles son los símbolos del Estado Plurinacional de Bolivia reconocidos taxativamente en el Artículo 6 (parágrafo II) de la Constitución?', 'Media', 14)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-HIS-014', '🍎 Piensa con manzanas: En Símbolos Patrios del Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El Artículo 6.II de la CPE define con exactitud los 7 símbolos patrios oficiales del Estado boliviano.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-014-OP-A', 'MIL-HIS-014', 'A', 'La bandera tricolor rojo, amarillo y verde; el himno boliviano; el escudo de armas; la wiphala; la escarapela; la flor de la kantuta y la flor del patujú.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-014-OP-B', 'MIL-HIS-014', 'B', 'Únicamente el Escudo de Armas y la Bandera Nacional.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-014-OP-C', 'MIL-HIS-014', 'C', 'La Puerta del Sol y el Cerro Rico de Potosí.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-HIS-014-OP-D', 'MIL-HIS-014', 'D', 'El Cóndor Andino y el Árbol del Pan.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Geografía y Fronteras
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_geograf_a_y_fronteras', 'area_geografia_colmil', 'Geografía y Fronteras')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-GEO-001
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-GEO-001', 'colmil', 'tema_colmil_geograf_a_y_fronteras', '¿Con qué superficie territorial total nació Bolivia a la vida independiente en 1825 y cuál es su extensión territorial actual? (Guía de Admisión)', 'Media', 15)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-GEO-001', '🍎 Piensa con manzanas: En Geografía y Fronteras, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Bolivia nació en 1825 con 2.363.769 km² bajo el principio del Uti Possidetis Juris de 1810 y actualmente posee una extensión territorial de 1.098.581 km² tras diversas cesiones limítrofes.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-001-OP-A', 'MIL-GEO-001', 'A', 'Nació con 2.363.769 km² y su superficie actual es de 1.098.581 km²', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-001-OP-B', 'MIL-GEO-001', 'B', 'Nació con 1.500.000 km² y su superficie actual es de 1.000.000 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-001-OP-C', 'MIL-GEO-001', 'C', 'Nació con 3.000.000 km² y su superficie actual es de 1.200.000 km²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-001-OP-D', 'MIL-GEO-001', 'D', 'Nació con 1.098.581 km² y no sufrió modificaciones limítrofes', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Cuencas Hidrográficas de Bolivia
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_cuencas_hidrogr_ficas_de_bolivia', 'area_geografia_colmil', 'Cuencas Hidrográficas de Bolivia')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-GEO-002
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-GEO-002', 'colmil', 'tema_colmil_cuencas_hidrogr_ficas_de_bolivia', '¿Cuáles son las tres grandes cuencas hidrográficas en las que se divide el territorio boliviano?', 'Media', 16)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-GEO-002', '🍎 Piensa con manzanas: En Cuencas Hidrográficas de Bolivia, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El territorio boliviano vierte sus aguas en tres macrocuencas: la del Amazonas (66% del territorio), la del Plata (21%) y la Cuenca Endorreica o Lacustre del Altiplano (13%).')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-002-OP-A', 'MIL-GEO-002', 'A', 'Cuenca del Amazonas (Norte), Cuenca del Plata (Sur) y Cuenca Cerrada o Endorreica (Altiplano)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-002-OP-B', 'MIL-GEO-002', 'B', 'Cuenca del Pacífico, Cuenca del Atlántico y Cuenca del Orinoco', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-002-OP-C', 'MIL-GEO-002', 'C', 'Cuenca del Desaguadero, Cuenca del Pilcomayo y Cuenca del Bermejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-002-OP-D', 'MIL-GEO-002', 'D', 'Cuenca Oriental, Cuenca Occidental y Cuenca del Chaco', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Orografía Nacional
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_orograf_a_nacional', 'area_geografia_colmil', 'Orografía Nacional')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-GEO-003
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-GEO-003', 'colmil', 'tema_colmil_orograf_a_nacional', '¿Cuál es la cumbre o elevación orográfica más alta del territorio boliviano y en qué departamento se ubica?', 'Media', 17)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-GEO-003', '🍎 Piensa con manzanas: En Orografía Nacional, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El nevado Sajama, ubicado en la Cordillera Occidental en la provincia Sajama de Oruro, es un estratovolcán extinto y la mayor altitud de Bolivia con 6.542 metros sobre el nivel del mar.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-003-OP-A', 'MIL-GEO-003', 'A', 'Nevado Sajama (6.542 m s.n.m.), en el departamento de Oruro', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-003-OP-B', 'MIL-GEO-003', 'B', 'Nevado Illimani (6.462 m s.n.m.), en el departamento de La Paz', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-003-OP-C', 'MIL-GEO-003', 'C', 'Cerro Rico (4.824 m s.n.m.), en el departamento de Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-003-OP-D', 'MIL-GEO-003', 'D', 'Nevado Huayna Potosí (6.088 m s.n.m.), en el departamento de Cochabamba', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Geografía de Chuquisaca
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_geograf_a_de_chuquisaca', 'area_geografia_colmil', 'Geografía de Chuquisaca')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-GEO-004
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-GEO-004', 'colmil', 'tema_colmil_geograf_a_de_chuquisaca', 'En la geografía física del departamento de Chuquisaca, la capital constitucional Sucre se asienta en los valles interandinos sobre la cabecera de la cuenca del:', 'Media', 18)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-GEO-004', '🍎 Piensa con manzanas: En Geografía de Chuquisaca, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Chuquisaca drena principalmente hacia el Río Grande y hacia el Pilcomayo; el valle de Sucre es surcado por la subcuenca del Cachimayo que alimenta al sistema del Río de la Plata.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-004-OP-A', 'MIL-GEO-004', 'A', 'Río Cachimayo (afluente de la Cuenca del Plata vía Río Pilcomayo)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-004-OP-B', 'MIL-GEO-004', 'B', 'Río Mamoré (Cuenca del Amazonas)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-004-OP-C', 'MIL-GEO-004', 'C', 'Río Desaguadero (Cuenca Lacustre)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-004-OP-D', 'MIL-GEO-004', 'D', 'Río Beni (Cuenca del Norte)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Geografía de Potosí
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_geograf_a_de_potos', 'area_geografia_colmil', 'Geografía de Potosí')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-GEO-005
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-GEO-005', 'colmil', 'tema_colmil_geograf_a_de_potos', '¿Cuál es el salar continuo y alto más grande del planeta ubicado en el sudoeste del departamento de Potosí?', 'Media', 19)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-GEO-005', '🍎 Piensa con manzanas: En Geografía de Potosí, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El Salar de Uyuni en Potosí tiene aproximadamente 10.582 km² y contiene la mayor reserva mundial de salmueras de litio, magnesio y boro.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-005-OP-A', 'MIL-GEO-005', 'A', 'Salar de Uyuni (con más de 10.500 km² de costra salina y reservas estratégicas de litio)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-005-OP-B', 'MIL-GEO-005', 'B', 'Salar de Coipasa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-005-OP-C', 'MIL-GEO-005', 'C', 'Salar de Atacama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-005-OP-D', 'MIL-GEO-005', 'D', 'Salar de Chiguana', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Geografía de Santa Cruz
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_geograf_a_de_santa_cruz', 'area_geografia_colmil', 'Geografía de Santa Cruz')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-GEO-006
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-GEO-006', 'colmil', 'tema_colmil_geograf_a_de_santa_cruz', 'El departamento de Santa Cruz es el más extenso de Bolivia. ¿Cuáles son sus dos provincias biogeográficas y fisiográficas dominantes?', 'Media', 20)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-GEO-006', '🍎 Piensa con manzanas: En Geografía de Santa Cruz, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Santa Cruz abarca 370.621 km² y se caracteriza morfológicamente por las llanuras aluviales de inundación y las serranías cristalinas del Escudo Precámbrico en la Chiquitanía.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-006-OP-A', 'MIL-GEO-006', 'A', 'La Llanura Chaco-Beniana y el Escudo Precámbrico Brasileño (Chiquitanía)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-006-OP-B', 'MIL-GEO-006', 'B', 'La Puna Árida y los Valles Mesotérmicos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-006-OP-C', 'MIL-GEO-006', 'C', 'El Macizo Andino y la Cordillera Real', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-006-OP-D', 'MIL-GEO-006', 'D', 'La Selva de Yungas y el Lago Poopó', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Geografía de Cochabamba
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_geograf_a_de_cochabamba', 'area_geografia_colmil', 'Geografía de Cochabamba')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-GEO-007
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-GEO-007', 'colmil', 'tema_colmil_geograf_a_de_cochabamba', '¿Cómo se denomina la imponente cordillera que delimita el valle central de Cochabamba por el norte y noroeste?', 'Media', 21)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-GEO-007', '🍎 Piensa con manzanas: En Geografía de Cochabamba, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La Cordillera del Tunari bordea el valle cochabambino culminando en el Pico Tunari (5.035 m s.n.m.), fuente vital de recarga hídrica del departamento.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-007-OP-A', 'MIL-GEO-007', 'A', 'Cordillera del Tunari', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-007-OP-B', 'MIL-GEO-007', 'B', 'Cordillera de Apolobamba', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-007-OP-C', 'MIL-GEO-007', 'C', 'Serranía de San Simón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-007-OP-D', 'MIL-GEO-007', 'D', 'Cordillera de los Frailes', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Geografía de Tarija
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_geograf_a_de_tarija', 'area_geografia_colmil', 'Geografía de Tarija')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-GEO-008
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-GEO-008', 'colmil', 'tema_colmil_geograf_a_de_tarija', 'En la geografía económica y energética de Tarija, ¿en qué provincia fisiográfica y geográfica se concentran los megacampos gasíferos de San Alberto y Margarita?', 'Media', 22)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-GEO-008', '🍎 Piensa con manzanas: En Geografía de Tarija, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Los mayores yacimientos hidrocarburíferos de Tarija se encuentran alineados en las estructuras plegadas del Subandino y pie de monte chaqueño.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-008-OP-A', 'MIL-GEO-008', 'A', 'La faja Subandina del Gran Chaco (Serranías de Aguaragüe y Caipipendi)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-008-OP-B', 'MIL-GEO-008', 'B', 'El Valle Central de San Lorenzo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-008-OP-C', 'MIL-GEO-008', 'C', 'La Cordillera de Sama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-008-OP-D', 'MIL-GEO-008', 'D', 'El Altiplano de Yunchará', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Geografía de Beni y Pando
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_geograf_a_de_beni_y_pando', 'area_geografia_colmil', 'Geografía de Beni y Pando')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-GEO-009
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-GEO-009', 'colmil', 'tema_colmil_geograf_a_de_beni_y_pando', 'El departamento de Pando se caracteriza por su clima cálido y selva húmeda tropical. ¿Qué dos grandes ríos internacionales sirven de límite natural con Brasil?', 'Media', 23)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-GEO-009', '🍎 Piensa con manzanas: En Geografía de Beni y Pando, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El departamento de Pando tiene como fronteras fluviales con el Estado del Acre y Rondonia (Brasil) a los ríos Acre y Abuná, convergiendo más al este en el Madera.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-009-OP-A', 'MIL-GEO-009', 'A', 'Río Acre (norte) y Río Abuná (noreste)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-009-OP-B', 'MIL-GEO-009', 'B', 'Río Paraguay y Río Pilcomayo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-009-OP-C', 'MIL-GEO-009', 'C', 'Río Guaporé y Río Iténez', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-009-OP-D', 'MIL-GEO-009', 'D', 'Río Mauri y Río Lauca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Geografía Universal y Continentes
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_geograf_a_universal_y_continentes', 'area_geografia_colmil', 'Geografía Universal y Continentes')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-GEO-010
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-GEO-010', 'colmil', 'tema_colmil_geograf_a_universal_y_continentes', 'En Geografía Universal (Contenido Mínimo Oficial), ¿cuál es el océano más extenso y profundo del planeta?', 'Media', 24)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-GEO-010', '🍎 Piensa con manzanas: En Geografía Universal y Continentes, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El océano Pacífico supera en área a toda la superficie terrestre emergida reunida y su punto de mayor profundidad es la Fosa de las Marianas (aprox. 11.034 metros).')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-010-OP-A', 'MIL-GEO-010', 'A', 'Océano Pacífico (cubre más de 165 millones de km² y alberga la Fosa de las Marianas)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-010-OP-B', 'MIL-GEO-010', 'B', 'Océano Atlántico', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-010-OP-C', 'MIL-GEO-010', 'C', 'Océano Índico', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-010-OP-D', 'MIL-GEO-010', 'D', 'Océano Glacial Ártico', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta MIL-GEO-011
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-GEO-011', 'colmil', 'tema_colmil_geograf_a_y_fronteras', '¿Cuál es el país vecino con el cual Bolivia comparte su frontera terrestre y fluvial más extensa?', 'Media', 25)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-GEO-011', '🍎 Piensa con manzanas: En Geografía y Fronteras, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Bolivia comparte con la República Federativa del Brasil un perímetro limítrofe de 3.423 kilómetros, consolidado por los tratados de 1867 y de Petrópolis de 1903.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-011-OP-A', 'MIL-GEO-011', 'A', 'Brasil (3.423 km de límite internacional)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-011-OP-B', 'MIL-GEO-011', 'B', 'Perú (1.071 km)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-011-OP-C', 'MIL-GEO-011', 'C', 'Argentina (832 km)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-011-OP-D', 'MIL-GEO-011', 'D', 'Paraguay (750 km)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Geografía de Oruro y Lagos
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_geograf_a_de_oruro_y_lagos', 'area_geografia_colmil', 'Geografía de Oruro y Lagos')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-GEO-012
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-GEO-012', 'colmil', 'tema_colmil_geograf_a_de_oruro_y_lagos', 'El Lago Poopó, receptor histórico de las aguas del Lago Titicaca a través del río Desaguadero, se ubica enteramente en el departamento de:', 'Media', 26)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-GEO-012', '🍎 Piensa con manzanas: En Geografía de Oruro y Lagos, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El Lago Poopó se localiza en la cuenca endorreica del departamento de Oruro a una altitud aproximada de 3.686 m s.n.m.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-012-OP-A', 'MIL-GEO-012', 'A', 'Oruro', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-012-OP-B', 'MIL-GEO-012', 'B', 'La Paz', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-012-OP-C', 'MIL-GEO-012', 'C', 'Potosí', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-GEO-012-OP-D', 'MIL-GEO-012', 'D', 'Cochabamba', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Vectores: Método del Paralelogramo
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_vectores__m_todo_del_paralelogramo', 'area_fisica_colmil', 'Vectores: Método del Paralelogramo')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-FIS-001
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-FIS-001', 'colmil', 'tema_colmil_vectores__m_todo_del_paralelogramo', 'Dos fuerzas coplanares de 6 N y 8 N forman un ángulo perpendicular de 90° entre sí. Aplicando el método del paralelogramo, ¿cuál es el módulo de la fuerza resultante R?', 'Media', 27)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-FIS-001', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Por el teorema de Pitágoras derivado de la ley del paralelogramo para θ = 90°: R = √(6² + 8²) = √(36 + 64) = √100 = 10 N.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-001-OP-A', 'MIL-FIS-001', 'A', '10 N', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-001-OP-B', 'MIL-FIS-001', 'B', '14 N', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-001-OP-C', 'MIL-FIS-001', 'C', '2 N', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-001-OP-D', 'MIL-FIS-001', 'D', '48 N', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Vectores Unitarios y Descomposición
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_vectores_unitarios_y_descomposici_n', 'area_fisica_colmil', 'Vectores Unitarios y Descomposición')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-FIS-002
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-FIS-002', 'colmil', 'tema_colmil_vectores_unitarios_y_descomposici_n', 'Un vector A tiene componentes rectangulares A = 3i - 4j. ¿Cuál es su vector unitario u_A en la misma dirección?', 'Media', 28)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-FIS-002', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El módulo del vector es |A| = √(3² + (-4)²) = √25 = 5. El vector unitario es el vector dividido entre su módulo: u_A = (3/5)i - (4/5)j.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-002-OP-A', 'MIL-FIS-002', 'A', 'u_A = (3/5)i - (4/5)j', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-002-OP-B', 'MIL-FIS-002', 'B', 'u_A = 3i + 4j', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-002-OP-C', 'MIL-FIS-002', 'C', 'u_A = (1/5)i - (1/5)j', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-002-OP-D', 'MIL-FIS-002', 'D', 'u_A = 5i - 5j', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Cinemática: MRUV
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_cinem_tica__mruv', 'area_fisica_colmil', 'Cinemática: MRUV')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-FIS-003
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-FIS-003', 'colmil', 'tema_colmil_cinem_tica__mruv', 'Un vehículo blindado del ejército parte del reposo y acelera uniformemente a razón constante de 4 m/s² durante 5 segundos. ¿Qué distancia total recorre en dicho lapso?', 'Media', 29)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-FIS-003', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Partiendo del reposo (v₀ = 0), la ecuación de posición del MRUV es d = (1/2) * a * t² = (1/2) * (4 m/s²) * (5 s)² = 2 * 25 = 50 m.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-003-OP-A', 'MIL-FIS-003', 'A', '50 metros', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-003-OP-B', 'MIL-FIS-003', 'B', '20 metros', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-003-OP-C', 'MIL-FIS-003', 'C', '100 metros', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-003-OP-D', 'MIL-FIS-003', 'D', '40 metros', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Cinemática: Caída Libre de Cuerpos
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_cinem_tica__ca_da_libre_de_cuerpos', 'area_fisica_colmil', 'Cinemática: Caída Libre de Cuerpos')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-FIS-004
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-FIS-004', 'colmil', 'tema_colmil_cinem_tica__ca_da_libre_de_cuerpos', 'Se suelta un proyectil verticalmente desde un helicóptero en reposo a 180 metros de altura. Despreciando la resistencia del aire y con g = 10 m/s², ¿cuánto tiempo tarda en impactar el suelo?', 'Media', 30)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-FIS-004', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: En caída libre desde el reposo: h = (1/2) * g * t² ➔ 180 = (1/2) * 10 * t² = 5 * t² ➔ t² = 36 ➔ t = 6 segundos.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-004-OP-A', 'MIL-FIS-004', 'A', '6 segundos', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-004-OP-B', 'MIL-FIS-004', 'B', '18 segundos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-004-OP-C', 'MIL-FIS-004', 'C', '3,6 segundos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-004-OP-D', 'MIL-FIS-004', 'D', '12 segundos', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Cinemática: Movimiento de Proyectiles
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_cinem_tica__movimiento_de_proyectiles', 'area_fisica_colmil', 'Cinemática: Movimiento de Proyectiles')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-FIS-005
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-FIS-005', 'colmil', 'tema_colmil_cinem_tica__movimiento_de_proyectiles', 'En el tiro balístico de artillería, con una velocidad inicial fija de disparo v₀, ¿con qué ángulo de elevación respecto a la horizontal se logra el alcance horizontal máximo (X_máx)?', 'Media', 31)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-FIS-005', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La fórmula del alcance horizontal es X = (v₀² * sen(2θ)) / g. La función seno alcanza su valor máximo de 1 cuando su argumento es 90°, es decir, 2θ = 90° ➔ θ = 45°.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-005-OP-A', 'MIL-FIS-005', 'A', '45°', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-005-OP-B', 'MIL-FIS-005', 'B', '60°', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-005-OP-C', 'MIL-FIS-005', 'C', '30°', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-005-OP-D', 'MIL-FIS-005', 'D', '90°', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Movimiento Circular Uniforme (MCU)
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_movimiento_circular_uniforme__mcu', 'area_fisica_colmil', 'Movimiento Circular Uniforme (MCU)')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-FIS-006
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-FIS-006', 'colmil', 'tema_colmil_movimiento_circular_uniforme__mcu', 'Una rueda de engranaje militar gira a una velocidad angular constante de 20 rad/s. Si su radio es de 0,5 metros, ¿cuál es su velocidad tangencial o lineal en el borde exterior?', 'Media', 32)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-FIS-006', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La relación entre la velocidad lineal (v) y la angular (ω) en el MCU es v = ω * r = (20 rad/s) * (0,5 m) = 10 m/s.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-006-OP-A', 'MIL-FIS-006', 'A', '10 m/s', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-006-OP-B', 'MIL-FIS-006', 'B', '40 m/s', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-006-OP-C', 'MIL-FIS-006', 'C', '5 m/s', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-006-OP-D', 'MIL-FIS-006', 'D', '20 m/s', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Estática: 1ra Condición de Equilibrio
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_est_tica__1ra_condici_n_de_equilibrio', 'area_fisica_colmil', 'Estática: 1ra Condición de Equilibrio')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-FIS-007
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-FIS-007', 'colmil', 'tema_colmil_est_tica__1ra_condici_n_de_equilibrio', 'Un cajón de suministros de masa m = 60 kg cuelga en reposo suspendido simétricamente de dos cuerdas inextensibles que forman cada una 30° con la horizontal. Tomando g = 10 m/s², la 1ra condición de equilibrio exige que:', 'Media', 33)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-FIS-007', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La 1ra condición de equilibrio traslacional de Newton establece que para que un cuerpo permanezca en reposo o velocidad constante, la fuerza neta resultante debe ser nula (∑Fx = 0 y ∑Fy = 0).')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-007-OP-A', 'MIL-FIS-007', 'A', 'La sumatoria vectorial de todas las fuerzas aplicadas al nudo sea igual a cero (∑F = 0)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-007-OP-B', 'MIL-FIS-007', 'B', 'La sumatoria de momentos de torsión sea diferente de cero', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-007-OP-C', 'MIL-FIS-007', 'C', 'La aceleración tangencial sea igual a la aceleración centrípeta', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-007-OP-D', 'MIL-FIS-007', 'D', 'La fuerza normal sea el doble del peso del cuerpo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Estática: 2da Condición de Equilibrio (Momentos)
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_est_tica__2da_condici_n_de_equilibrio_', 'area_fisica_colmil', 'Estática: 2da Condición de Equilibrio (Momentos)')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-FIS-008
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-FIS-008', 'colmil', 'tema_colmil_est_tica__2da_condici_n_de_equilibrio_', 'Para que un cuerpo rígido no experimente rotación o mantenga su velocidad angular constante, la 2da condición de equilibrio establece que:', 'Media', 34)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-FIS-008', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El equilibrio rotacional exige que la sumatoria de momentos de fuerza o torques exteriores sea nula: ∑τ = ∑(r x F) = 0.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-008-OP-A', 'MIL-FIS-008', 'A', 'La suma algebraica de todos los momentos o torques respecto a cualquier punto debe ser cero (∑M = 0)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-008-OP-B', 'MIL-FIS-008', 'B', 'La fuerza resultante debe ser paralela al brazo de palanca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-008-OP-C', 'MIL-FIS-008', 'C', 'El centro de gravedad debe coincidir con el origen de coordenadas cartesianas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-008-OP-D', 'MIL-FIS-008', 'D', 'La masa del cuerpo debe distribuirse simétricamente sin importar las fuerzas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Dinámica: Plano Inclinado y Rozamiento
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_din_mica__plano_inclinado_y_rozamiento', 'area_fisica_colmil', 'Dinámica: Plano Inclinado y Rozamiento')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-FIS-009
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-FIS-009', 'colmil', 'tema_colmil_din_mica__plano_inclinado_y_rozamiento', 'Un bloque de masa m desciende por un plano inclinado sin fricción que forma un ángulo θ con la horizontal. ¿Cuál es la componente del peso responsable de acelerar el bloque a lo largo del plano?', 'Media', 35)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-FIS-009', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Al descomponer el peso en los ejes tangencial y normal al plano inclinado: la componente paralela a la superficie es P_x = m * g * sen(θ), mientras que la normal compensa a P_y = m * g * cos(θ).')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-009-OP-A', 'MIL-FIS-009', 'A', 'P_x = m * g * sen(θ)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-009-OP-B', 'MIL-FIS-009', 'B', 'P_y = m * g * cos(θ)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-009-OP-C', 'MIL-FIS-009', 'C', 'P = m * g * tan(θ)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-009-OP-D', 'MIL-FIS-009', 'D', 'P = m * g', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Dinámica: Máquina o Polea de Atwood
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_din_mica__m_quina_o_polea_de_atwood', 'area_fisica_colmil', 'Dinámica: Máquina o Polea de Atwood')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-FIS-010
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-FIS-010', 'colmil', 'tema_colmil_din_mica__m_quina_o_polea_de_atwood', 'En una máquina de Atwood clásica compuesta por una polea ideal sin fricción y dos masas suspendidas m₁ = 3 kg y m₂ = 2 kg (con g = 10 m/s²), ¿cuál es la aceleración del sistema?', 'Media', 36)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-FIS-010', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La fórmula de la máquina de Atwood es: a = g * (m₁ - m₂) / (m₁ + m₂) = 10 * (3 - 2) / (3 + 2) = 10 * 1 / 5 = 2 m/s².')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-010-OP-A', 'MIL-FIS-010', 'A', 'a = 2 m/s²', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-010-OP-B', 'MIL-FIS-010', 'B', 'a = 10 m/s²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-010-OP-C', 'MIL-FIS-010', 'C', 'a = 5 m/s²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-010-OP-D', 'MIL-FIS-010', 'D', 'a = 1 m/s²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Dinámica Circular y Ángulo de Peralte
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_din_mica_circular_y__ngulo_de_peralte', 'area_fisica_colmil', 'Dinámica Circular y Ángulo de Peralte')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-FIS-011
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-FIS-011', 'colmil', 'tema_colmil_din_mica_circular_y__ngulo_de_peralte', 'En el diseño de curvas para transportes y blindados militares, el ángulo de peralte ideal θ (sin depender de la fricción) para una curva de radio R recorrida a velocidad v se calcula mediante:', 'Media', 37)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-FIS-011', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La componente horizontal de la normal provee la fuerza centrípeta: N * sen(θ) = m * v² / R, y la vertical equilibra el peso: N * cos(θ) = m * g. Al dividir ambas ecuaciones se obtiene tan(θ) = v² / (R * g).')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-011-OP-A', 'MIL-FIS-011', 'A', 'tan(θ) = v² / (R * g)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-011-OP-B', 'MIL-FIS-011', 'B', 'sen(θ) = (R * g) / v²', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-011-OP-C', 'MIL-FIS-011', 'C', 'cos(θ) = v / (R * g)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-011-OP-D', 'MIL-FIS-011', 'D', 'tan(θ) = (m * v) / R', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Dinámica: Resortes y Ley de Hooke
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_din_mica__resortes_y_ley_de_hooke', 'area_fisica_colmil', 'Dinámica: Resortes y Ley de Hooke')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-FIS-012
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-FIS-012', 'colmil', 'tema_colmil_din_mica__resortes_y_ley_de_hooke', 'Un resorte de amortiguación militar de constante elástica k = 500 N/m es comprimido una distancia x = 0,2 metros. ¿Qué magnitud de fuerza recuperadora elástica ejerce?', 'Media', 38)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-FIS-012', '🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Por la Ley de Hooke, la magnitud de la fuerza elástica restauradora es F = k * x = (500 N/m) * (0,2 m) = 100 N.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-012-OP-A', 'MIL-FIS-012', 'A', '100 N', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-012-OP-B', 'MIL-FIS-012', 'B', '2.500 N', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-012-OP-C', 'MIL-FIS-012', 'C', '50 N', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-FIS-012-OP-D', 'MIL-FIS-012', 'D', '1.000 N', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Geometría Analítica: Cónicas
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_geometr_a_anal_tica__c_nicas', 'area_matematica_colmil', 'Geometría Analítica: Cónicas')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-MAT-001
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-MAT-001', 'colmil', 'tema_colmil_geometr_a_anal_tica__c_nicas', 'La ecuación general cuadrática de segundo grado: 4x² + 9y² - 8x + 54y - 52 = 0 corresponde a la gráfica de: (Ejemplo Oficial Guía Pág. 68)', 'Media', 39)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-MAT-001', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Los coeficientes de x² e y² (A = 4 y B = 9) tienen el mismo signo positivo pero distinto valor (A ≠ B) y no hay término cruzado xy (B² - 4AC < 0), lo que define analíticamente una elipse tras completar cuadrados: 4(x - 1)² + 9(y + 3)² = 144.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-001-OP-A', 'MIL-MAT-001', 'A', 'Una Elipse', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-001-OP-B', 'MIL-MAT-001', 'B', 'Una Circunferencia', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-001-OP-C', 'MIL-MAT-001', 'C', 'Una Hipérbola', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-001-OP-D', 'MIL-MAT-001', 'D', 'Una Parábola', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Álgebra: Binomio de Newton y Cocientes Notables
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_lgebra__binomio_de_newton_y_cocientes_', 'area_matematica_colmil', 'Álgebra: Binomio de Newton y Cocientes Notables')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-MAT-002
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-MAT-002', 'colmil', 'tema_colmil_lgebra__binomio_de_newton_y_cocientes_', 'En el desarrollo del binomio de Newton (x + 2)⁴, ¿cuál es el coeficiente numérico del término que contiene a x²?', 'Media', 40)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-MAT-002', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Por el teorema del binomio, el término con x² es C(4, 2) * x² * 2² = [4! / (2! * 2!)] * x² * 4 = 6 * 4 * x² = 24x². Por tanto, el coeficiente es 24.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-002-OP-A', 'MIL-MAT-002', 'A', '24', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-002-OP-B', 'MIL-MAT-002', 'B', '6', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-002-OP-C', 'MIL-MAT-002', 'C', '12', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-002-OP-D', 'MIL-MAT-002', 'D', '16', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Álgebra: Factorización
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_lgebra__factorizaci_n', 'area_matematica_colmil', 'Álgebra: Factorización')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-MAT-003
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-MAT-003', 'colmil', 'tema_colmil_lgebra__factorizaci_n', 'Al factorizar completamente la expresión algebraica 8x³ - 27y³ por el método de diferencia de cubos, se obtiene:', 'Media', 41)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-MAT-003', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La regla fundamental de diferencia de cubos es a³ - b³ = (a - b)(a² + ab + b²). Siendo a = 2x y b = 3y: (2x - 3y)((2x)² + (2x)(3y) + (3y)²) = (2x - 3y)(4x² + 6xy + 9y²).')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-003-OP-A', 'MIL-MAT-003', 'A', '(2x - 3y)(4x² + 6xy + 9y²)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-003-OP-B', 'MIL-MAT-003', 'B', '(2x - 3y)(4x² - 6xy + 9y²)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-003-OP-C', 'MIL-MAT-003', 'C', '(2x + 3y)(4x² - 6xy + 9y²)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-003-OP-D', 'MIL-MAT-003', 'D', '(2x - 3y)³', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Álgebra: Fracciones Algebraicas
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_lgebra__fracciones_algebraicas', 'area_matematica_colmil', 'Álgebra: Fracciones Algebraicas')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-MAT-004
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-MAT-004', 'colmil', 'tema_colmil_lgebra__fracciones_algebraicas', 'Al simplificar la fracción algebraica (x² - 9) / (x² + 2x - 15) para x ≠ 3 y x ≠ -5, la forma irreductible es:', 'Media', 42)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-MAT-004', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Numerador por diferencia de cuadrados: (x - 3)(x + 3). Denominador por aspa simple: (x - 3)(x + 5). Cancelando el factor común (x - 3), resulta (x + 3) / (x + 5).')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-004-OP-A', 'MIL-MAT-004', 'A', '(x + 3) / (x + 5)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-004-OP-B', 'MIL-MAT-004', 'B', '(x - 3) / (x + 5)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-004-OP-C', 'MIL-MAT-004', 'C', '(x + 3) / (x - 5)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-004-OP-D', 'MIL-MAT-004', 'D', '3 / 5', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Álgebra: Ecuaciones de Segundo Grado
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_lgebra__ecuaciones_de_segundo_grado', 'area_matematica_colmil', 'Álgebra: Ecuaciones de Segundo Grado')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-MAT-005
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-MAT-005', 'colmil', 'tema_colmil_lgebra__ecuaciones_de_segundo_grado', '¿Cuáles son las raíces de la ecuación cuadrática 2x² - 7x + 3 = 0?', 'Media', 43)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-MAT-005', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Factorizando por aspa o fórmula general: (2x - 1)(x - 3) = 0. De aquí 2x - 1 = 0 ➔ x = 1/2; y x - 3 = 0 ➔ x = 3.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-005-OP-A', 'MIL-MAT-005', 'A', 'x₁ = 3,  x₂ = 1/2', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-005-OP-B', 'MIL-MAT-005', 'B', 'x₁ = -3, x₂ = -1/2', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-005-OP-C', 'MIL-MAT-005', 'C', 'x₁ = 7,  x₂ = 3', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-005-OP-D', 'MIL-MAT-005', 'D', 'x₁ = 2,  x₂ = 3/2', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Álgebra: Sistemas de Ecuaciones Lineales
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_lgebra__sistemas_de_ecuaciones_lineale', 'area_matematica_colmil', 'Álgebra: Sistemas de Ecuaciones Lineales')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-MAT-006
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-MAT-006', 'colmil', 'tema_colmil_lgebra__sistemas_de_ecuaciones_lineale', 'Al resolver el sistema lineal de dos ecuaciones con dos incógnitas: { 3x + 2y = 19 ; 2x - y = 8 }, el valor del producto (x · y) es:', 'Media', 44)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-MAT-006', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: De la segunda ecuación: y = 2x - 8. Sustituyendo en la primera: 3x + 2(2x - 8) = 19 ➔ 7x - 16 = 19 ➔ 7x = 35 ➔ x = 5. Luego y = 2(5) - 8 = 2. El producto x · y = 5 · 2 = 10.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-006-OP-A', 'MIL-MAT-006', 'A', '10', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-006-OP-B', 'MIL-MAT-006', 'B', '15', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-006-OP-C', 'MIL-MAT-006', 'C', '8', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-006-OP-D', 'MIL-MAT-006', 'D', '12', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Álgebra: Logaritmos y Exponentes
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_lgebra__logaritmos_y_exponentes', 'area_matematica_colmil', 'Álgebra: Logaritmos y Exponentes')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-MAT-007
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-MAT-007', 'colmil', 'tema_colmil_lgebra__logaritmos_y_exponentes', 'Si log₂(x - 1) + log₂(x + 1) = 3, ¿cuál es el valor real positivo de x?', 'Media', 45)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-MAT-007', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Aplicando propiedad de suma de logaritmos: log₂[(x - 1)(x + 1)] = 3 ➔ log₂(x² - 1) = 3 ➔ x² - 1 = 2³ = 8 ➔ x² = 9 ➔ x = 3 (se descarta x = -3 porque el argumento del logaritmo debe ser positivo).')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-007-OP-A', 'MIL-MAT-007', 'A', 'x = 3', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-007-OP-B', 'MIL-MAT-007', 'B', 'x = 9', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-007-OP-C', 'MIL-MAT-007', 'C', 'x = 4', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-007-OP-D', 'MIL-MAT-007', 'D', 'x = √7', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Trigonometría: Triángulos Rectángulos
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_trigonometr_a__tri_ngulos_rect_ngulos', 'area_matematica_colmil', 'Trigonometría: Triángulos Rectángulos')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-MAT-008
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-MAT-008', 'colmil', 'tema_colmil_trigonometr_a__tri_ngulos_rect_ngulos', 'Desde un puesto de observación militar en tierra se divisa la cima de una torre de comunicaciones con un ángulo de elevación de 30°. Si la distancia horizontal desde el observador a la base de la torre es de 60√3 metros, ¿cuál es la altura de la torre?', 'Media', 46)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-MAT-008', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Por trigonometría del triángulo rectángulo: tan(30°) = Altura / Distancia horizontal ➔ Altura = (60√3) * tan(30°) = (60√3) * (1 / √3) = 60 metros.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-008-OP-A', 'MIL-MAT-008', 'A', '60 metros', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-008-OP-B', 'MIL-MAT-008', 'B', '30 metros', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-008-OP-C', 'MIL-MAT-008', 'C', '120 metros', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-008-OP-D', 'MIL-MAT-008', 'D', '60√3 metros', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Trigonometría: Identidades Fundamentales
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_trigonometr_a__identidades_fundamental', 'area_matematica_colmil', 'Trigonometría: Identidades Fundamentales')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-MAT-009
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-MAT-009', 'colmil', 'tema_colmil_trigonometr_a__identidades_fundamental', 'Al simplificar la identidad trigonométrica fundamental (1 - sen²(x)) · (1 + tan²(x)), para cos(x) ≠ 0, el resultado es:', 'Media', 47)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-MAT-009', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Sabemos que 1 - sen²(x) = cos²(x) y que 1 + tan²(x) = sec²(x) = 1 / cos²(x). Multiplicando ambas expresiones: cos²(x) * (1 / cos²(x)) = 1.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-009-OP-A', 'MIL-MAT-009', 'A', '1', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-009-OP-B', 'MIL-MAT-009', 'B', 'cos²(x)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-009-OP-C', 'MIL-MAT-009', 'C', 'tan²(x)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-009-OP-D', 'MIL-MAT-009', 'D', 'sec²(x)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Trigonometría: Ley de Senos y Cosenos
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_trigonometr_a__ley_de_senos_y_cosenos', 'area_matematica_colmil', 'Trigonometría: Ley de Senos y Cosenos')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-MAT-010
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-MAT-010', 'colmil', 'tema_colmil_trigonometr_a__ley_de_senos_y_cosenos', 'En un triángulo oblicuángulo con lados a = 5 cm, b = 8 cm y el ángulo comprendido entre ellos C = 60°, ¿cuál es la longitud del tercer lado c calculada por la Ley de Cosenos?', 'Media', 48)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-MAT-010', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Por la Ley de Cosenos: c² = a² + b² - 2ab · cos(C) = 5² + 8² - 2(5)(8) · cos(60°) = 25 + 64 - 80 · (1/2) = 89 - 40 = 49 ➔ c = √49 = 7 cm.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-010-OP-A', 'MIL-MAT-010', 'A', '7 cm', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-010-OP-B', 'MIL-MAT-010', 'B', '9 cm', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-010-OP-C', 'MIL-MAT-010', 'C', '√39 cm', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-010-OP-D', 'MIL-MAT-010', 'D', '6 cm', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Geometría Analítica: La Línea Recta
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_geometr_a_anal_tica__la_l_nea_recta', 'area_matematica_colmil', 'Geometría Analítica: La Línea Recta')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-MAT-011
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-MAT-011', 'colmil', 'tema_colmil_geometr_a_anal_tica__la_l_nea_recta', '¿Cuál es la ecuación general de la recta (Ax + By + C = 0) que pasa por el punto P(2, -3) y tiene una pendiente m = 4?', 'Media', 49)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-MAT-011', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Aplicando la forma punto-pendiente: y - y₁ = m(x - x₁) ➔ y - (-3) = 4(x - 2) ➔ y + 3 = 4x - 8 ➔ 4x - y - 11 = 0.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-011-OP-A', 'MIL-MAT-011', 'A', '4x - y - 11 = 0', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-011-OP-B', 'MIL-MAT-011', 'B', '4x + y - 5 = 0', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-011-OP-C', 'MIL-MAT-011', 'C', '4x - y + 11 = 0', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-011-OP-D', 'MIL-MAT-011', 'D', 'x - 4y - 14 = 0', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Geometría Analítica: La Circunferencia y Parábola
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_geometr_a_anal_tica__la_circunferencia', 'area_matematica_colmil', 'Geometría Analítica: La Circunferencia y Parábola')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-MAT-012
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-MAT-012', 'colmil', 'tema_colmil_geometr_a_anal_tica__la_circunferencia', 'La ecuación canónica de la circunferencia con centro en C(-2, 5) y radio r = 3 unidades es:', 'Media', 50)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-MAT-012', '🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La ecuación ordinaria con centro (h, k) y radio r es (x - h)² + (y - k)² = r². Reemplazando h = -2, k = 5 y r = 3: (x - (-2))² + (y - 5)² = 3² ➔ (x + 2)² + (y - 5)² = 9.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-012-OP-A', 'MIL-MAT-012', 'A', '(x + 2)² + (y - 5)² = 9', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-012-OP-B', 'MIL-MAT-012', 'B', '(x - 2)² + (y + 5)² = 9', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-012-OP-C', 'MIL-MAT-012', 'C', '(x + 2)² + (y - 5)² = 3', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-MAT-012-OP-D', 'MIL-MAT-012', 'D', 'x² + y² = 9', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Rotaciones Espaciales
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_rotaciones_espaciales', 'area_psicotecnico_colmil', 'Rotaciones Espaciales')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-PSI-001
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-PSI-001', 'colmil', 'tema_colmil_rotaciones_espaciales', 'Una figura geométrica asimétrica orientada hacia el Norte gira 90° en sentido horario y posteriormente 180°. ¿Cuál es su orientación final respecto a la posición inicial?', 'Media', 51)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-PSI-001', '🍎 Piensa con manzanas: En Rotaciones Espaciales, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: 90° horario (Este) + 180° = 270° horario, lo cual equivale a apuntar directamente hacia el Oeste.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-PSI-001-OP-A', 'MIL-PSI-001', 'A', 'Hacia el Oeste (giro acumulado de 270°)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-PSI-001-OP-B', 'MIL-PSI-001', 'B', 'Hacia el Este', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-PSI-001-OP-C', 'MIL-PSI-001', 'C', 'Hacia el Sur', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-PSI-001-OP-D', 'MIL-PSI-001', 'D', 'Vuelve al Norte', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Series de Dominó
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_series_de_domin', 'area_psicotecnico_colmil', 'Series de Dominó')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-PSI-002
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-PSI-002', 'colmil', 'tema_colmil_series_de_domin', 'En la serie cíclica de dominó militar: [4] ➔ [5] ➔ [6] ➔ [?]. ¿Qué valor sigue reglamentariamente?', 'Media', 52)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-PSI-002', '🍎 Piensa con manzanas: En Series de Dominó, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El dominó es un sistema cíclico cerrado en base 7 (valores de 0 a 6). Tras el 6, la serie se reinicia en el valor 0 (ficha blanca).')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-PSI-002-OP-A', 'MIL-PSI-002', 'A', '0 (Blanca)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-PSI-002-OP-B', 'MIL-PSI-002', 'B', '7', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-PSI-002-OP-C', 'MIL-PSI-002', 'C', '1', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-PSI-002-OP-D', 'MIL-PSI-002', 'D', '4', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Matrices Progresivas
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_matrices_progresivas', 'area_psicotecnico_colmil', 'Matrices Progresivas')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-PSI-003
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-PSI-003', 'colmil', 'tema_colmil_matrices_progresivas', 'Si una fila de matrices presenta: [Círculo blanco] ➔ [Círculo con punto central] ➔ [Círculo completamente negro]. La regla de progresión evaluada es:', 'Media', 53)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-PSI-003', '🍎 Piensa con manzanas: En Matrices Progresivas, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: La regla responde a la variación cualitativa de saturación o sombreado del elemento interior de izquierda a derecha.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-PSI-003-OP-A', 'MIL-PSI-003', 'A', 'Incremento progresivo de densidad de sombreado interno', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-PSI-003-OP-B', 'MIL-PSI-003', 'B', 'Reducción de tamaño del diámetro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-PSI-003-OP-C', 'MIL-PSI-003', 'C', 'Giro angular constante', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-PSI-003-OP-D', 'MIL-PSI-003', 'D', 'Multiplicación aleatoria', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Ortografía y Acentuación RAE
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_ortograf_a_y_acentuaci_n_rae', 'area_lenguaje_colmil', 'Ortografía y Acentuación RAE')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-LEN-001
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-LEN-001', 'colmil', 'tema_colmil_ortograf_a_y_acentuaci_n_rae', 'Según las normas ortográficas vigentes de la RAE (señaladas en la Guía de Estudio), ¿cuál de las siguientes oraciones presenta un uso INCORRECTO de la tilde?', 'Media', 54)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-LEN-001', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Según las normas de la RAE, la palabra "solo" (tanto en función de adjetivo como de adverbio de solamente) no debe llevar tilde diacrítica por ser palabra llana terminada en vocal, salvo casos excepcionales de estricta ambigüedad no resoluble por contexto.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-001-OP-A', 'MIL-LEN-001', 'A', 'Él me dijo que sólo quería una oportunidad para postular al Colegio Militar.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-001-OP-B', 'MIL-LEN-001', 'B', 'Aun los cadetes más jóvenes completaron la marcha sin dificultad.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-001-OP-C', 'MIL-LEN-001', 'C', 'Sé disciplinado y da lo mejor de ti en cada instrucción militar.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-001-OP-D', 'MIL-LEN-001', 'D', 'El capitán nos explicó el porqué de la maniobra táctica.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Vicios del Lenguaje: Queísmo y Dequeísmo
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_vicios_del_lenguaje__que_smo_y_deque_s', 'area_lenguaje_colmil', 'Vicios del Lenguaje: Queísmo y Dequeísmo')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-LEN-002
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-LEN-002', 'colmil', 'tema_colmil_vicios_del_lenguaje__que_smo_y_deque_s', 'En la redacción militar formal, ¿cuál de los siguientes enunciados incurre en el vicio sintáctico del DEQUEÍSMO?', 'Media', 55)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-LEN-002', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El verbo transitivo "informar" rige complemento directo (informar algo): lo correcto es "informó que la tropa se encontraba sin novedad". Usar la preposición "de" innecesariamente constituye dequeísmo.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-002-OP-A', 'MIL-LEN-002', 'A', 'El oficial de guardia informó de que la tropa se encontraba sin novedad.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-002-OP-B', 'MIL-LEN-002', 'B', 'El comandante se convenció de que la estrategia era viable.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-002-OP-C', 'MIL-LEN-002', 'C', 'Tengo la certeza de que alcanzaremos los objetivos trazados.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-002-OP-D', 'MIL-LEN-002', 'D', 'Los cadetes se acordaron de que debían formar a las 06:00 horas.', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Sintaxis y Oraciones Compuestas
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_sintaxis_y_oraciones_compuestas', 'area_lenguaje_colmil', 'Sintaxis y Oraciones Compuestas')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-LEN-003
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-LEN-003', 'colmil', 'tema_colmil_sintaxis_y_oraciones_compuestas', 'En la oración: "Los aspirantes que superaron la prueba aeróbica ingresaron al patio de honor", la proposición subordinada es de tipo:', 'Media', 56)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-LEN-003', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: "Que superaron la prueba aeróbica" está introducida por el pronombre relativo "que", tiene como antecedente al sustantivo "aspirantes" y funciona como adyacente o modificador directo de dicho núcleo.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-003-OP-A', 'MIL-LEN-003', 'A', 'Subordinada adjetiva (o de relativo), que modifica al sustantivo "aspirantes"', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-003-OP-B', 'MIL-LEN-003', 'B', 'Subordinada sustantiva en función de sujeto', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-003-OP-C', 'MIL-LEN-003', 'C', 'Subordinada adverbial de tiempo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-003-OP-D', 'MIL-LEN-003', 'D', 'Oración coordinada adversativa', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Narrativa de la Guerra del Chaco
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_narrativa_de_la_guerra_del_chaco', 'area_lenguaje_colmil', 'Narrativa de la Guerra del Chaco')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-LEN-004
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-LEN-004', 'colmil', 'tema_colmil_narrativa_de_la_guerra_del_chaco', '¿Cuál es la célebre obra de la narrativa de la Guerra del Chaco, escrita por Augusto Céspedes, compuesta por relatos desgarradores como "El Pozo"?', 'Media', 57)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-LEN-004', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: "Sangre de Mestizos" (1936) de Augusto Céspedes es considerada la obra cumbre de la literatura bélica boliviana sobre la contienda chaqueña; su relato "El Pozo" grafica con maestría la lucha trágica y mortal contra la sed en el desierto boreal.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-004-OP-A', 'MIL-LEN-004', 'A', 'Sangre de Mestizos', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-004-OP-B', 'MIL-LEN-004', 'B', 'Aluvión de Fuego', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-004-OP-C', 'MIL-LEN-004', 'C', 'Prisionero de Guerra', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-004-OP-D', 'MIL-LEN-004', 'D', 'Laguna H.3', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Las 15 Novelas Fundamentales de Bolivia
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_las_15_novelas_fundamentales_de_bolivi', 'area_lenguaje_colmil', 'Las 15 Novelas Fundamentales de Bolivia')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-LEN-005
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-LEN-005', 'colmil', 'tema_colmil_las_15_novelas_fundamentales_de_bolivi', '¿Quién es el autor de "Raza de Bronce" (1919), obra precursora del indigenismo en Bolivia e incluida oficialmente entre las 15 Novelas Fundamentales?', 'Media', 58)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-LEN-005', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: "Raza de Bronce" fue escrita por el historiador y novelista paceño Alcides Arguedas; retrata la geografía del lago Titicaca, el Altiplano andino y la opresión sufrida por las comunidades aymaras.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-005-OP-A', 'MIL-LEN-005', 'A', 'Alcides Arguedas', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-005-OP-B', 'MIL-LEN-005', 'B', 'Nataniel Aguirre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-005-OP-C', 'MIL-LEN-005', 'C', 'Jesús Lara', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-005-OP-D', 'MIL-LEN-005', 'D', 'Carlos Medinaceli', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Literatura de la Revolución de 1952
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_literatura_de_la_revoluci_n_de_1952', 'area_lenguaje_colmil', 'Literatura de la Revolución de 1952')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-LEN-006
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-LEN-006', 'colmil', 'tema_colmil_literatura_de_la_revoluci_n_de_1952', 'En la literatura boliviana vinculada a la Revolución Nacional de 1952 y las luchas mineras, destaca la obra "El Metal del Diablo", escrita por:', 'Media', 59)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-LEN-006', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: "El Metal del Diablo" (1946) de Augusto Céspedes es una biografía novelada y crítica sobre el magnate del estaño Simón I. Patiño, pieza clave en la gestación ideológica de la Revolución del 52.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-006-OP-A', 'MIL-LEN-006', 'A', 'Augusto Céspedes', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-006-OP-B', 'MIL-LEN-006', 'B', 'Óscar Alfaro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-006-OP-C', 'MIL-LEN-006', 'C', 'Adolfo Costa du Rels', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-006-OP-D', 'MIL-LEN-006', 'D', 'Jaime Mendoza', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Signos de Puntuación
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_signos_de_puntuaci_n', 'area_lenguaje_colmil', 'Signos de Puntuación')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-LEN-007
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-LEN-007', 'colmil', 'tema_colmil_signos_de_puntuaci_n', '¿En cuál de los siguientes casos se debe utilizar obligatoriamente el signo de PUNTO Y COMA (;)?', 'Media', 60)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-LEN-007', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: El punto y coma se emplea fundamentalmente para separar miembros gramaticalmente equivalentes cuando estos ya incluyen comas en sus partes componentes o antes de conectores adversativos extensos (sin embargo, por consiguiente).')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-007-OP-A', 'MIL-LEN-007', 'A', 'Para separar proposiciones yuxtapuestas extensas que ya contienen comas internas en su estructura', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-007-OP-B', 'MIL-LEN-007', 'B', 'Para anunciar una cita textual directa entre comillas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-007-OP-C', 'MIL-LEN-007', 'C', 'Para encerrar aclaraciones o fechas de nacimiento y muerte', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-007-OP-D', 'MIL-LEN-007', 'D', 'Inmediatamente antes de una conjunción copulativa simple como "y"', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: El Boom Literario Latinoamericano
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_el_boom_literario_latinoamericano', 'area_lenguaje_colmil', 'El Boom Literario Latinoamericano')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-LEN-008
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-LEN-008', 'colmil', 'tema_colmil_el_boom_literario_latinoamericano', 'El "Boom Latinoamericano" (década de 1960) fue un fenómeno literario y editorial que proyectó la narrativa de la región al mundo. ¿Qué novela cumbre de Gabriel García Márquez es su máximo estandarte?', 'Media', 61)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-LEN-008', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: "Cien años de soledad" consagró internacionalmente a Gabriel García Márquez y al realismo mágico latinoamericano como epicentro del Boom junto a autores como Vargas Llosa, Cortázar y Fuentes.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-008-OP-A', 'MIL-LEN-008', 'A', 'Cien años de soledad (1967)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-008-OP-B', 'MIL-LEN-008', 'B', 'La ciudad y los perros (1963)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-008-OP-C', 'MIL-LEN-008', 'C', 'Rayuela (1963)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-008-OP-D', 'MIL-LEN-008', 'D', 'Pedro Páramo (1955)', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta MIL-LEN-009
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-LEN-009', 'colmil', 'tema_colmil_las_15_novelas_fundamentales_de_bolivi', 'La novela costumbrista "La Chaskañawi" (1947), ambientada en San Javier de Chichas (Potosí) y centrada en la vida del personaje Adolfo Reyes, fue escrita por:', 'Media', 62)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-LEN-009', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: "La Chaskañawi" es la gran novela costumbrista de Carlos Medinaceli que indaga sobre el mestizaje, los prejuicios de clase provincianos y el drama del intelectual boliviano.')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-009-OP-A', 'MIL-LEN-009', 'A', 'Carlos Medinaceli', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-009-OP-B', 'MIL-LEN-009', 'B', 'Nataniel Aguirre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-009-OP-C', 'MIL-LEN-009', 'C', 'Marcelo Quiroga Santa Cruz', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-009-OP-D', 'MIL-LEN-009', 'D', 'Armando Chirveches', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Morfosintaxis y Verboides
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_morfosintaxis_y_verboides', 'area_lenguaje_colmil', 'Morfosintaxis y Verboides')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta MIL-LEN-010
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('MIL-LEN-010', 'colmil', 'tema_colmil_morfosintaxis_y_verboides', 'En gramática española (Contenido Mínimo Oficial), los "verboides" son las formas no personales del verbo y corresponden a:', 'Media', 63)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('MIL-LEN-010', '🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Los verboides carecen de morfemas flexivos de persona, número y tiempo; actúan sintácticamente como sustantivos (infinitivo), adverbios (gerundio) o adjetivos (participio).')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-010-OP-A', 'MIL-LEN-010', 'A', 'Infinitivo (-ar, -er, -ir), Gerundio (-ando, -iendo) y Participio (-ado, -ido, -to, -so, -cho)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-010-OP-B', 'MIL-LEN-010', 'B', 'Modo indicativo, subjuntivo e imperativo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-010-OP-C', 'MIL-LEN-010', 'C', 'Primera, segunda y tercera persona gramatical', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('MIL-LEN-010-OP-D', 'MIL-LEN-010', 'D', 'Pretérito perfecto, imperfecto y pluscuamperfecto', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Cívica y Doctrina de Estado
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_c_vica_y_doctrina_de_estado', 'area_historia_civica_colmil', 'Cívica y Doctrina de Estado')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta COLMIL-HIS-001
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-001', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Quiénes son los autores del Himno Nacional?', 'Media', 64)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-001', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Benedetto Vincenti (Musica) Ignacio Sanjinez (Letra)".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-001-OP-A', 'COLMIL-HIS-001', 'A', 'Tratado de Paz y Amistad de 1904', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-001-OP-B', 'COLMIL-HIS-001', 'B', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-001-OP-C', 'COLMIL-HIS-001', 'C', 'Gualberto Villarroel', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-001-OP-D', 'COLMIL-HIS-001', 'D', 'Benedetto Vincenti (Musica) Ignacio Sanjinez (Letra)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Asegurar Tema: Historia de Bolivia y Universal
  INSERT INTO academico_tema_disciplina (id, area_id, nombre)
  VALUES ('tema_colmil_historia_de_bolivia_y_universal', 'area_historia_civica_colmil', 'Historia de Bolivia y Universal')
  ON CONFLICT (id) DO NOTHING;

-- Pregunta COLMIL-HIS-002
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-002', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Qué quiere decir el UTTI POSSIDETIS JURIS y que establecía?', 'Media', 65)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-002', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Como posesión o como posees. Se refiere a que los partes interesados deben mantenerse en la situación territorial previa a las hostilidades o discusiones, mientras se resuelve el caso.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-002-OP-A', 'COLMIL-HIS-002', 'A', 'Tratado de 1874', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-002-OP-B', 'COLMIL-HIS-002', 'B', 'Batalla de Junín', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-002-OP-C', 'COLMIL-HIS-002', 'C', 'Batalla de Ingavi', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-002-OP-D', 'COLMIL-HIS-002', 'D', 'Como posesión o como posees. Se refiere a que los partes interesados deben mantenerse en la situación territorial previa a las hostilidades o discusiones, mientras se resuelve el caso.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-003
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-003', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Dónde y cuándo nació el libertador Simón Bolívar y en qué fecha murió y dónde?', 'Media', 66)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-003', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Nació en Caracas el 24 de julio de 1783 Murió en diciembre de 1830".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-003-OP-A', 'COLMIL-HIS-003', 'A', 'Nació en Caracas el 24 de julio de 1783 Murió en diciembre de 1830', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-003-OP-B', 'COLMIL-HIS-003', 'B', 'Tratado de Petrópolis de 1903', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-003-OP-C', 'COLMIL-HIS-003', 'C', 'Andrés de Santa Cruz', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-003-OP-D', 'COLMIL-HIS-003', 'D', 'Batalla de Ayacucho', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-004
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-004', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuántas Republicas libero Bolívar y cuál era s u nombre completo?', 'Media', 67)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-004', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "5 repúblicas Simón José Antonio de la Santísima Trinidad Bolívar y Palacios".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-004-OP-A', 'COLMIL-HIS-004', 'A', 'Virreinato del Perú', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-004-OP-B', 'COLMIL-HIS-004', 'B', 'Andrés de Santa Cruz', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-004-OP-C', 'COLMIL-HIS-004', 'C', '5 repúblicas Simón José Antonio de la Santísima Trinidad Bolívar y Palacios', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-004-OP-D', 'COLMIL-HIS-004', 'D', 'Hernando Siles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-005
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-005', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En honor a que Batalla se instituyo el día 6 de agosto para recordar la fundación de la Repu blica?', 'Media', 68)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-005', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En honor a la Batalla de Junín".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-005-OP-A', 'COLMIL-HIS-005', 'A', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-005-OP-B', 'COLMIL-HIS-005', 'B', 'Tratado de Petrópolis de 1903', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-005-OP-C', 'COLMIL-HIS-005', 'C', 'Mariano Melgarejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-005-OP-D', 'COLMIL-HIS-005', 'D', 'En honor a la Batalla de Junín', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-006
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-006', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Con que superficie nació Bolivia a la vida independiente?', 'Media', 69)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-006', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "2.363.769 km2".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-006-OP-A', 'COLMIL-HIS-006', 'A', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-006-OP-B', 'COLMIL-HIS-006', 'B', '2.363.769 km2', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-006-OP-C', 'COLMIL-HIS-006', 'C', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-006-OP-D', 'COLMIL-HIS-006', 'D', 'Tratado de Paz y Amistad de 1904', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-007
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-007', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué año se desarrolló la Guerra del Pacífico?', 'Media', 70)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-007', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El año 1879".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-007-OP-A', 'COLMIL-HIS-007', 'A', 'Potosí, 10 de noviembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-007-OP-B', 'COLMIL-HIS-007', 'B', 'Constitución Vitalicia de 1826', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-007-OP-C', 'COLMIL-HIS-007', 'C', 'El año 1879', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-007-OP-D', 'COLMIL-HIS-007', 'D', 'Combate de Tambillo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-008
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-008', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿A quiénes recuerda la historia boliviana como las Heroínas de la Coronilla?', 'Media', 71)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-008', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "A las mujeres del pueblo que enfrentaron a las tropas realistas de Manuel Goyeneche".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-008-OP-A', 'COLMIL-HIS-008', 'A', 'Tratado de Paz y Amistad de 1904', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-008-OP-B', 'COLMIL-HIS-008', 'B', 'A las mujeres del pueblo que enfrentaron a las tropas realistas de Manuel Goyeneche', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-008-OP-C', 'COLMIL-HIS-008', 'C', 'Mariano Melgarejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-008-OP-D', 'COLMIL-HIS-008', 'D', 'Andrés de Santa Cruz', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-009
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-009', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Cuál fue el presidente que concurrió a tres Guerras?', 'Media', 72)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-009', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Andrés de Santa Cruz".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-009-OP-A', 'COLMIL-HIS-009', 'A', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-009-OP-B', 'COLMIL-HIS-009', 'B', 'Andrés de Santa Cruz', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-009-OP-C', 'COLMIL-HIS-009', 'C', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-009-OP-D', 'COLMIL-HIS-009', 'D', 'Virreinato del Perú', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-010
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-010', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuándo comenzó la Guerra del Chaco?', 'Media', 73)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-010', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El año 1932".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-010-OP-A', 'COLMIL-HIS-010', 'A', 'El año 1932', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-010-OP-B', 'COLMIL-HIS-010', 'B', 'Tratado de 1866', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-010-OP-C', 'COLMIL-HIS-010', 'C', 'Hernando Siles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-010-OP-D', 'COLMIL-HIS-010', 'D', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-011
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-011', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Dónde fue el lugar donde se enfrentaron por primera vez bolivianos y paraguayos y en qué fecha?', 'Media', 74)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-011', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Laguna Chuquisaca en fecha 24 y 31 de julio.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-011-OP-A', 'COLMIL-HIS-011', 'A', 'Andrés de Santa Cruz', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-011-OP-B', 'COLMIL-HIS-011', 'B', 'Tratado de 1866', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-011-OP-C', 'COLMIL-HIS-011', 'C', 'Laguna Chuquisaca en fecha 24 y 31 de julio.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-011-OP-D', 'COLMIL-HIS-011', 'D', 'Tratado de Paz y Amistad de 1904', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-012
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-012', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién dijo “Pisar fuerte en el Chaco” durante la Guerra del Chaco?', 'Media', 75)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-012', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Daniel Salamanca.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-012-OP-A', 'COLMIL-HIS-012', 'A', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-012-OP-B', 'COLMIL-HIS-012', 'B', 'Daniel Salamanca.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-012-OP-C', 'COLMIL-HIS-012', 'C', 'Andrés de Santa Cruz', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-012-OP-D', 'COLMIL-HIS-012', 'D', 'Batalla de Boquerón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-013
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-013', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿A quién se denominó el “Corralito de Villamontes”?', 'Media', 76)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-013', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "A que el Presidente Salamanca en su tercera visita a Villamontes fue obligado a renunciar por el alto mando.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-013-OP-A', 'COLMIL-HIS-013', 'A', 'A que el Presidente Salamanca en su tercera visita a Villamontes fue obligado a renunciar por el alto mando.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-013-OP-B', 'COLMIL-HIS-013', 'B', 'Mariano Melgarejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-013-OP-C', 'COLMIL-HIS-013', 'C', 'Germán Busch', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-013-OP-D', 'COLMIL-HIS-013', 'D', 'Real Audiencia de Charcas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-014
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-014', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién dijo “No soy enemigo de los ricos, pero soy más amigo de los pobres”?', 'Media', 77)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-014', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Gualberto Villarroel.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-014-OP-A', 'COLMIL-HIS-014', 'A', 'Gualberto Villarroel.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-014-OP-B', 'COLMIL-HIS-014', 'B', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-014-OP-C', 'COLMIL-HIS-014', 'C', 'Hernando Siles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-014-OP-D', 'COLMIL-HIS-014', 'D', 'Daniel Salamanca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-015
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-015', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuál fue la batalla más sangrienta dura nte la Guerra del Chaco?', 'Media', 78)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-015', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Boquerón".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-015-OP-A', 'COLMIL-HIS-015', 'A', 'Víctor Paz Estenssoro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-015-OP-B', 'COLMIL-HIS-015', 'B', 'Boquerón', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-015-OP-C', 'COLMIL-HIS-015', 'C', 'Batalla de Aroma', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-015-OP-D', 'COLMIL-HIS-015', 'D', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-016
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-016', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuándo se realizó la Batalla de INGAVI?', 'Media', 79)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-016', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 18 de noviembre de 1841".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-016-OP-A', 'COLMIL-HIS-016', 'A', 'Batalla de Boquerón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-016-OP-B', 'COLMIL-HIS-016', 'B', 'Batalla de Junín', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-016-OP-C', 'COLMIL-HIS-016', 'C', 'El 18 de noviembre de 1841', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-016-OP-D', 'COLMIL-HIS-016', 'D', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-017
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-017', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué año se inició la Guerra del Chaco y cuando termino?', 'Media', 80)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-017', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Comenzó en 1932".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-017-OP-A', 'COLMIL-HIS-017', 'A', 'Constitución Política del Estado de 2009', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-017-OP-B', 'COLMIL-HIS-017', 'B', 'Virreinato del Perú', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-017-OP-C', 'COLMIL-HIS-017', 'C', 'Comenzó en 1932', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-017-OP-D', 'COLMIL-HIS-017', 'D', 'Tratado de 1866', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-018
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-018', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Dónde nació el presidente German Busch Becerra?', 'Media', 81)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-018', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En San Javier ( Santa Cruz) el 23 de marzo de 1904.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-018-OP-A', 'COLMIL-HIS-018', 'A', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-018-OP-B', 'COLMIL-HIS-018', 'B', 'Constitución Política de 1967', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-018-OP-C', 'COLMIL-HIS-018', 'C', 'En San Javier ( Santa Cruz) el 23 de marzo de 1904.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-018-OP-D', 'COLMIL-HIS-018', 'D', 'Víctor Paz Estenssoro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-019
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-019', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿A los pies de qué cerros se fundó la ciudad Chuquisaca?', 'Media', 82)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-019', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Sica Sica – Churuguella.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-019-OP-A', 'COLMIL-HIS-019', 'A', 'Real Audiencia de Charcas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-019-OP-B', 'COLMIL-HIS-019', 'B', 'Tratado de Petrópolis de 1903', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-019-OP-C', 'COLMIL-HIS-019', 'C', 'Sica Sica – Churuguella.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-019-OP-D', 'COLMIL-HIS-019', 'D', 'Batalla del Alto de la Alianza', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-020
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-020', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Con cuántas Universidades cuenta Bolivia y cuáles son?', 'Media', 83)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-020', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Beni 2, Chuquisaca 4, Cochabamba 18, La Paz 23, Oruro 4, Pando 1, Sucre".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-020-OP-A', 'COLMIL-HIS-020', 'A', 'Real Audiencia de Charcas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-020-OP-B', 'COLMIL-HIS-020', 'B', 'Beni 2, Chuquisaca 4, Cochabamba 18, La Paz 23, Oruro 4, Pando 1, Sucre', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-020-OP-C', 'COLMIL-HIS-020', 'C', 'Tratado de Paz y Amistad de 1904', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-020-OP-D', 'COLMIL-HIS-020', 'D', 'Antonio José de Sucre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-021
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-021', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '22. - ¿Cuántas Intendencias tenía bajo su control la Audiencia de Charcas?', 'Media', 84)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-021', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "4 Intendencias.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-021-OP-A', 'COLMIL-HIS-021', 'A', '4 Intendencias.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-021-OP-B', 'COLMIL-HIS-021', 'B', 'Potosí, 10 de noviembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-021-OP-C', 'COLMIL-HIS-021', 'C', 'Simón Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-021-OP-D', 'COLMIL-HIS-021', 'D', 'Mariano Melgarejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-022
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-022', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuál es la extensión territorial que perdió Bolivia?', 'Media', 85)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-022', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 1 de marzo de 1879.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-022-OP-A', 'COLMIL-HIS-022', 'A', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-022-OP-B', 'COLMIL-HIS-022', 'B', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-022-OP-C', 'COLMIL-HIS-022', 'C', 'El 1 de marzo de 1879.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-022-OP-D', 'COLMIL-HIS-022', 'D', 'Simón Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-023
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-023', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Hasta cuándo ejerció el poder de la “Republica Bolívar” el Libertador Simón José Antonio de la Santísima Trinidad Bolívar y Palacios?', 'Media', 86)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-023', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Hasta el 29 de Enero de 1825.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-023-OP-A', 'COLMIL-HIS-023', 'A', 'Hasta el 29 de Enero de 1825.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-023-OP-B', 'COLMIL-HIS-023', 'B', 'Víctor Paz Estenssoro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-023-OP-C', 'COLMIL-HIS-023', 'C', 'Constitución Política de 1967', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-023-OP-D', 'COLMIL-HIS-023', 'D', 'Batalla de Boquerón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-024
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-024', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Con cuántas Provincias cuenta Bolivia en su Organización?', 'Media', 87)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-024', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Cuenta con 112 provincias actualmente.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-024-OP-A', 'COLMIL-HIS-024', 'A', 'Cuenta con 112 provincias actualmente.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-024-OP-B', 'COLMIL-HIS-024', 'B', 'Manuel Isidoro Belzu', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-024-OP-C', 'COLMIL-HIS-024', 'C', 'Batalla de Boquerón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-024-OP-D', 'COLMIL-HIS-024', 'D', 'Batalla de Ingavi', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-025
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-025', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿El General José Ballivian Segurola bajo qué circunstancias crea el departamento del Beni?', 'Media', 88)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-025', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 18 de noviembre de 1842 para poblar la región y separar de Santa Cruz.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-025-OP-A', 'COLMIL-HIS-025', 'A', 'Mariano Melgarejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-025-OP-B', 'COLMIL-HIS-025', 'B', 'Antonio José de Sucre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-025-OP-C', 'COLMIL-HIS-025', 'C', 'El 18 de noviembre de 1842 para poblar la región y separar de Santa Cruz.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-025-OP-D', 'COLMIL-HIS-025', 'D', 'Manuel Isidoro Belzu', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-026
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-026', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuáles fueron las principales medidas del Gobierno de Víctor Paz Estensoro?', 'Media', 89)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-026', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Voto Universal, reforma agraria, nacionalización de las minas.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-026-OP-A', 'COLMIL-HIS-026', 'A', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-026-OP-B', 'COLMIL-HIS-026', 'B', 'Virreinato del Perú', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-026-OP-C', 'COLMIL-HIS-026', 'C', 'Voto Universal, reforma agraria, nacionalización de las minas.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-026-OP-D', 'COLMIL-HIS-026', 'D', 'Hernando Siles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-027
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-027', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Mencione algunas de las Batallas en las que participó el Mariscal de Zepita Andrés de Santa Cruz Calahumana?', 'Media', 90)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-027', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La batalla de la Tablada, Pichincha, Zepita.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-027-OP-A', 'COLMIL-HIS-027', 'A', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-027-OP-B', 'COLMIL-HIS-027', 'B', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-027-OP-C', 'COLMIL-HIS-027', 'C', 'Combate de Tambillo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-027-OP-D', 'COLMIL-HIS-027', 'D', 'La batalla de la Tablada, Pichincha, Zepita.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-028
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-028', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Quién fue el Presidente de la Junta Nacional Tuitiva y Comandante del Ejército Patriota?', 'Media', 91)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-028', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue Pedro Domingo Murillo.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-028-OP-A', 'COLMIL-HIS-028', 'A', 'Fue Pedro Domingo Murillo.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-028-OP-B', 'COLMIL-HIS-028', 'B', 'Andrés de Santa Cruz', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-028-OP-C', 'COLMIL-HIS-028', 'C', 'Hernando Siles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-028-OP-D', 'COLMIL-HIS-028', 'D', 'República de Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-029
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-029', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién le confirió el grado de Teniente Coronel a Juana Azurduy de Padilla?', 'Media', 92)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-029', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Le confirió Simón Bolívar.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-029-OP-A', 'COLMIL-HIS-029', 'A', 'Batalla de Aroma', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-029-OP-B', 'COLMIL-HIS-029', 'B', 'Le confirió Simón Bolívar.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-029-OP-C', 'COLMIL-HIS-029', 'C', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-029-OP-D', 'COLMIL-HIS-029', 'D', 'Constitución Política del Estado de 2009', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-030
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-030', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién fue la figura más notable, leal y heroica de “La Republiqueta” de Tarija?', 'Media', 93)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-030', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue Moto Méndez.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-030-OP-A', 'COLMIL-HIS-030', 'A', 'Fue Moto Méndez.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-030-OP-B', 'COLMIL-HIS-030', 'B', 'José Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-030-OP-C', 'COLMIL-HIS-030', 'C', 'Batalla de Aroma', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-030-OP-D', 'COLMIL-HIS-030', 'D', 'Gualberto Villarroel', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-031
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-031', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién levant ó el primer y más completo mapa de Bolivia?', 'Media', 94)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-031', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El presidente José María Linares.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-031-OP-A', 'COLMIL-HIS-031', 'A', 'Real Audiencia de Charcas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-031-OP-B', 'COLMIL-HIS-031', 'B', 'Combate de Tambillo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-031-OP-C', 'COLMIL-HIS-031', 'C', 'El presidente José María Linares.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-031-OP-D', 'COLMIL-HIS-031', 'D', 'Tratado de 1866', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-032
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-032', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cómo fue conocido el Dpto. de Pando al crearse?', 'Media', 95)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-032', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue conocido como Cobija – 24 de septiembre de 1 938.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-032-OP-A', 'COLMIL-HIS-032', 'A', 'Fue conocido como Cobija – 24 de septiembre de 1 938.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-032-OP-B', 'COLMIL-HIS-032', 'B', 'Batalla de Junín', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-032-OP-C', 'COLMIL-HIS-032', 'C', 'Batalla de Boquerón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-032-OP-D', 'COLMIL-HIS-032', 'D', 'Germán Busch', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-033
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-033', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué gobierno y Mediante qué documento se establece como “Día del Niño Boliviano”?', 'Media', 96)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-033', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En 1955 en la presidencia de Víctor Paz Estensoro.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-033-OP-A', 'COLMIL-HIS-033', 'A', 'Constitución Política de 1967', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-033-OP-B', 'COLMIL-HIS-033', 'B', 'En 1955 en la presidencia de Víctor Paz Estensoro.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-033-OP-C', 'COLMIL-HIS-033', 'C', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-033-OP-D', 'COLMIL-HIS-033', 'D', 'Santa Cruz, 24 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-034
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-034', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿A nivel mundial en que año se determinó como Año Internacional del Niño?', 'Media', 97)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-034', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "ONU, El 20 de noviembre de 1959 se aprobó la declaración de los derechos del niño.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-034-OP-A', 'COLMIL-HIS-034', 'A', 'Cochabamba, 14 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-034-OP-B', 'COLMIL-HIS-034', 'B', 'ONU, El 20 de noviembre de 1959 se aprobó la declaración de los derechos del niño.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-034-OP-C', 'COLMIL-HIS-034', 'C', 'Hernando Siles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-034-OP-D', 'COLMIL-HIS-034', 'D', 'Gualberto Villarroel', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-035
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-035', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué año y donde se dio el Primer Grito Libertario de América?', 'Media', 98)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-035', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En el año 1809 en Chuquisaca.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-035-OP-A', 'COLMIL-HIS-035', 'A', 'Manuel Isidoro Belzu', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-035-OP-B', 'COLMIL-HIS-035', 'B', 'Tratado de Paz y Amistad de 1904', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-035-OP-C', 'COLMIL-HIS-035', 'C', 'Constitución Política del Estado de 2009', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-035-OP-D', 'COLMIL-HIS-035', 'D', 'En el año 1809 en Chuquisaca.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-036
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-036', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién y en qué año declaro la independencia de las Provincias del Alto Perú?', 'Media', 99)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-036', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 6 de agosto de 1825.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-036-OP-A', 'COLMIL-HIS-036', 'A', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-036-OP-B', 'COLMIL-HIS-036', 'B', 'El 6 de agosto de 1825.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-036-OP-C', 'COLMIL-HIS-036', 'C', 'Cochabamba, 14 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-036-OP-D', 'COLMIL-HIS-036', 'D', 'Manuel Isidoro Belzu', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-037
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-037', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuándo se firmó el contrato para explotación del mineral entre Chile y Bolivia?', 'Media', 100)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-037', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En año 1863.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-037-OP-A', 'COLMIL-HIS-037', 'A', 'En año 1863.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-037-OP-B', 'COLMIL-HIS-037', 'B', 'Batalla de Ingavi', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-037-OP-C', 'COLMIL-HIS-037', 'C', 'Tratado de Petrópolis de 1903', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-037-OP-D', 'COLMIL-HIS-037', 'D', 'Víctor Paz Estenssoro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-038
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-038', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuándo se firmó y con qué nombre, el tratado por el cual se cede territorio a Brasil, después de la Guerra del Acre?', 'Media', 101)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-038', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Con el nombre de Metropolis.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-038-OP-A', 'COLMIL-HIS-038', 'A', 'Con el nombre de Metropolis.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-038-OP-B', 'COLMIL-HIS-038', 'B', 'Tratado de Paz y Amistad de 1904', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-038-OP-C', 'COLMIL-HIS-038', 'C', 'José Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-038-OP-D', 'COLMIL-HIS-038', 'D', 'Constitución Política de 1967', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-039
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-039', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué año se inicia el conflicto de la Guerra del Pacífico y cuando Termina?', 'Media', 102)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-039', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se inicia 1879 y termina el 20 de octubre de 1883.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-039-OP-A', 'COLMIL-HIS-039', 'A', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-039-OP-B', 'COLMIL-HIS-039', 'B', 'Virreinato del Perú', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-039-OP-C', 'COLMIL-HIS-039', 'C', 'Se inicia 1879 y termina el 20 de octubre de 1883.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-039-OP-D', 'COLMIL-HIS-039', 'D', 'Tratado de Paz y Amistad de 1904', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-040
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-040', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué gobierno se firma el tratado que calma la tensión que provoco la anulación del tratado de límites con Chile firmado en el Gobierno de Melgarejo?', 'Media', 103)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-040', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tratado de 1866 y la firma de alianza con el Perú. Presidencia Agustín Morales.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-040-OP-A', 'COLMIL-HIS-040', 'A', 'Tratado de 1866', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-040-OP-B', 'COLMIL-HIS-040', 'B', 'Víctor Paz Estenssoro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-040-OP-C', 'COLMIL-HIS-040', 'C', 'Tratado de 1866 y la firma de alianza con el Perú. Presidencia Agustín Morales.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-040-OP-D', 'COLMIL-HIS-040', 'D', 'Constitución Política de 1967', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-041
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-041', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué año y fecha se realizó la Campaña Naval de la Guerra del Pacífico?', 'Media', 104)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-041', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 18 de octubre de 1879.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-041-OP-A', 'COLMIL-HIS-041', 'A', 'Batalla de Ayacucho', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-041-OP-B', 'COLMIL-HIS-041', 'B', 'Virreinato del Perú', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-041-OP-C', 'COLMIL-HIS-041', 'C', 'Combate de Tambillo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-041-OP-D', 'COLMIL-HIS-041', 'D', 'El 18 de octubre de 1879.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-042
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-042', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuántos hombres tenía bajo su mando el Cnl. Emilio Sotomayor, en la batalla de Dolores?', 'Media', 105)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-042', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La Batalla de Dolores es la batalla de San Francisco, el chileno Emilio Soto Mayor con 220 jinetes.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-042-OP-A', 'COLMIL-HIS-042', 'A', 'La Batalla de Dolores es la batalla de San Francisco, el chileno Emilio Soto Mayor con 220 jinetes.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-042-OP-B', 'COLMIL-HIS-042', 'B', 'Batalla de Ingavi', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-042-OP-C', 'COLMIL-HIS-042', 'C', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-042-OP-D', 'COLMIL-HIS-042', 'D', 'Batalla del Alto de la Alianza', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-043
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-043', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuándo se produjo el levantamiento de indígenas aymaras?', 'Media', 106)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-043', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En el año 1781 Túpac Katari".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-043-OP-A', 'COLMIL-HIS-043', 'A', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-043-OP-B', 'COLMIL-HIS-043', 'B', 'Batalla de Ayacucho', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-043-OP-C', 'COLMIL-HIS-043', 'C', 'Potosí, 10 de noviembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-043-OP-D', 'COLMIL-HIS-043', 'D', 'En el año 1781 Túpac Katari', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-044
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-044', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Qué combate es considerado uno de los más importantes de la contienda del Chaco?', 'Media', 107)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-044', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Boquerón.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-044-OP-A', 'COLMIL-HIS-044', 'A', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-044-OP-B', 'COLMIL-HIS-044', 'B', 'El Boquerón.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-044-OP-C', 'COLMIL-HIS-044', 'C', 'Simón Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-044-OP-D', 'COLMIL-HIS-044', 'D', 'Real Audiencia de Charcas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-045
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-045', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Qué sobre nombre le colocaron al Tte. Rosendo Villa quien participó en la Guerra del Chaco?', 'Media', 108)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-045', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Teniente Fantasma.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-045-OP-A', 'COLMIL-HIS-045', 'A', 'Tratado de 1874', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-045-OP-B', 'COLMIL-HIS-045', 'B', 'El Teniente Fantasma.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-045-OP-C', 'COLMIL-HIS-045', 'C', 'Batalla de Ayacucho', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-045-OP-D', 'COLMIL-HIS-045', 'D', 'Manuel Isidoro Belzu', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-046
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-046', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuál era la extensión del Chaco Boreal?', 'Media', 109)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-046', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El chaco boreal cuenta con una extensión de 290.000 km2.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-046-OP-A', 'COLMIL-HIS-046', 'A', 'El chaco boreal cuenta con una extensión de 290.000 km2.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-046-OP-B', 'COLMIL-HIS-046', 'B', 'Víctor Paz Estenssoro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-046-OP-C', 'COLMIL-HIS-046', 'C', 'Santa Cruz, 24 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-046-OP-D', 'COLMIL-HIS-046', 'D', 'Daniel Salamanca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-047
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-047', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Qué situación se vivió en Bolivia, tras la desaparición de la confederación Perú-Boliviana?', 'Media', 110)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-047', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Renuncio Andrés de Santa Cruz y vino una crisis económica.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-047-OP-A', 'COLMIL-HIS-047', 'A', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-047-OP-B', 'COLMIL-HIS-047', 'B', 'Simón Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-047-OP-C', 'COLMIL-HIS-047', 'C', 'Renuncio Andrés de Santa Cruz y vino una crisis económica.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-047-OP-D', 'COLMIL-HIS-047', 'D', 'Santa Cruz, 24 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-048
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-048', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Qué obligo a Rene Barrientos a acudir al apoyo de los militares en su gobierno de 1966?', 'Media', 111)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-048', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El país empezó muchos alzamientos y huelgas en contra el gobierno.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-048-OP-A', 'COLMIL-HIS-048', 'A', 'Germán Busch', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-048-OP-B', 'COLMIL-HIS-048', 'B', 'Real Audiencia de Charcas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-048-OP-C', 'COLMIL-HIS-048', 'C', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-048-OP-D', 'COLMIL-HIS-048', 'D', 'El país empezó muchos alzamientos y huelgas en contra el gobierno.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-049
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-049', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Dónde se desarrolló la Batalla del Alto de la Alianza?', 'Media', 112)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-049', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La Batalla de Tacna fue en la meseta del cerro Yuty Orko, alto del sol.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-049-OP-A', 'COLMIL-HIS-049', 'A', 'Batalla de Aroma', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-049-OP-B', 'COLMIL-HIS-049', 'B', 'La Batalla de Tacna fue en la meseta del cerro Yuty Orko, alto del sol.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-049-OP-C', 'COLMIL-HIS-049', 'C', 'Gualberto Villarroel', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-049-OP-D', 'COLMIL-HIS-049', 'D', 'Real Audiencia de Charcas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-050
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-050', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuándo declara la guerra Chile a Perú?', 'Media', 113)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-050', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 5 de abril de 1879.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-050-OP-A', 'COLMIL-HIS-050', 'A', 'Mariano Melgarejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-050-OP-B', 'COLMIL-HIS-050', 'B', 'Tratado de Petrópolis de 1903', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-050-OP-C', 'COLMIL-HIS-050', 'C', 'Tratado de 1866', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-050-OP-D', 'COLMIL-HIS-050', 'D', 'El 5 de abril de 1879.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-051
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-051', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién fue el fundador de la ciudad de La Paz?', 'Media', 114)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-051', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El Cap. Alonso de Mendoza el 20 de octubre de 1548.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-051-OP-A', 'COLMIL-HIS-051', 'A', 'Combate de Tambillo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-051-OP-B', 'COLMIL-HIS-051', 'B', 'Constitución Política de 1967', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-051-OP-C', 'COLMIL-HIS-051', 'C', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-051-OP-D', 'COLMIL-HIS-051', 'D', 'El Cap. Alonso de Mendoza el 20 de octubre de 1548.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-052
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-052', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Cuándo fue creada la 1ra. Bandera boliviana y con qué características?', 'Media', 115)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-052', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue creada el 17 de agosto de 1825, con las siguientes características: Verdea los costados, rojo en el centro con 5 estrellas.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-052-OP-A', 'COLMIL-HIS-052', 'A', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-052-OP-B', 'COLMIL-HIS-052', 'B', 'Fue creada el 17 de agosto de 1825, con las siguientes características: Verdea los costados, rojo en el centro con 5 estrellas.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-052-OP-C', 'COLMIL-HIS-052', 'C', 'República de Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-052-OP-D', 'COLMIL-HIS-052', 'D', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-053
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-053', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Por quién fue creado el Departamento de Potosí?', 'Media', 116)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-053', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue creado por Antonio José de Sucre.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-053-OP-A', 'COLMIL-HIS-053', 'A', 'Gualberto Villarroel', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-053-OP-B', 'COLMIL-HIS-053', 'B', 'Fue creado por Antonio José de Sucre.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-053-OP-C', 'COLMIL-HIS-053', 'C', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-053-OP-D', 'COLMIL-HIS-053', 'D', 'Batalla de Ingavi', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-054
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-054', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuándo y por quienes fue protagonizada la Guerra Federal?', 'Media', 117)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-054', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La guerra fue protagonizada en diciembre de 1898.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-054-OP-A', 'COLMIL-HIS-054', 'A', 'La guerra fue protagonizada en diciembre de 1898.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-054-OP-B', 'COLMIL-HIS-054', 'B', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-054-OP-C', 'COLMIL-HIS-054', 'C', 'Batalla de Ayacucho', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-054-OP-D', 'COLMIL-HIS-054', 'D', 'Simón Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-055
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-055', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Quién derroco al presidente Paz Estenssoro?', 'Media', 118)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-055', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Rene Barrientos Ortuño.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-055-OP-A', 'COLMIL-HIS-055', 'A', 'Constitución Vitalicia de 1826', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-055-OP-B', 'COLMIL-HIS-055', 'B', 'Rene Barrientos Ortuño.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-055-OP-C', 'COLMIL-HIS-055', 'C', 'Batalla de Boquerón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-055-OP-D', 'COLMIL-HIS-055', 'D', 'Batalla de Ayacucho', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-056
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-056', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Qué Gobiernos fueron los más importantes en el periodo Liberal?', 'Media', 119)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-056', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Pando, Montes, Villazon, Gutierrez de 1899 a 1920.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-056-OP-A', 'COLMIL-HIS-056', 'A', 'Andrés de Santa Cruz', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-056-OP-B', 'COLMIL-HIS-056', 'B', 'Antonio José de Sucre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-056-OP-C', 'COLMIL-HIS-056', 'C', 'Pando, Montes, Villazon, Gutierrez de 1899 a 1920.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-056-OP-D', 'COLMIL-HIS-056', 'D', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-057
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-057', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Con que nombre se fundó la ciudad de Cochabamba?', 'Media', 120)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-057', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Con el nombre de Villa de Oropeza.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-057-OP-A', 'COLMIL-HIS-057', 'A', 'Mariano Melgarejo', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-057-OP-B', 'COLMIL-HIS-057', 'B', 'Manuel Isidoro Belzu', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-057-OP-C', 'COLMIL-HIS-057', 'C', 'Batalla del Alto de la Alianza', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-057-OP-D', 'COLMIL-HIS-057', 'D', 'Con el nombre de Villa de Oropeza.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-058
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-058', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿A qué se conoce como Revolución de Chuquisaca?', 'Media', 121)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-058', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Se conoce al primer grito libertario del 25 de mayo de 1809.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-058-OP-A', 'COLMIL-HIS-058', 'A', 'José Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-058-OP-B', 'COLMIL-HIS-058', 'B', 'Tratado de 1866', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-058-OP-C', 'COLMIL-HIS-058', 'C', 'Germán Busch', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-058-OP-D', 'COLMIL-HIS-058', 'D', 'Se conoce al primer grito libertario del 25 de mayo de 1809.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-059
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-059', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuánto tiempo gobernó Pedro Blanco?', 'Media', 122)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-059', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Gobernó 5 días.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-059-OP-A', 'COLMIL-HIS-059', 'A', 'Antonio José de Sucre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-059-OP-B', 'COLMIL-HIS-059', 'B', 'Gobernó 5 días.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-059-OP-C', 'COLMIL-HIS-059', 'C', 'Batalla de Ayacucho', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-059-OP-D', 'COLMIL-HIS-059', 'D', 'Andrés de Santa Cruz', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-060
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-060', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué consistía el Tratado de Petrópolis?', 'Media', 123)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-060', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El tratado de Petrópolis consistía en que Bolivia cedía territorio a Br asil.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-060-OP-A', 'COLMIL-HIS-060', 'A', 'Germán Busch', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-060-OP-B', 'COLMIL-HIS-060', 'B', 'Santa Cruz, 24 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-060-OP-C', 'COLMIL-HIS-060', 'C', 'Constitución Política del Estado de 2009', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-060-OP-D', 'COLMIL-HIS-060', 'D', 'El tratado de Petrópolis consistía en que Bolivia cedía territorio a Br asil.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-061
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-061', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuándo y cómo termina la Guerra del Pacífico?', 'Media', 124)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-061', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Termina el 20 de octubre de 1883.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-061-OP-A', 'COLMIL-HIS-061', 'A', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-061-OP-B', 'COLMIL-HIS-061', 'B', 'Víctor Paz Estenssoro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-061-OP-C', 'COLMIL-HIS-061', 'C', 'República de Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-061-OP-D', 'COLMIL-HIS-061', 'D', 'Termina el 20 de octubre de 1883.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-062
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-062', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', '¿Mediante que decreto se instituye el Día de la Bandera?', 'Media', 125)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-062', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 17 de noviembre de 1825.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-062-OP-A', 'COLMIL-HIS-062', 'A', 'El 17 de noviembre de 1825.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-062-OP-B', 'COLMIL-HIS-062', 'B', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-062-OP-C', 'COLMIL-HIS-062', 'C', 'Constitución Vitalicia de 1826', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-062-OP-D', 'COLMIL-HIS-062', 'D', 'Chuquisaca, 6 de agosto de 1825', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-063
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-063', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Qué paso en la Batalla de Junín?', 'Media', 126)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-063', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Simón Bolívar derroto al ejército esp añol en los campos de Junín.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-063-OP-A', 'COLMIL-HIS-063', 'A', 'Batalla de Ayacucho', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-063-OP-B', 'COLMIL-HIS-063', 'B', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-063-OP-C', 'COLMIL-HIS-063', 'C', 'Simón Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-063-OP-D', 'COLMIL-HIS-063', 'D', 'Simón Bolívar derroto al ejército esp añol en los campos de Junín.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-064
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-064', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Qué son los Símbolos Nacionales?', 'Media', 127)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-064', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La bandera El escudo La escarapela El himno nacional La cantuta y El Patujú".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-064-OP-A', 'COLMIL-HIS-064', 'A', 'Constitución Vitalicia de 1826', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-064-OP-B', 'COLMIL-HIS-064', 'B', 'Potosí, 10 de noviembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-064-OP-C', 'COLMIL-HIS-064', 'C', 'La bandera El escudo La escarapela El himno nacional La cantuta y El Patujú', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-064-OP-D', 'COLMIL-HIS-064', 'D', 'Cochabamba, 14 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-065
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-065', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuándo y en qué gobierno fue creado el Departamento de La Paz?', 'Media', 128)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-065', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue creado durante el gobierno de José Antonio de Sucre el 23 de enero de 1826.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-065-OP-A', 'COLMIL-HIS-065', 'A', 'Constitución Vitalicia de 1826', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-065-OP-B', 'COLMIL-HIS-065', 'B', 'Batalla de Junín', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-065-OP-C', 'COLMIL-HIS-065', 'C', 'Fue creado durante el gobierno de José Antonio de Sucre el 23 de enero de 1826.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-065-OP-D', 'COLMIL-HIS-065', 'D', 'Hernando Siles', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-066
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-066', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuándo y en qué gobierno fue creado el Departamento de Potosí?', 'Media', 129)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-066', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue creado durante el gobierno de José Antonio de Sucre el 23 de enero de 1826.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-066-OP-A', 'COLMIL-HIS-066', 'A', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-066-OP-B', 'COLMIL-HIS-066', 'B', 'Batalla de Aroma', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-066-OP-C', 'COLMIL-HIS-066', 'C', 'Virreinato del Perú', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-066-OP-D', 'COLMIL-HIS-066', 'D', 'Fue creado durante el gobierno de José Antonio de Sucre el 23 de enero de 1826.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-067
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-067', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuándo se fundó la ciudad de Cobija y con qué nombre?', 'Media', 130)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-067', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 9 de marzo de 1906.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-067-OP-A', 'COLMIL-HIS-067', 'A', 'Manuel Isidoro Belzu', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-067-OP-B', 'COLMIL-HIS-067', 'B', 'Germán Busch', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-067-OP-C', 'COLMIL-HIS-067', 'C', 'El 9 de marzo de 1906.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-067-OP-D', 'COLMIL-HIS-067', 'D', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-068
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-068', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Dónde era la sede del Congreso Nacional desde 1825?', 'Media', 131)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-068', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La sede era en la ciudad de Chuquisaca.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-068-OP-A', 'COLMIL-HIS-068', 'A', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-068-OP-B', 'COLMIL-HIS-068', 'B', 'La sede era en la ciudad de Chuquisaca.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-068-OP-C', 'COLMIL-HIS-068', 'C', 'La Paz, 16 de julio de 1809', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-068-OP-D', 'COLMIL-HIS-068', 'D', 'Germán Busch', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-069
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-069', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Qué restos de la cultura Tiwanacota se tiene en la actualidad?', 'Media', 132)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-069', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La puerta del sol, Los Monolitos, Ponce Benet, Fraile, Puna Purco, Kalasasaya, Chullpas.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-069-OP-A', 'COLMIL-HIS-069', 'A', 'Manuel Isidoro Belzu', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-069-OP-B', 'COLMIL-HIS-069', 'B', 'Germán Busch', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-069-OP-C', 'COLMIL-HIS-069', 'C', 'La puerta del sol, Los Monolitos, Ponce Benet, Fraile, Puna Purco, Kalasasaya, Chullpas.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-069-OP-D', 'COLMIL-HIS-069', 'D', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-070
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-070', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuáles eran los recursos que sustentaban la economía durante la Colonia y Republica?', 'Media', 133)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-070', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los recursos eran La agricultura y La minería.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-070-OP-A', 'COLMIL-HIS-070', 'A', 'Simón Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-070-OP-B', 'COLMIL-HIS-070', 'B', 'Constitución Vitalicia de 1826', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-070-OP-C', 'COLMIL-HIS-070', 'C', 'Cochabamba, 14 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-070-OP-D', 'COLMIL-HIS-070', 'D', 'Los recursos eran La agricultura y La minería.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-071
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-071', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuándo fue creada la Real Audiencia de Charcas?', 'Media', 134)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-071', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue creada la primera vez en 1561 y la segunda vez el 14 de abril de 1783.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-071-OP-A', 'COLMIL-HIS-071', 'A', 'Fue creada la primera vez en 1561 y la segunda vez el 14 de abril de 1783.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-071-OP-B', 'COLMIL-HIS-071', 'B', 'Potosí, 10 de noviembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-071-OP-C', 'COLMIL-HIS-071', 'C', 'Tratado de Paz y Amistad de 1904', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-071-OP-D', 'COLMIL-HIS-071', 'D', 'República de Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-072
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-072', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuándo y en qué gobierno se modificó el segundo Escudo nacional?', 'Media', 135)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-072', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 25 de julio de 1826 en el gobierno se José Antonio de Sucre.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-072-OP-A', 'COLMIL-HIS-072', 'A', 'Antonio José de Sucre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-072-OP-B', 'COLMIL-HIS-072', 'B', 'Batalla del Alto de la Alianza', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-072-OP-C', 'COLMIL-HIS-072', 'C', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-072-OP-D', 'COLMIL-HIS-072', 'D', 'El 25 de julio de 1826 en el gobierno se José Antonio de Sucre.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-073
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-073', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Qué artículo de la CPE: reconoce a la Wiphala como símbolo patrio?', 'Media', 136)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-073', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Reconoce el artículo 6 párrafo II de la Constitución Política del Estado.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-073-OP-A', 'COLMIL-HIS-073', 'A', 'Real Audiencia de Charcas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-073-OP-B', 'COLMIL-HIS-073', 'B', 'Constitución Vitalicia de 1826', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-073-OP-C', 'COLMIL-HIS-073', 'C', 'Reconoce el artículo 6 párrafo II de la Constitución Política del Estado.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-073-OP-D', 'COLMIL-HIS-073', 'D', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-074
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-074', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuál es el nombre de origen del Continente actualmente denominado América?', 'Media', 137)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-074', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El nombre de origen Américo Bespucio.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-074-OP-A', 'COLMIL-HIS-074', 'A', 'El nombre de origen Américo Bespucio.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-074-OP-B', 'COLMIL-HIS-074', 'B', 'Gualberto Villarroel', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-074-OP-C', 'COLMIL-HIS-074', 'C', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-074-OP-D', 'COLMIL-HIS-074', 'D', 'Germán Busch', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-075
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-075', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuál es el significado de Abya Yala?', 'Media', 138)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-075', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Significa el nombre dado a América por el pueblo cuna de Panamá y Colombia antes que llegue colon. (Significa TIERRA EN PLENA MADURES)".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-075-OP-A', 'COLMIL-HIS-075', 'A', 'Significa el nombre dado a América por el pueblo cuna de Panamá y Colombia antes que llegue colon. (Significa TIERRA EN PLENA MADURES)', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-075-OP-B', 'COLMIL-HIS-075', 'B', 'Batalla de Junín', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-075-OP-C', 'COLMIL-HIS-075', 'C', 'Potosí, 10 de noviembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-075-OP-D', 'COLMIL-HIS-075', 'D', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-076
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-076', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', 'Los españoles llegan a América en 1492. ¿Qué año llegan los primeros conquistadores al territorio de lo que.', 'Media', 139)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-076', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Llegan en noviembre de 1532.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-076-OP-A', 'COLMIL-HIS-076', 'A', 'Batalla de Boquerón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-076-OP-B', 'COLMIL-HIS-076', 'B', 'Víctor Paz Estenssoro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-076-OP-C', 'COLMIL-HIS-076', 'C', 'Llegan en noviembre de 1532.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-076-OP-D', 'COLMIL-HIS-076', 'D', 'Antonio José de Sucre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-077
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-077', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', 'En 1549 se dio un alzamiento indígena en Potosí contra los primeros asentamientos españoles. ¿Quién dirigió este levantamiento?', 'Media', 140)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-077', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Dirigió Tomas Katari.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-077-OP-A', 'COLMIL-HIS-077', 'A', 'Batalla de Boquerón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-077-OP-B', 'COLMIL-HIS-077', 'B', 'Antonio José de Sucre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-077-OP-C', 'COLMIL-HIS-077', 'C', 'Dirigió Tomas Katari.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-077-OP-D', 'COLMIL-HIS-077', 'D', 'Virreinato del Perú', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-078
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-078', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién fue el Virrey Francisco de Toledo?', 'Media', 141)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-078', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue el quinto Virrey del Perú conde de Oropeza.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-078-OP-A', 'COLMIL-HIS-078', 'A', 'Manuel Isidoro Belzu', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-078-OP-B', 'COLMIL-HIS-078', 'B', 'Cochabamba, 14 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-078-OP-C', 'COLMIL-HIS-078', 'C', 'Fue el quinto Virrey del Perú conde de Oropeza.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-078-OP-D', 'COLMIL-HIS-078', 'D', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-079
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-079', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Qué es la mita?', 'Media', 142)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-079', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Era una forma de trabajo obligatorio en las minas durante un año para todo hombre que cumplía los 18 años de edad.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-079-OP-A', 'COLMIL-HIS-079', 'A', 'Daniel Salamanca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-079-OP-B', 'COLMIL-HIS-079', 'B', 'Era una forma de trabajo obligatorio en las minas durante un año para todo hombre que cumplía los 18 años de edad.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-079-OP-C', 'COLMIL-HIS-079', 'C', 'Simón Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-079-OP-D', 'COLMIL-HIS-079', 'D', 'Batalla de Ingavi', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-080
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-080', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién fue Tomas Katari?', 'Media', 143)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-080', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Uno de los hermanos de Katari que intervinieron en los alzamientos indígenas.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-080-OP-A', 'COLMIL-HIS-080', 'A', 'Batalla del Alto de la Alianza', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-080-OP-B', 'COLMIL-HIS-080', 'B', 'Constitución Vitalicia de 1826', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-080-OP-C', 'COLMIL-HIS-080', 'C', 'Uno de los hermanos de Katari que intervinieron en los alzamientos indígenas.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-080-OP-D', 'COLMIL-HIS-080', 'D', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-081
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-081', 'colmil', 'tema_colmil_c_vica_y_doctrina_de_estado', 'Tomas Katari inicia un levantamiento porque las autoridades españolas ignoran los derechos reconocidos por Virrey de las Provincias Unidas del Rio de La Plata. ¿Qué año y en qué lugar sucedió la insurgencia dirigida por Tomas Katari?', 'Media', 144)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-081', '🍎 Piensa con manzanas: En Cívica y Doctrina de Estado, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En Chayanta-Potosí en el año 1781.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-081-OP-A', 'COLMIL-HIS-081', 'A', 'En Chayanta-Potosí en el año 1781.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-081-OP-B', 'COLMIL-HIS-081', 'B', 'Tratado de 1874', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-081-OP-C', 'COLMIL-HIS-081', 'C', 'Batalla de Ayacucho', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-081-OP-D', 'COLMIL-HIS-081', 'D', 'Batalla de Junín', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-082
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-082', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', 'Tomas Katari fue detenido varias veces. Durante su segunda detención es liberado por un grupo indígena armado ¿Cuándo ocurrió esto?', 'Media', 145)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-082', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Nicolás y Dámaso Katari.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-082-OP-A', 'COLMIL-HIS-082', 'A', 'Batalla del Alto de la Alianza', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-082-OP-B', 'COLMIL-HIS-082', 'B', 'Batalla de Ayacucho', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-082-OP-C', 'COLMIL-HIS-082', 'C', 'Nicolás y Dámaso Katari.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-082-OP-D', 'COLMIL-HIS-082', 'D', 'Real Audiencia de Charcas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-083
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-083', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién fue Túpac Amaru?', 'Media', 146)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-083', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "José Gabriel Cóndor cancu, indígena que se sublevo contra los españoles en tinta cusco-Perú.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-083-OP-A', 'COLMIL-HIS-083', 'A', 'Simón Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-083-OP-B', 'COLMIL-HIS-083', 'B', 'Tratado de Petrópolis de 1903', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-083-OP-C', 'COLMIL-HIS-083', 'C', 'José Gabriel Cóndor cancu, indígena que se sublevo contra los españoles en tinta cusco-Perú.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-083-OP-D', 'COLMIL-HIS-083', 'D', 'Batalla del Alto de la Alianza', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-084
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-084', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuál es el nombre de ascendencia española de Túpac Amaru?', 'Media', 147)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-084', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "José Gabriel Cóndor Cancu.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-084-OP-A', 'COLMIL-HIS-084', 'A', 'José Gabriel Cóndor Cancu.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-084-OP-B', 'COLMIL-HIS-084', 'B', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-084-OP-C', 'COLMIL-HIS-084', 'C', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-084-OP-D', 'COLMIL-HIS-084', 'D', 'Manuel Isidoro Belzu', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-085
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-085', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', 'Tomas Katari fue ejecutado por despeñamiento en la región de Chataquilla, cerca de la ciudad de La Plata, en la actualidad Sucre. ¿En qué fecha ocurrió la muerte del líder indígena?', 'Media', 148)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-085', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Lo mato el español Manuel Alvarez Villarroel de 1781".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-085-OP-A', 'COLMIL-HIS-085', 'A', 'Batalla de Aroma', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-085-OP-B', 'COLMIL-HIS-085', 'B', 'Víctor Paz Estenssoro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-085-OP-C', 'COLMIL-HIS-085', 'C', 'Gualberto Villarroel', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-085-OP-D', 'COLMIL-HIS-085', 'D', 'Lo mato el español Manuel Alvarez Villarroel de 1781', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-086
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-086', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', 'Habiendo ejecutado a tomas Katari, sus captores son atacados y todos son ejecutados por los indígenas. En este hecho es que se escucha una consigna que demuestra que estos levantamientos estaban conectados con los de Túpac Amaru. ¿Cuál fue la consigna exclamada?', 'Media', 149)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-086', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "La consigna exclamada fue “Volveremos y seremos millones”.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-086-OP-A', 'COLMIL-HIS-086', 'A', 'Batalla de Ayacucho', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-086-OP-B', 'COLMIL-HIS-086', 'B', 'Potosí, 10 de noviembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-086-OP-C', 'COLMIL-HIS-086', 'C', 'La consigna exclamada fue “Volveremos y seremos millones”.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-086-OP-D', 'COLMIL-HIS-086', 'D', 'Simón Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-087
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-087', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', 'A la muerte de Tomas Katari, ¿Qué rol desempeñaron los hermanos Dámaso y Nicolás Katari?', 'Media', 150)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-087', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Los hermanos Dámaso continuaron con los levantamientos indígenas.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-087-OP-A', 'COLMIL-HIS-087', 'A', 'Oruro, 10 de febrero de 1781', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-087-OP-B', 'COLMIL-HIS-087', 'B', 'Víctor Paz Estenssoro', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-087-OP-C', 'COLMIL-HIS-087', 'C', 'Adolfo Ballivián', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-087-OP-D', 'COLMIL-HIS-087', 'D', 'Los hermanos Dámaso continuaron con los levantamientos indígenas.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-088
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-088', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', 'Victimas de traición, ¿Qué año fueron ejecutados los hermanos Dámaso y Nicolás Katari?', 'Media', 151)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-088', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fueron ejecutadas en Chayanta el año 1781.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-088-OP-A', 'COLMIL-HIS-088', 'A', 'Virreinato del Perú', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-088-OP-B', 'COLMIL-HIS-088', 'B', 'Antonio José de Sucre', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-088-OP-C', 'COLMIL-HIS-088', 'C', 'Fueron ejecutadas en Chayanta el año 1781.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-088-OP-D', 'COLMIL-HIS-088', 'D', 'Cochabamba, 14 de septiembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-089
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-089', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', 'En todo el continente se producían levantamientos. Los de Túpac Amaru, Tomas Katari y Túpac Katari tuvieron cierto nivel de coordinación por lo que no fueron levantamientos aislados. ¿Dónde se desarrolló el levantamiento de Túpac Amaru?', 'Media', 152)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-089', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "En la localidad de Tinta Cuzco-Perú.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-089-OP-A', 'COLMIL-HIS-089', 'A', 'En la localidad de Tinta Cuzco-Perú.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-089-OP-B', 'COLMIL-HIS-089', 'B', 'República de Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-089-OP-C', 'COLMIL-HIS-089', 'C', 'Daniel Salamanca', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-089-OP-D', 'COLMIL-HIS-089', 'D', 'Batalla de Aroma', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-090
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-090', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuáles fueron los objetivos del levantamiento de Túpac Amaru?', 'Media', 153)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-090', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Proclamarse rey y acabar con los españoles.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-090-OP-A', 'COLMIL-HIS-090', 'A', 'Proclamarse rey y acabar con los españoles.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-090-OP-B', 'COLMIL-HIS-090', 'B', 'República de Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-090-OP-C', 'COLMIL-HIS-090', 'C', 'Tratado de 1874', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-090-OP-D', 'COLMIL-HIS-090', 'D', 'Batalla de Boquerón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-091
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-091', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Dónde y cuándo fue ejecutado Túpac Amaru?', 'Media', 154)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-091', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue ejecutado en tinta Cusco-Perú.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-091-OP-A', 'COLMIL-HIS-091', 'A', 'Fue ejecutado en tinta Cusco-Perú.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-091-OP-B', 'COLMIL-HIS-091', 'B', 'Simón Bolívar', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-091-OP-C', 'COLMIL-HIS-091', 'C', 'Batalla de Calama', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-091-OP-D', 'COLMIL-HIS-091', 'D', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-092
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-092', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', 'Julián Apaza Nina, líder aymara, dirigió un levantamiento contra la opresión española y sitio dos veces a la ciudad de La Paz. ¿Qué nombre asume Apaza al inicio de su levantamiento?', 'Media', 155)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-092', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Túpac Katari.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-092-OP-A', 'COLMIL-HIS-092', 'A', 'Gualberto Villarroel', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-092-OP-B', 'COLMIL-HIS-092', 'B', 'Túpac Katari.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-092-OP-C', 'COLMIL-HIS-092', 'C', 'Constitución Política de 1967', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-092-OP-D', 'COLMIL-HIS-092', 'D', 'Batalla de Ingavi', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-093
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-093', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Por qué Julián Apaza Nina asume el nombre de Túpac Katari?', 'Media', 156)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-093', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Tomaban nombres de sus antepasados.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-093-OP-A', 'COLMIL-HIS-093', 'A', 'Batalla de Ayacucho', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-093-OP-B', 'COLMIL-HIS-093', 'B', 'Constitución Política del Estado de 2009', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-093-OP-C', 'COLMIL-HIS-093', 'C', 'Batalla de Boquerón', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-093-OP-D', 'COLMIL-HIS-093', 'D', 'Tomaban nombres de sus antepasados.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-094
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-094', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿En qué año Túpac Katari sitio por primera vez la ciudad de La Paz?', 'Media', 157)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-094', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 15 de marzo de 1781.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-094-OP-A', 'COLMIL-HIS-094', 'A', 'Manuel Isidoro Belzu', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-094-OP-B', 'COLMIL-HIS-094', 'B', 'Virreinato del Perú', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-094-OP-C', 'COLMIL-HIS-094', 'C', 'Constitución Vitalicia de 1826', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-094-OP-D', 'COLMIL-HIS-094', 'D', 'El 15 de marzo de 1781.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-095
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-095', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Cuándo realizo Katari el segundo sitio a La Paz?', 'Media', 158)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-095', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "El 22 de abril de 1781.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-095-OP-A', 'COLMIL-HIS-095', 'A', 'El 22 de abril de 1781.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-095-OP-B', 'COLMIL-HIS-095', 'B', 'Potosí, 10 de noviembre de 1810', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-095-OP-C', 'COLMIL-HIS-095', 'C', 'Provincias Unidas del Río de la Plata', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-095-OP-D', 'COLMIL-HIS-095', 'D', 'Batalla del Alto de la Alianza', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-096
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-096', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Qué sucedió en el Santuario de Peñas, tras los enfrentamientos de Katari con las fortalecidas fuerzas españolas?', 'Media', 159)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-096', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Túpac Katari fue apresado y e jecutado.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-096-OP-A', 'COLMIL-HIS-096', 'A', 'Batalla de Aroma', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-096-OP-B', 'COLMIL-HIS-096', 'B', 'Real Audiencia de Charcas', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-096-OP-C', 'COLMIL-HIS-096', 'C', 'Batalla de Ingavi', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-096-OP-D', 'COLMIL-HIS-096', 'D', 'Túpac Katari fue apresado y e jecutado.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


-- Pregunta COLMIL-HIS-097
  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)
  VALUES ('COLMIL-HIS-097', 'colmil', 'tema_colmil_historia_de_bolivia_y_universal', '¿Quién fue Barto li na Sisa?', 'Media', 160)
  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;

  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)
  VALUES ('COLMIL-HIS-097', '🍎 Piensa con manzanas: En Historia de Bolivia y Universal, identifica el dato base sin complicarte y busca la regla directa.', '🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados.', '💡 Solución Oficial: Respuesta oficial del Solucionario COLMIL: "Fue la esposa de Túpac Katari llamado también Julián Apasa Nina.".')
  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;

  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-097-OP-A', 'COLMIL-HIS-097', 'A', 'Fue la esposa de Túpac Katari llamado también Julián Apasa Nina.', true)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-097-OP-B', 'COLMIL-HIS-097', 'B', 'Batalla de Junín', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-097-OP-C', 'COLMIL-HIS-097', 'C', 'Tratado de 1874', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;
  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)
  VALUES ('COLMIL-HIS-097-OP-D', 'COLMIL-HIS-097', 'D', 'Tratado de Paz y Amistad de 1904', false)
  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;


END $$;